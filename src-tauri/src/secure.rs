use keyring::Entry;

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

pub fn get_deepgram_key() -> Result<String, String> {
    read_key(DG_TARGET)?.ok_or_else(|| "Добавьте ключ Deepgram в настройках".into())
}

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

pub fn status() -> (bool, bool, Option<String>) {
    let dg = read_key(DG_TARGET);
    let oa = read_key(OA_TARGET);
    let error = dg.as_ref().err().or_else(|| oa.as_ref().err()).cloned();
    (matches!(dg, Ok(Some(_))), matches!(oa, Ok(Some(_))), error)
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
