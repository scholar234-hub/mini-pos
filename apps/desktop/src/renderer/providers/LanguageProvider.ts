import type { I18nProvider } from "@refinedev/core"
import i18n from "@pos/i18n"

export const i18nProvider: I18nProvider = {
  translate: (key: string, options?: Record<string, unknown>) => (i18n.t as any)(key, options),
  changeLocale: (lang: string) => i18n.changeLanguage(lang),
  getLocale: () => i18n.language ?? "mm",
}
