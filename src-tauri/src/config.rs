use crate::providers::Profile;
use serde::{Deserialize, Serialize};
use std::path::Path;
use std::sync::Mutex;

pub static CONFIG_LOCK: Mutex<()> = Mutex::new(());
pub const OPENAI_MODEL_DEFAULT: &str = "gpt-4.1-mini";
pub const DEEPGRAM_MODEL_DEFAULT: &str = "nova-3";
pub const LANGUAGES: &[&str] = &[
    "en", "ru", "uk", "de", "fr", "es", "pt", "it", "nl", "pl", "ro", "ja", "ko", "zh",
];

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(default)]
pub struct Config {
    pub schema_version: u32,
    pub ui_language: String,
    pub profiles: Vec<Profile>,
    pub speech_profile_id: String,
    pub translation_profile_id: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub deepgram_key: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub openai_key: Option<String>,
    #[serde(skip_serializing)]
    pub openai_model: String,
    #[serde(skip_serializing)]
    pub deepgram_model: String,
    pub source_language: String,
    pub target_language: String,
    pub glossary: String,
    pub save_history: bool,
    pub close_to_tray: bool,
    pub minimize_to_tray: bool,
    pub overlay_lines: usize,
    pub overlay_opacity: f64,
    pub overlay_font_size: f64,
    pub overlay_history_line_height: f64,
    pub overlay_history_spacing: f64,
    pub history_font_size: f64,
    pub history_line_height: f64,
    pub history_entry_spacing: f64,

    pub overlay_line_height: f64,
    pub overlay_realtime_font_size: f64,
    pub overlay_bg_color: String,
    pub overlay_text_color: String,
    pub overlay_history_color: String,
    pub overlay_show_source: bool,
    pub audio_device: Option<String>,
    pub audio_device_name: Option<String>,
    pub overlay_x: Option<f64>,
    pub overlay_y: Option<f64>,
    pub overlay_width: Option<f64>,
    pub overlay_height: Option<f64>,
}

impl Default for Config {
    fn default() -> Self {
        Self {
            schema_version: 1,
            ui_language: "ru".into(),
            profiles: vec![Profile::deepgram(), Profile::openai()],
            speech_profile_id: "deepgram".into(),
            translation_profile_id: "openai".into(),
            deepgram_key: None,
            openai_key: None,
            openai_model: OPENAI_MODEL_DEFAULT.into(),
            deepgram_model: DEEPGRAM_MODEL_DEFAULT.into(),
            source_language: "en".into(),
            target_language: "ru".into(),
            glossary: String::new(),
            save_history: true,
            close_to_tray: !cfg!(target_os = "linux"),
            minimize_to_tray: false,
            overlay_lines: 3,
            overlay_opacity: 0.88,
            overlay_font_size: 16.0,
            overlay_history_line_height: 1.2,
            overlay_history_spacing: 6.0,
            history_font_size: 13.0,
            history_line_height: 1.25,
            history_entry_spacing: 8.0,

            overlay_line_height: 1.25,
            overlay_realtime_font_size: 26.0,
            overlay_bg_color: "#111827".into(),
            overlay_text_color: "#f8fafc".into(),
            overlay_history_color: "#a9b7cc".into(),
            overlay_show_source: true,
            audio_device: None,
            audio_device_name: None,
            overlay_x: None,
            overlay_y: None,
            overlay_width: None,
            overlay_height: None,
        }
    }
}

impl Config {
    pub fn profile(&self, id: &str) -> Option<&Profile> {
        self.profiles.iter().find(|p| p.id == id)
    }

    pub fn selected(&self) -> Result<(&Profile, &Profile), String> {
        let speech = self
            .profile(&self.speech_profile_id)
            .filter(|p| !p.translates())
            .ok_or("Выберите подключение для распознавания речи")?;
        let translation = self
            .profile(&self.translation_profile_id)
            .filter(|p| p.translates())
            .ok_or("Выберите подключение для перевода")?;
        Ok((speech, translation))
    }

    pub fn validate(&self) -> Result<(), String> {
        let mut ids = std::collections::HashSet::new();
        if self.schema_version != 1 || self.profiles.len() > 128 {
            return Err("Проверьте версию настроек и число подключений".into());
        }
        for profile in &self.profiles {
            profile.validate()?;
            if !ids.insert(&profile.id) {
                return Err("Повторяется идентификатор подключения".into());
            }
        }
        for (id, translates) in [
            (&self.speech_profile_id, false),
            (&self.translation_profile_id, true),
        ] {
            if !id.is_empty()
                && !self
                    .profile(id)
                    .is_some_and(|p| p.translates() == translates)
            {
                return Err("Проверьте выбранное подключение".into());
            }
        }
        self.validate_common()
    }

    pub fn validate_common(&self) -> Result<(), String> {
        if !LANGUAGES.contains(&self.ui_language.as_str())
            || !LANGUAGES.contains(&self.source_language.as_str())
            || !LANGUAGES.contains(&self.target_language.as_str())
        {
            return Err("Неподдерживаемый язык".into());
        }
        if self.glossary.chars().count() > 4000 {
            return Err("Словарь: не более 4000 символов".into());
        }
        for (value, min, max) in [
            (self.overlay_opacity, 0.15, 1.0),
            (self.overlay_font_size, 12.0, 48.0),
            (self.overlay_history_line_height, 1.0, 2.0),
            (self.overlay_history_spacing, 0.0, 24.0),
            (self.history_font_size, 11.0, 24.0),
            (self.history_line_height, 1.0, 2.0),
            (self.history_entry_spacing, 2.0, 24.0),
            (self.overlay_line_height, 1.0, 2.0),
            (self.overlay_realtime_font_size, 14.0, 64.0),
        ] {
            if !value.is_finite() || !(min..=max).contains(&value) {
                return Err("Настройки субтитров вне допустимого диапазона".into());
            }
        }
        if !(1..=8).contains(&self.overlay_lines) {
            return Err("Допустимо от 1 до 8 строк".into());
        }
        for c in [
            &self.overlay_bg_color,
            &self.overlay_text_color,
            &self.overlay_history_color,
        ] {
            if c.len() != 7 || !c.starts_with('#') || !c[1..].bytes().all(|b| b.is_ascii_hexdigit())
            {
                return Err("Цвет должен иметь формат #RRGGBB".into());
            }
        }
        Ok(())
    }
}

pub fn config_path() -> std::path::PathBuf {
    // Optional portable/test profile; affects settings and transcripts, not the OS credential store.
    if let Some(dir) = std::env::var_os("BABELHACK_DATA_DIR")
        .or_else(|| std::env::var_os("INTERVIEW_TRANSLATOR_DATA_DIR"))
    {
        let dir = std::path::PathBuf::from(dir);
        if dir.is_absolute() {
            return dir.join("config.json");
        }
    }
    // Keep the original profile so upgrades retain settings and history.
    dirs::config_dir()
        .unwrap_or_else(|| std::path::PathBuf::from("."))
        .join("interview-translator")
        .join("config.json")
}

fn decode_config(data: &[u8]) -> Result<Config, serde_json::Error> {
    let value: serde_json::Value = serde_json::from_slice(data)?;
    let legacy_size = value.get("overlay_history_line_height").is_none();
    let legacy_profiles = value.get("profiles").is_none();
    let mut cfg: Config = serde_json::from_value(value)?;
    if cfg.schema_version != 1 {
        return Err(serde::de::Error::custom("Unsupported settings version"));
    }
    if !LANGUAGES.contains(&cfg.ui_language.as_str()) {
        cfg.ui_language = "ru".into();
    }
    if legacy_profiles {
        cfg.profiles[0].model.clone_from(&cfg.deepgram_model);
        cfg.profiles[1].model.clone_from(&cfg.openai_model);
    }
    // Migrate the old stock size once; preserve user-selected sizes.
    if legacy_size && cfg.overlay_font_size == 20.0 {
        cfg.overlay_font_size = 16.0;
    }
    Ok(cfg)
}

pub fn load() -> Result<Config, String> {
    load_from(&config_path())
}

fn load_from(path: &Path) -> Result<Config, String> {
    match std::fs::read(path) {
        // A malformed legacy profile may still contain credentials. Never write
        // defaults over it or echo a deserialization error containing its values.
        Ok(data) => decode_config(&data).map_err(|_| {
            format!(
                "Не удалось разобрать настройки в {}. Проверьте файл и перезапустите приложение.",
                path.display()
            )
        }),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(Config::default()),
        Err(e) => Err(format!("Не удалось прочитать {}: {e}", path.display())),
    }
}

pub fn write_json(path: &Path, value: &impl Serialize) -> std::io::Result<()> {
    use std::io::Write;
    if let Some(dir) = path.parent() {
        #[cfg(unix)]
        {
            use std::os::unix::fs::DirBuilderExt;
            std::fs::DirBuilder::new()
                .recursive(true)
                .mode(0o700)
                .create(dir)?;
        }
        #[cfg(not(unix))]
        std::fs::create_dir_all(dir)?;
    }
    let tmp = path.with_extension(format!("{}.tmp", std::process::id()));
    let mut file = std::fs::File::create(&tmp)?;
    #[cfg(unix)]
    {
        use std::os::unix::fs::PermissionsExt;
        file.set_permissions(std::fs::Permissions::from_mode(0o600))?;
    }
    file.write_all(&serde_json::to_vec_pretty(value)?)?;
    file.sync_all()?;
    drop(file);
    std::fs::rename(tmp, path)
}

pub fn save(cfg: &Config) -> std::io::Result<()> {
    write_json(&config_path(), cfg)
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn interface_language_round_trips_independently_of_the_translation_pair() {
        for language in LANGUAGES {
            let cfg = Config {
                ui_language: language.to_string(),
                source_language: "ja".into(),
                target_language: "fr".into(),
                ..Config::default()
            };
            cfg.validate().unwrap();
            let restored = decode_config(&serde_json::to_vec(&cfg).unwrap()).unwrap();
            assert_eq!(restored.ui_language, *language);
            assert_eq!(restored.source_language, "ja");
            assert_eq!(restored.target_language, "fr");
        }
        assert_eq!(decode_config(b"{}").unwrap().ui_language, "ru");
        assert_eq!(
            decode_config(br#"{"ui_language":"unknown"}"#)
                .unwrap()
                .ui_language,
            "ru"
        );
        assert!(Config {
            ui_language: "unknown".into(),
            ..Config::default()
        }
        .validate()
        .is_err());
    }
    #[test]
    fn migrate_models_but_respect_an_empty_profile_list() {
        let cfg =
            decode_config(br#"{"deepgram_model":"nova-2","openai_model":"my-model"}"#).unwrap();
        assert_eq!(cfg.selected().unwrap().0.model, "nova-2");
        assert_eq!(cfg.selected().unwrap().1.model, "my-model");
        let cfg =
            decode_config(br#"{"profiles":[],"speech_profile_id":"","translation_profile_id":""}"#)
                .unwrap();
        cfg.validate().unwrap();
        assert!(cfg.selected().is_err());
        assert!(decode_config(br#"{"schema_version":2}"#).is_err());
    }
    #[test]
    fn old_config_gets_new_defaults() {
        let c: Config = serde_json::from_str(r#"{"overlay_lines":5}"#).unwrap();
        assert_eq!(c.target_language, "ru");
        assert_eq!(c.overlay_lines, 5);
        assert_eq!(c.overlay_font_size, 16.0);
        assert_eq!(c.history_line_height, 1.25);
        assert_eq!(
            decode_config(br#"{"overlay_font_size":20}"#)
                .unwrap()
                .overlay_font_size,
            16.0
        );
        assert_eq!(
            decode_config(br#"{"overlay_font_size":24}"#)
                .unwrap()
                .overlay_font_size,
            24.0
        );
        assert_eq!(
            decode_config(br#"{"overlay_font_size":20,"overlay_history_line_height":1.2}"#)
                .unwrap()
                .overlay_font_size,
            20.0
        );
        assert!(c.validate().is_ok());
    }
    #[test]
    fn rejects_invalid_settings() {
        for c in [
            Config {
                overlay_opacity: f64::NAN,
                ..Default::default()
            },
            Config {
                overlay_bg_color: "red".into(),
                ..Default::default()
            },
            Config {
                source_language: "xx".into(),
                ..Default::default()
            },
        ] {
            assert!(c.validate().is_err());
        }
    }
    #[test]
    fn only_a_missing_profile_uses_defaults() {
        let dir = std::env::temp_dir().join(format!("babelhack-read-{}", std::process::id()));
        std::fs::create_dir(&dir).unwrap();
        let path = dir.join("config.json");
        assert!(load_from(&path).unwrap().save_history);
        assert!(load_from(&dir).is_err());
        let invalid = br#"{"save_history":"sensitive-value"}"#;
        std::fs::write(&path, invalid).unwrap();
        let error = load_from(&path).unwrap_err();
        assert!(!error.contains("sensitive-value"));
        assert_eq!(std::fs::read(&path).unwrap(), invalid);
        std::fs::remove_file(path).unwrap();
        std::fs::remove_dir(dir).unwrap();
    }
    #[test]
    fn atomic_write_replaces_existing_file() {
        let dir = std::env::temp_dir().join(format!("translator-config-{}", std::process::id()));
        let path = dir.join("config.json");
        write_json(&path, &vec![1]).unwrap();
        write_json(&path, &vec![2]).unwrap();
        assert_eq!(std::fs::read_to_string(&path).unwrap(), "[\n  2\n]");
        std::fs::remove_file(path).unwrap();
        std::fs::remove_dir(dir).unwrap();
    }
}
