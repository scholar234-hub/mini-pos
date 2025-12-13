import type { I18nProvider } from "@refinedev/core"
import { useTranslation as useI18Next } from "react-i18next";

const { t, i18n } = useI18Next();

export const i18nProvider: I18nProvider = {
  translate: (key: string, options?: Record<string, unknown>) =>
    ((i18n.t as any)(key, options) as string) ?? key,
  changeLocale: async (lang: string) => {
    await i18n.changeLanguage(lang)
    return lang
  },
  getLocale: () => i18n.language ?? "mm",
}
