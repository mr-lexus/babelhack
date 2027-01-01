//! Native windows and the tray use the same offline catalogs as React.
//! The Russian source string is the fallback for old profiles.
use std::collections::HashMap;

#[derive(Default)]
pub struct Labels(HashMap<String, String>);

impl Labels {
    pub fn load(language: &str) -> Self {
        let json = match language {
            "en" => include_str!("../../src/locales/en.json"),
            "uk" => include_str!("../../src/locales/uk.json"),
            "de" => include_str!("../../src/locales/de.json"),
            "fr" => include_str!("../../src/locales/fr.json"),
            "es" => include_str!("../../src/locales/es.json"),
            "pt" => include_str!("../../src/locales/pt.json"),
            "it" => include_str!("../../src/locales/it.json"),
            "nl" => include_str!("../../src/locales/nl.json"),
            "pl" => include_str!("../../src/locales/pl.json"),
            "ro" => include_str!("../../src/locales/ro.json"),
            "ja" => include_str!("../../src/locales/ja.json"),
            "ko" => include_str!("../../src/locales/ko.json"),
            "zh" => include_str!("../../src/locales/zh.json"),
            _ => return Self::default(),
        };
        Self(serde_json::from_str(json).expect("invalid bundled interface language"))
    }

    pub fn text<'a>(&'a self, source: &'a str) -> &'a str {
        self.0.get(source).map_or(source, String::as_str)
    }

    pub fn overlay_title(&self) -> String {
        format!("Babel Hack · {}", self.text("Субтитры"))
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn native_labels_are_translated_and_catalogs_have_the_same_keys() {
        let reference = Labels::load("en");
        assert_eq!(reference.text("Настройки"), "Settings");
        for &language in crate::config::LANGUAGES {
            let labels = Labels::load(language);
            if language == "ru" {
                assert_eq!(labels.overlay_title(), "Babel Hack · Субтитры");
                continue;
            }
            assert_eq!(labels.0.len(), reference.0.len(), "{language}");
            for key in reference.0.keys() {
                assert!(
                    labels.0.get(key).is_some_and(|s| !s.trim().is_empty()),
                    "{language} missing {key}"
                );
            }
            assert_ne!(labels.text("Настройки"), "Настройки", "{language}");
            assert!(labels.overlay_title().starts_with("Babel Hack · "));
        }
    }
}
