const dictionaries = {
  fr: () => import("./dictionaries/fr.json").then((m) => m.default),
  en: () => import("./dictionaries/en.json").then((m) => m.default),
}

export type PolicyBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }

export interface Dictionary {
  metadata: { title: string; description: string }
  site: {
    appName: string
    tagline: string
    switchLanguage: string
    switchLanguageLabel: string
  }
  policy: {
    title: string
    effectiveLabel: string
    effectiveDate: string
    lastUpdatedLabel: string
    lastUpdatedDate: string
    intro: string
    sections: { id: string; heading: string; blocks: PolicyBlock[] }[]
  }
  footer: {
    noteBeforeLink: string
    analyticsLinkText: string
    analyticsLinkUrl: string
    noteAfterLink: string
  }
}

export type Locale = keyof typeof dictionaries

export const locales = ["fr", "en"] as const satisfies readonly Locale[]
export const defaultLocale: Locale = "fr"

export const hasLocale = (locale: string): locale is Locale =>
  locale in dictionaries

// Les fichiers JSON ne fournissent pas de types littéraux pour le
// discriminant `type` des blocs ; le contenu est validé par Dictionary.
export const getDictionary = async (locale: Locale): Promise<Dictionary> =>
  (await dictionaries[locale]()) as Dictionary
