use serde::{Deserialize, Serialize};
use std::time::Duration;
use url::{Host, Url};

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Protocol {
    Deepgram,
    Vosk,
    WhisperCpp,
    AudioTranscriptions,
    ChatCompletions,
    ManagedWhisper,
    ManagedLlama,
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Acceleration {
    #[default]
    Cpu,
    Gpu,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Auth {
    None,
    Bearer,
    Token,
    ApiKey,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum ResponseMode {
    Stream,
    Full,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Profile {
    pub id: String,
    pub name: String,
    pub protocol: Protocol,
    pub endpoint: String,
    pub model: String,
    pub auth: Auth,
    pub response_mode: ResponseMode,
    #[serde(default)]
    pub acceleration: Acceleration,
    // Assigned only by the backend. Never a key or a caller-supplied keyring name.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub credential_ref: Option<String>,
}

impl Profile {
    pub fn deepgram() -> Self {
        Self {
            id: "deepgram".into(),
            name: "Deepgram".into(),
            protocol: Protocol::Deepgram,
            endpoint: "wss://api.deepgram.com/v1/listen".into(),
            model: crate::config::DEEPGRAM_MODEL_DEFAULT.into(),
            auth: Auth::Token,
            response_mode: ResponseMode::Stream,
            acceleration: Acceleration::Cpu,
            credential_ref: Some("legacy".into()),
        }
    }

    pub fn openai() -> Self {
        Self {
            id: "openai".into(),
            name: "OpenAI".into(),
            protocol: Protocol::ChatCompletions,
            endpoint: "https://api.openai.com/v1/chat/completions".into(),
            model: crate::config::OPENAI_MODEL_DEFAULT.into(),
            auth: Auth::Bearer,
            response_mode: ResponseMode::Stream,
            acceleration: Acceleration::Cpu,
            credential_ref: Some("legacy".into()),
        }
    }

    pub fn translates(&self) -> bool {
        matches!(
            self.protocol,
            Protocol::ChatCompletions | Protocol::ManagedLlama
        )
    }

    pub fn managed(&self) -> bool {
        matches!(
            self.protocol,
            Protocol::ManagedWhisper | Protocol::ManagedLlama
        )
    }

    pub fn same_target(&self, other: &Self) -> bool {
        self.id == other.id
            && self.protocol == other.protocol
            && self.endpoint == other.endpoint
            && self.auth == other.auth
    }

    pub fn validate(&self) -> Result<(), String> {
        if self.id.is_empty()
            || self.id.len() > 96
            || !self
                .id
                .bytes()
                .all(|b| b.is_ascii_alphanumeric() || b == b'-' || b == b'_')
            || self.name.trim().is_empty()
            || self.name.len() > 240
            || self.name.chars().any(char::is_control)
        {
            return Err("Проверьте название и идентификатор подключения".into());
        }
        if self.model.len() > 512
            || self.model.chars().any(char::is_control)
            || (self.model.trim().is_empty()
                && !matches!(self.protocol, Protocol::Vosk | Protocol::WhisperCpp))
        {
            return Err("Укажите модель для выбранного подключения".into());
        }
        if self.managed() {
            return if self.auth == Auth::None && self.endpoint.is_empty() {
                Ok(())
            } else {
                Err("Встроенная модель не требует адреса или ключа".into())
            };
        }
        let url = self.url()?;
        let socket = matches!(self.protocol, Protocol::Deepgram | Protocol::Vosk);
        let allowed = match url.scheme() {
            "https" => !socket,
            "wss" => socket,
            "http" => !socket && loopback(&url),
            "ws" => socket && loopback(&url),
            _ => false,
        };
        if !allowed {
            return Err(if socket {
                "Укажите адрес WSS. WS разрешён только на этом компьютере."
            } else {
                "Укажите адрес HTTPS. HTTP разрешён только на этом компьютере."
            }
            .into());
        }
        Ok(())
    }

    pub fn url(&self) -> Result<Url, String> {
        let url = Url::parse(&self.endpoint).map_err(|_| "Проверьте полный адрес сервера")?;
        if !url.has_host()
            || !url.username().is_empty()
            || url.password().is_some()
            || url.query().is_some()
            || url.fragment().is_some()
            || self.endpoint.len() > 2048
            || self.endpoint.chars().any(char::is_whitespace)
        {
            return Err("Укажите адрес метода без пароля, параметров и фрагмента".into());
        }
        Ok(url)
    }

    pub fn is_local(&self) -> bool {
        self.managed() || self.url().is_ok_and(|url| loopback(&url))
    }

    pub fn recipient(&self) -> String {
        match self.url() {
            Ok(url) => format!(
                "{} ({})",
                self.name,
                &url[url::Position::BeforeHost..url::Position::AfterPort]
            ),
            Err(_) => self.name.clone(),
        }
    }
}

fn loopback(url: &Url) -> bool {
    match url.host() {
        Some(Host::Domain("localhost")) => true,
        Some(Host::Ipv4(ip)) => ip.is_loopback(),
        Some(Host::Ipv6(ip)) => ip.is_loopback(),
        _ => false,
    }
}

#[derive(Clone)]
pub struct Connection {
    pub profile: Profile,
    key: Option<String>,
    pub engine: Option<std::sync::Arc<tokio::sync::Mutex<crate::engines::Engine>>>,
}

impl Connection {
    pub fn new(profile: Profile, key: Option<String>) -> Result<Self, String> {
        profile.validate()?;
        let key = if profile.auth == Auth::None {
            None
        } else {
            let key = key
                .filter(|k| !k.trim().is_empty())
                .ok_or_else(|| format!("Добавьте ключ для «{}»", profile.name))?;
            if !key.bytes().all(|b| b.is_ascii_graphic()) || key.len() > 4096 {
                return Err("Проверьте формат ключа".into());
            }
            Some(key)
        };
        Ok(Self {
            profile,
            key,
            engine: None,
        })
    }

    pub fn http_client(&self) -> anyhow::Result<reqwest::Client> {
        let mut builder = reqwest::Client::builder()
            .connect_timeout(Duration::from_secs(8))
            .redirect(reqwest::redirect::Policy::none());
        if self.profile.is_local() {
            builder = builder.no_proxy();
        }
        Ok(builder.build()?)
    }

    pub fn auth_header(&self) -> Option<(String, String)> {
        let key = self.key.as_ref()?;
        Some(match self.profile.auth {
            Auth::None => return None,
            Auth::Bearer => ("Authorization".into(), format!("Bearer {key}")),
            Auth::Token => ("Authorization".into(), format!("Token {key}")),
            Auth::ApiKey => ("x-api-key".into(), key.clone()),
        })
    }

    pub fn authorize(&self, request: reqwest::RequestBuilder) -> reqwest::RequestBuilder {
        if let Some((name, value)) = self.auth_header() {
            let mut value = reqwest::header::HeaderValue::from_str(&value)
                .expect("validated ASCII credentials");
            value.set_sensitive(true);
            request.header(name, value)
        } else {
            request
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn restrict_plaintext_and_credential_leaks() {
        let mut profile = Profile::openai();
        for endpoint in [
            "https://service.test/api/v1/chat/completions",
            "http://[::1]:8000",
            "http://localhost:1234",
            "http://127.0.0.1",
        ] {
            profile.endpoint = endpoint.into();
            profile.validate().unwrap();
        }
        for endpoint in [
            "ws://localhost",
            "https://user:pass@example.com",
            "https://host/path?token=x",
            "http://localhost.example.com",
            "http://192.168.10.1",
            "file:///test",
        ] {
            profile.endpoint = endpoint.into();
            assert!(profile.validate().is_err());
        }
    }
    #[test]
    fn auth_is_explicit() {
        let mut profile = Profile::openai();
        profile.auth = Auth::None;
        assert!(Connection::new(profile.clone(), Some("ignored".into()))
            .unwrap()
            .auth_header()
            .is_none());
        profile.auth = Auth::Token;
        assert!(Connection::new(profile.clone(), Some("a\rb".into())).is_err());
        assert_eq!(
            Connection::new(profile, Some("demo".into()))
                .unwrap()
                .auth_header()
                .unwrap()
                .1,
            "Token demo"
        );
    }
}
