// packages/i18n-resources/index.js (or similar)

import en_translation from './en/translate.json';
import mm_translation from './mm/translate.json';

// Structure the resources for i18next
export const i18n_resources = {
  en: { 
    translation: en_translation 
  },
  mm: { 
    translation: mm_translation 
  },
  // Add other languages here
};

// You may also export a list of supported languages
export const availableLanguages = ['en', 'mm'];