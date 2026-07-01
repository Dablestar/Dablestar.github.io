import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import enTranslation from "./localization/en.json";
import koTranslation from "./localization/ko.json";

i18next
.use(initReactI18next)
.use(LanguageDetector)
.init({
    debug: true,
    fallbackLng: "en",
    resources: {
        en: enTranslation,
        ko: koTranslation
    },
})