

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Importa los archivos de traducción para cada idioma
import translationES from './locales/es/translation.json';
import translationEN from './locales/en/translation.json';

const resources = {
  en: {
    translation: translationEN // Asigna la traducción en inglés al namespace 'translation'
  },
  es: {
    translation: translationES // Asigna la traducción en español al namespace 'translation'
  }
};

i18n
  .use(LanguageDetector) // Detecta el idioma del navegador del usuario
  .use(initReactI18next) // Pasa la instancia de i18n a react-i18next
  .init({
    resources,
    fallbackLng: 'en', // Idioma de respaldo si la traducción no existe
    interpolation: {
      escapeValue: false // No es necesario escapar, React ya lo hace
    }
  });
export default i18n;