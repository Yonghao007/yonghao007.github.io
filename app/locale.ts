export type Locale = "en" | "zh";

export function localPath(locale: Locale, path: string) {
  return locale === "zh" ? (path === "/" ? "/zh" : `/zh${path}`) : path;
}

export function copy(locale: Locale, english: string, chinese: string) {
  return locale === "zh" ? chinese : english;
}
