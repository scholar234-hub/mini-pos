import 'react-i18next'
import { TranslationKeys } from './i18n.keys'

declare module 'react-i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation'
    resources: {
      translation: TranslationKeys
    }
  }
}
