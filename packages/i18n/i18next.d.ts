import 'react-i18next';
// 💡 Import the structure of your main translation file's JSON (the default namespace)
// This structure must match the resource structure in your shared package.
import translationEn from './locales/en/translate.json'; 
import { TranslationKeys } from './i18n.keys';

// 💡 This is the core line: define your custom type modules.
declare module 'react-i18next' {
  interface CustomTypeOptions {
    // 1. Set the default namespace (e.g., 'translation' from your JSON)
    defaultNS: 'translation';
    // 2. Define the exact structure of your resources (all namespaces)
    // Here, we only have the default 'translation' namespace.
    resources: {
      translation: TranslationKeys;
      // If you had other namespaces (e.g., 'common'), you'd add them here:
      // common: typeof commonEn;
    };
  }
}
