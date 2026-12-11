import type { Dictionary, Locale } from "@/content/types";
import { apiFetchTexts, type ApiSiteText } from "./api";
import { toPlainText } from "./rich-text";

export type MergedDictionaries = {
  /** Plain strings — safe anywhere (attributes, titles, templates). */
  t: Dictionary;
  /** Same shape, values may contain admin formatting HTML. */
  rt: Dictionary;
};

function deepCloneDictionary(base: Dictionary): Dictionary {
  return JSON.parse(JSON.stringify(base)) as Dictionary;
}

function mapStrings(value: unknown): unknown {
  if (typeof value === "string") return toPlainText(value);
  if (Array.isArray(value)) return value.map(mapStrings);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, mapStrings(item)]),
    );
  }
  return value;
}

/** The bundled fallback texts may contain formatting HTML; `t` must stay plain. */
export function staticDictionaries(base: Dictionary): MergedDictionaries {
  return { t: mapStrings(base) as Dictionary, rt: base };
}

function setLeafByPath(
  target: Record<string, unknown>,
  path: string,
  value: string,
) {
  const parts = path.split(".").filter(Boolean);
  if (parts.length === 0) return;

  let cursor: Record<string, unknown> = target;
  for (let i = 0; i < parts.length - 1; i += 1) {
    const part = parts[i];
    const next = cursor[part];
    if (next == null || typeof next !== "object" || Array.isArray(next)) {
      const created: Record<string, unknown> = {};
      cursor[part] = created;
      cursor = created;
    } else {
      cursor = next as Record<string, unknown>;
    }
  }

  cursor[parts[parts.length - 1]] = value;
}

export function mergeTextsIntoDictionary(
  base: Dictionary,
  rows: ApiSiteText[],
  locale: Locale,
): MergedDictionaries {
  const t = mapStrings(base) as Dictionary;
  const rt = deepCloneDictionary(base);
  for (const row of rows) {
    const value = locale === "ka" ? row.valueKa : row.valueEn;
    setLeafByPath(rt as unknown as Record<string, unknown>, row.key, value);
    setLeafByPath(
      t as unknown as Record<string, unknown>,
      row.key,
      toPlainText(value),
    );
  }
  return { t, rt };
}

export async function loadMergedDictionary(
  base: Dictionary,
  locale: Locale,
): Promise<MergedDictionaries> {
  try {
    const rows = await apiFetchTexts();
    return mergeTextsIntoDictionary(base, rows, locale);
  } catch {
    return staticDictionaries(base);
  }
}
