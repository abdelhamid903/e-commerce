import type { Locale } from "./config";
import ar from "./dictionaries/ar.json";
import en from "./dictionaries/en.json";
const dictionaries = { ar, en };
export function hasLocale(value: string): value is Locale { return value in dictionaries; }
export async function getDictionary(locale: Locale) { return dictionaries[locale]; }
