import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type Locale } from "./i18n";

/** The visitor's chosen language, from their cookie. Defaults to English. */
export async function getLocale(): Promise<Locale> {
  if (typeof document === "undefined") {
    return DEFAULT_LOCALE;
  }
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${LOCALE_COOKIE}=`));
  const value = match ? decodeURIComponent(match.split("=")[1] ?? "") : undefined;
  return isLocale(value) ? value : DEFAULT_LOCALE;
}
