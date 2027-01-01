use crate::{
    config::Config,
    providers::{Auth, Connection, Profile},
};
use keyring::Entry;
use serde::Deserialize;
use sha2::{Digest, Sha256};
use std::collections::{HashMap, HashSet};

// Compatibility namespace: renaming it would orphan existing OS credentials.
const SERVICE: &str = "interview-translator";
const DG_TARGET: &str = "deepgram_api_key";
const OA_TARGET: &str = "openai_api_key";

fn entry(target: &str) -> keyring::Result<Entry> {
    Entry::new(SERVICE, target)
}

fn read_key(target: &str) -> Result<Option<String>, String> {
    match entry(target).and_then(|e| e.get_password()) {
        Ok(value) => Ok(Some(value).filter(|k| !k.trim().is_empty())),
        Err(keyring::Error::NoEntry) => Ok(None),
        Err(_) => Err(format!(
            "Хранилище ключей недоступно ({}). Разблокируйте его и повторите попытку.",
            crate::platform::info().credential_store
        )),
    }
}

#[cfg(test)]
pub fn get_deepgram_key() -> Result<String, String> {
    read_key(DG_TARGET)?.ok_or_else(|| "Добавьте ключ Deepgram в настройках".into())
}

#[cfg(test)]
pub fn get_openai_key() -> Result<String, String> {
    read_key(OA_TARGET)?.ok_or_else(|| "Добавьте ключ OpenAI в настройках".into())
}

fn save_key(target: &str, provider: &str, key: &str) -> Result<(), String> {
    entry(target)
        .and_then(|e| e.set_password(key))
        .map_err(|e| {
            format!(
                "Не удалось сохранить ключ {provider} в {}: {e}",
                crate::platform::info().credential_store
            )
        })
}

pub fn set_deepgram_key(key: &str) -> Result<(), String> {
    save_key(DG_TARGET, "Deepgram", key)
}

pub fn set_openai_key(key: &str) -> Result<(), String> {
    save_key(OA_TARGET, "OpenAI", key)
}

#[derive(Deserialize)]
pub struct CredentialChange {
    pub id: String,
    pub key: Option<String>,
}

// The fingerprint also binds credentials if someone edits config.json by hand.
fn target(profile: &Profile) -> Option<String> {
    if profile.auth == Auth::None {
        return None;
    }
    let reference = profile.credential_ref.as_deref()?;
    if reference == "legacy" {
        if profile.same_target(&Profile::deepgram()) {
            return Some(DG_TARGET.into());
        }
        if profile.same_target(&Profile::openai()) {
            return Some(OA_TARGET.into());
        }
        return None;
    }
    let id = uuid::Uuid::parse_str(reference).ok()?;
    let binding = serde_json::to_vec(&(
        &profile.id,
        profile.protocol,
        &profile.endpoint,
        profile.auth,
    ))
    .ok()?;
    Some(format!(
        "profile-{}-{:x}",
        id.simple(),
        Sha256::digest(binding)
    ))
}

pub fn connection(profile: &Profile, override_key: Option<String>) -> Result<Connection, String> {
    profile.validate()?;
    let key = match (override_key, target(profile)) {
        (None, Some(name)) => read_key(&name)?,
        (explicit, _) => explicit,
    };
    Connection::new(profile.clone(), key)
}

pub fn status(cfg: &Config) -> (HashMap<String, &'static str>, bool, Option<String>) {
    let mut ready = cfg.selected().is_ok();
    let mut error = None;
    let mut states = HashMap::new();
    for profile in &cfg.profiles {
        let selected =
            cfg.speech_profile_id == profile.id || cfg.translation_profile_id == profile.id;
        let state = match target(profile) {
            _ if profile.auth == Auth::None => "none",
            None => "missing",
            // Unused profiles must not unlock an unrelated credential store.
            Some(_) if !selected => "unchecked",
            Some(name) => match read_key(&name) {
                Ok(Some(_)) => "saved",
                Ok(None) => "missing",
                Err(reason) => {
                    error = Some(reason);
                    "unavailable"
                }
            },
        };
        if selected && (!matches!(state, "none" | "saved") || profile.validate().is_err()) {
            ready = false;
        }
        states.insert(profile.id.clone(), state);
    }
    (states, ready, error)
}

fn remove_key(name: &str) -> Result<(), String> {
    match entry(name).and_then(|e| e.delete_credential()) {
        Ok(()) | Err(keyring::Error::NoEntry) => Ok(()),
        Err(_) => Err("Не удалось удалить прежний ключ из системного хранилища".into()),
    }
}

pub fn save(old: &Config, cfg: &mut Config, changes: Vec<CredentialChange>) -> Result<(), String> {
    commit(
        old,
        cfg,
        changes,
        |name, key| save_key(name, "API", key),
        remove_key,
        |cfg| crate::config::save(cfg).map_err(|e| format!("Не удалось сохранить настройки: {e}")),
    )
}

fn commit(
    old: &Config,
    cfg: &mut Config,
    changes: Vec<CredentialChange>,
    mut write: impl FnMut(&str, &str) -> Result<(), String>,
    mut remove: impl FnMut(&str) -> Result<(), String>,
    persist: impl FnOnce(&Config) -> Result<(), String>,
) -> Result<(), String> {
    let mut pending = HashMap::new();
    for change in changes {
        if cfg.profile(&change.id).is_none() || pending.insert(change.id, change.key).is_some() {
            return Err("Неизвестное или повторное изменение ключа".into());
        }
    }
    let mut writes = Vec::new();
    for profile in &mut cfg.profiles {
        let previous = old.profile(&profile.id);
        let unchanged = previous.filter(|p| p.same_target(profile));
        profile.credential_ref = unchanged.and_then(|p| p.credential_ref.clone());
        if let Some(key) = pending.remove(&profile.id) {
            profile.credential_ref = None;
            if let Some(key) = key {
                if profile.auth == Auth::None {
                    return Err("Для подключения без авторизации ключ не используется".into());
                }
                let key = key.trim().to_owned();
                Connection::new(profile.clone(), Some(key.clone()))?;
                profile.credential_ref = Some(uuid::Uuid::new_v4().to_string());
                writes.push((target(profile).ok_or("Не удалось привязать ключ")?, key));
            }
        }
    }
    // Keep an old un-migrated secret only while its original profile still owns it.
    cfg.deepgram_key = old.deepgram_key.clone().filter(|_| {
        cfg.profiles
            .iter()
            .any(|p| target(p).as_deref() == Some(DG_TARGET))
    });
    cfg.openai_key = old.openai_key.clone().filter(|_| {
        cfg.profiles
            .iter()
            .any(|p| target(p).as_deref() == Some(OA_TARGET))
    });
    let mut created = Vec::new();
    let result = (|| {
        for (name, key) in writes {
            write(&name, &key)?;
            created.push(name);
        }
        persist(cfg)
    })();
    if let Err(e) = result {
        for name in created {
            if remove(&name).is_err() {
                log::warn!("Failed to clean up an unused credential after rollback");
            }
        }
        return Err(e);
    }
    let keep: HashSet<_> = cfg.profiles.iter().filter_map(target).collect();
    for name in old
        .profiles
        .iter()
        .filter_map(target)
        .filter(|name| !keep.contains(name))
    {
        if remove(&name).is_err() {
            log::warn!("Settings saved, but an unused credential could not be removed");
        }
    }
    Ok(())
}

fn migrated_config(
    cfg: &crate::config::Config,
    mut save_dg: impl FnMut(&str) -> Result<(), String>,
    mut save_oa: impl FnMut(&str) -> Result<(), String>,
) -> crate::config::Config {
    let mut migrated = cfg.clone();
    if let Some(k) = cfg.deepgram_key.as_deref().filter(|k| !k.is_empty()) {
        if save_dg(k).is_ok() {
            migrated.deepgram_key = None;
        }
    }
    if let Some(k) = cfg.openai_key.as_deref().filter(|k| !k.is_empty()) {
        if save_oa(k).is_ok() {
            migrated.openai_key = None;
        }
    }
    migrated
}
pub fn migrate_legacy_keys() {
    let _guard = crate::config::CONFIG_LOCK.lock().unwrap();
    let Ok(cfg) = crate::config::load() else {
        // Startup and get_config report the read error. Leave this profile intact.
        return;
    };
    let migrated = migrated_config(&cfg, set_deepgram_key, set_openai_key);
    if migrated.deepgram_key != cfg.deepgram_key || migrated.openai_key != cfg.openai_key {
        if let Err(e) = crate::config::save(&migrated) {
            log::error!("Credential migration config write failed: {e}");
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    fn changes() -> Vec<CredentialChange> {
        ["openai", "deepgram"]
            .into_iter()
            .map(|id| CredentialChange {
                id: id.into(),
                key: Some("synthetic".into()),
            })
            .collect()
    }

    #[test]
    fn failed_credential_or_file_write_keeps_previous_keys() {
        let old = Config::default();
        for fail_second in [true, false] {
            let mut cfg = old.clone();
            let mut written = Vec::new();
            let mut removed = Vec::new();
            let result = commit(
                &old,
                &mut cfg,
                changes(),
                |name, _| {
                    if fail_second && written.len() == 1 {
                        return Err("store unavailable".into());
                    }
                    written.push(name.to_owned());
                    Ok(())
                },
                |name| {
                    removed.push(name.to_owned());
                    Ok(())
                },
                |_| Err("disk full".into()),
            );
            assert!(result.is_err());
            assert_eq!(removed, written);
            assert_eq!(removed.len(), if fail_second { 1 } else { 2 });
            assert!(removed.iter().all(|n| n.starts_with("profile-")));
        }
    }

    #[test]
    fn server_change_cannot_reuse_an_old_secret() {
        let old = Config::default();
        let mut cfg = old.clone();
        cfg.profiles[1].endpoint = "https://gateway.test/v1/chat/completions".into();
        assert_eq!(target(&cfg.profiles[1]), None);
        commit(
            &old,
            &mut cfg,
            vec![],
            |_, _| unreachable!(),
            |name| {
                assert_eq!(name, OA_TARGET);
                Ok(())
            },
            |_| Ok(()),
        )
        .unwrap();
        assert!(cfg.profiles[1].credential_ref.is_none());
        let old = cfg.clone();
        commit(
            &old,
            &mut cfg,
            changes(),
            |_, _| Ok(()),
            |_| Ok(()),
            |_| Ok(()),
        )
        .unwrap();
        let bound = target(&cfg.profiles[1]).unwrap();
        cfg.profiles[1].name = "renamed".into();
        assert_eq!(target(&cfg.profiles[1]).unwrap(), bound);
        cfg.profiles[1].endpoint = Profile::openai().endpoint;
        assert_ne!(target(&cfg.profiles[1]).unwrap(), bound);
        assert!(!serde_json::to_string(&cfg).unwrap().contains("synthetic"));
    }

    #[test]
    fn two_keyless_servers_require_no_credential_store() {
        let mut cfg = Config::default();
        let mut speech = Profile::deepgram();
        speech.id = "speech".into();
        speech.endpoint = "ws://localhost:2700".into();
        speech.auth = Auth::None;
        speech.protocol = crate::providers::Protocol::Vosk;
        let mut translation = Profile::openai();
        translation.id = "translation".into();
        translation.endpoint = "http://127.0.0.1:11434/v1/chat/completions".into();
        translation.auth = Auth::None;
        cfg.speech_profile_id.clone_from(&speech.id);
        cfg.translation_profile_id.clone_from(&translation.id);
        cfg.profiles.extend([speech, translation]);
        let (states, ready, error) = status(&cfg);
        assert!(ready && error.is_none());
        assert_eq!(states["openai"], "unchecked");
        let (speech, translation) = cfg.selected().unwrap();
        for profile in [speech, translation] {
            assert!(connection(profile, None).unwrap().auth_header().is_none());
        }
    }

    #[test]
    fn partial_credential_migration_keeps_failed_key() {
        let cfg = crate::config::Config {
            deepgram_key: Some("dg".into()),
            openai_key: Some("oa".into()),
            ..Default::default()
        };
        let migrated = migrated_config(&cfg, |_| Ok(()), |_| Err("unavailable".into()));
        assert!(migrated.deepgram_key.is_none());
        assert_eq!(migrated.openai_key.as_deref(), Some("oa"));
        let migrated = migrated_config(&cfg, |_| Err("unavailable".into()), |_| Ok(()));
        assert_eq!(migrated.deepgram_key.as_deref(), Some("dg"));
        assert!(migrated.openai_key.is_none());
    }
    #[test]
    #[ignore = "requires an unlocked platform credential store"]
    fn keyring_round_trip() {
        let e = Entry::new(SERVICE, "test_round_trip").unwrap();
        e.set_password("test-value").unwrap();
        let v = e.get_password().unwrap();
        assert_eq!(v, "test-value");
        let _ = e.delete_credential();
    }
}
