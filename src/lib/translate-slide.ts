import type { AnyElement, Page } from "@/store/editor";

export type TranslateLanguage = {
  code: string;
  name: string;
  nativeName: string;
  rtl?: boolean;
};

export const TRANSLATE_LANGUAGES: TranslateLanguage[] = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "es", name: "Spanish", nativeName: "Español" },
  { code: "fr", name: "French", nativeName: "Français" },
  { code: "de", name: "German", nativeName: "Deutsch" },
  { code: "it", name: "Italian", nativeName: "Italiano" },
  { code: "pt", name: "Portuguese", nativeName: "Português" },
  { code: "nl", name: "Dutch", nativeName: "Nederlands" },
  { code: "pl", name: "Polish", nativeName: "Polski" },
  { code: "ru", name: "Russian", nativeName: "Русский" },
  { code: "uk", name: "Ukrainian", nativeName: "Українська" },
  { code: "tr", name: "Turkish", nativeName: "Türkçe" },
  { code: "ar", name: "Arabic", nativeName: "العربية", rtl: true },
  { code: "he", name: "Hebrew", nativeName: "עברית", rtl: true },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "ja", name: "Japanese", nativeName: "日本語" },
  { code: "ko", name: "Korean", nativeName: "한국어" },
  { code: "zh-CN", name: "Chinese (Simplified)", nativeName: "简体中文" },
  { code: "zh-TW", name: "Chinese (Traditional)", nativeName: "繁體中文" },
  { code: "vi", name: "Vietnamese", nativeName: "Tiếng Việt" },
  { code: "th", name: "Thai", nativeName: "ไทย" },
  { code: "id", name: "Indonesian", nativeName: "Bahasa Indonesia" },
  { code: "sv", name: "Swedish", nativeName: "Svenska" },
  { code: "no", name: "Norwegian", nativeName: "Norsk" },
  { code: "da", name: "Danish", nativeName: "Dansk" },
  { code: "fi", name: "Finnish", nativeName: "Suomi" },
  { code: "el", name: "Greek", nativeName: "Ελληνικά" },
  { code: "cs", name: "Czech", nativeName: "Čeština" },
  { code: "ro", name: "Romanian", nativeName: "Română" },
  { code: "hu", name: "Hungarian", nativeName: "Magyar" },
];

export type TranslateScope = "slide" | "deck" | "selection";
export type TranslateDelivery = "replace" | "duplicate";

export type TranslatableEntry = {
  key: string;
  pageIndex: number;
  elementId: string | null;
  kind: "text" | "button" | "ui" | "table" | "quiz" | "chart" | "notes";
  label: string;
  text: string;
  apply: (elOrPage: unknown, nextText: string) => void;
};

function hasLetters(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (!/\p{L}/u.test(trimmed)) return false;
  if (/^(?:https?:\/\/|mailto:|tel:|www\.)\S+$/i.test(trimmed)) return false;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return false;
  return true;
}

export function extractTranslatableEntries(
  pages: Page[],
  options: {
    scope: TranslateScope;
    currentIndex: number;
    selectedIds: string[];
    includeNotes: boolean;
  },
): TranslatableEntry[] {
  const entries: TranslatableEntry[] = [];
  const pageIndices =
    options.scope === "deck"
      ? pages.map((_, idx) => idx)
      : [Math.max(0, Math.min(pages.length - 1, options.currentIndex))];

  const selectedSet = new Set(options.selectedIds);

  for (const pageIndex of pageIndices) {
    const page = pages[pageIndex];
    if (!page) continue;

    for (const el of page.elements) {
      if (options.scope === "selection" && !selectedSet.has(el.id)) continue;

      switch (el.type) {
        case "text":
          if (hasLetters(el.text)) {
            entries.push({
              key: `${pageIndex}:${el.id}:text`,
              pageIndex,
              elementId: el.id,
              kind: "text",
              label: el.name || "Text",
              text: el.text,
              apply: (target, next) => {
                (target as Extract<AnyElement, { type: "text" }>).text = next;
              },
            });
          }
          break;
        case "button":
          if (hasLetters(el.text)) {
            entries.push({
              key: `${pageIndex}:${el.id}:button`,
              pageIndex,
              elementId: el.id,
              kind: "button",
              label: el.name || "Button",
              text: el.text,
              apply: (target, next) => {
                (target as Extract<AnyElement, { type: "button" }>).text = next;
              },
            });
          }
          break;
        case "ui":
          if (hasLetters(el.title)) {
            entries.push({
              key: `${pageIndex}:${el.id}:ui:title`,
              pageIndex,
              elementId: el.id,
              kind: "ui",
              label: `${el.name || "Widget"} title`,
              text: el.title,
              apply: (target, next) => {
                (target as Extract<AnyElement, { type: "ui" }>).title = next;
              },
            });
          }
          if (hasLetters(el.body)) {
            entries.push({
              key: `${pageIndex}:${el.id}:ui:body`,
              pageIndex,
              elementId: el.id,
              kind: "ui",
              label: `${el.name || "Widget"} body`,
              text: el.body,
              apply: (target, next) => {
                (target as Extract<AnyElement, { type: "ui" }>).body = next;
              },
            });
          }
          el.items.forEach((item, idx) => {
            if (hasLetters(item)) {
              entries.push({
                key: `${pageIndex}:${el.id}:ui:item:${idx}`,
                pageIndex,
                elementId: el.id,
                kind: "ui",
                label: `${el.name || "Widget"} item`,
                text: item,
                apply: (target, next) => {
                  (target as Extract<AnyElement, { type: "ui" }>).items[idx] = next;
                },
              });
            }
          });
          el.files?.forEach((file, idx) => {
            if (hasLetters(file)) {
              entries.push({
                key: `${pageIndex}:${el.id}:ui:file:${idx}`,
                pageIndex,
                elementId: el.id,
                kind: "ui",
                label: `${el.name || "Widget"} label`,
                text: file,
                apply: (target, next) => {
                  const files = (target as Extract<AnyElement, { type: "ui" }>).files;
                  if (files) files[idx] = next;
                },
              });
            }
          });
          break;
        case "table":
          el.rows.forEach((row, rIdx) => {
            row.forEach((cell, cIdx) => {
              if (hasLetters(cell)) {
                entries.push({
                  key: `${pageIndex}:${el.id}:table:${rIdx}:${cIdx}`,
                  pageIndex,
                  elementId: el.id,
                  kind: "table",
                  label: `${el.name || "Table"} cell`,
                  text: cell,
                  apply: (target, next) => {
                    (target as Extract<AnyElement, { type: "table" }>).rows[rIdx][cIdx] = next;
                  },
                });
              }
            });
          });
          break;
        case "quiz":
          if (hasLetters(el.question)) {
            entries.push({
              key: `${pageIndex}:${el.id}:quiz:q`,
              pageIndex,
              elementId: el.id,
              kind: "quiz",
              label: `${el.name || "Quiz"} question`,
              text: el.question,
              apply: (target, next) => {
                (target as Extract<AnyElement, { type: "quiz" }>).question = next;
              },
            });
          }
          el.options.forEach((opt, idx) => {
            if (hasLetters(opt.text)) {
              entries.push({
                key: `${pageIndex}:${el.id}:quiz:opt:${idx}`,
                pageIndex,
                elementId: el.id,
                kind: "quiz",
                label: `${el.name || "Quiz"} option`,
                text: opt.text,
                apply: (target, next) => {
                  (target as Extract<AnyElement, { type: "quiz" }>).options[idx].text = next;
                },
              });
            }
          });
          break;
        case "chart":
          if (el.title && hasLetters(el.title)) {
            entries.push({
              key: `${pageIndex}:${el.id}:chart:title`,
              pageIndex,
              elementId: el.id,
              kind: "chart",
              label: `${el.name || "Chart"} title`,
              text: el.title,
              apply: (target, next) => {
                (target as Extract<AnyElement, { type: "chart" }>).title = next;
              },
            });
          }
          el.data.forEach((point, idx) => {
            if (hasLetters(point.label)) {
              entries.push({
                key: `${pageIndex}:${el.id}:chart:label:${idx}`,
                pageIndex,
                elementId: el.id,
                kind: "chart",
                label: `${el.name || "Chart"} label`,
                text: point.label,
                apply: (target, next) => {
                  (target as Extract<AnyElement, { type: "chart" }>).data[idx].label = next;
                },
              });
            }
          });
          break;
        default:
          break;
      }
    }

    if (
      options.includeNotes &&
      options.scope !== "selection" &&
      page.notes &&
      hasLetters(page.notes)
    ) {
      entries.push({
        key: `${pageIndex}:notes`,
        pageIndex,
        elementId: null,
        kind: "notes",
        label: "Speaker notes",
        text: page.notes,
        apply: (target, next) => {
          (target as Page).notes = next;
        },
      });
    }
  }

  return entries;
}

const BATCH_SIZE = 100;

export async function requestTranslations(params: {
  texts: string[];
  targetLang: string;
  sourceLang?: string;
}): Promise<{ translations: string[]; detectedSourceLang?: string }> {
  const { texts, targetLang, sourceLang = "auto" } = params;
  if (texts.length === 0) return { translations: [] };

  const out: string[] = [];
  let detectedSourceLang: string | undefined;

  for (let i = 0; i < texts.length; i += BATCH_SIZE) {
    const chunk = texts.slice(i, i + BATCH_SIZE);
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        texts: chunk,
        targetLang,
        sourceLang,
      }),
    });

    const payload = (await response.json().catch(() => null)) as {
      translations?: string[];
      detectedSourceLang?: string;
      error?: string;
    } | null;

    if (!response.ok) {
      throw new Error(payload?.error || `Translation failed (${response.status})`);
    }
    if (!payload || !Array.isArray(payload.translations)) {
      throw new Error("Unexpected response from translation service.");
    }
    if (!detectedSourceLang && payload.detectedSourceLang) {
      detectedSourceLang = payload.detectedSourceLang;
    }
    out.push(...payload.translations);
  }

  return { translations: out, detectedSourceLang };
}

const uid = () => Math.random().toString(36).slice(2, 10);

export function buildTranslatedPages(params: {
  pages: Page[];
  entries: TranslatableEntry[];
  translatedTexts: string[];
  scope: TranslateScope;
  delivery: TranslateDelivery;
  currentIndex: number;
}): { pages: Page[]; nextCurrentIndex: number } {
  const { pages, entries, translatedTexts, scope, delivery, currentIndex } = params;

  const entriesByPage = new Map<number, Array<{ entry: TranslatableEntry; nextText: string }>>();
  entries.forEach((entry, idx) => {
    const nextText = translatedTexts[idx] ?? entry.text;
    const list = entriesByPage.get(entry.pageIndex) ?? [];
    list.push({ entry, nextText });
    entriesByPage.set(entry.pageIndex, list);
  });

  const applyToPageClone = (
    sourcePage: Page,
    pageEntries: Array<{ entry: TranslatableEntry; nextText: string }>,
    regenerateIds: boolean,
  ): Page => {
    const clonedPage: Page = {
      ...structuredClone(sourcePage),
      id: regenerateIds ? uid() : sourcePage.id,
      elements: sourcePage.elements.map((el) => ({
        ...structuredClone(el),
        id: regenerateIds ? uid() : el.id,
      })),
    };

    const elementIndexByOrigId = new Map<string, number>();
    sourcePage.elements.forEach((el, idx) => elementIndexByOrigId.set(el.id, idx));

    for (const { entry, nextText } of pageEntries) {
      if (entry.elementId === null) {
        entry.apply(clonedPage, nextText);
      } else {
        const elIdx = elementIndexByOrigId.get(entry.elementId);
        if (elIdx !== undefined && clonedPage.elements[elIdx]) {
          entry.apply(clonedPage.elements[elIdx], nextText);
        }
      }
    }

    return clonedPage;
  };

  if (delivery === "duplicate" && scope !== "selection") {
    if (scope === "slide") {
      const targetIdx = Math.max(0, Math.min(pages.length - 1, currentIndex));
      const sourcePage = pages[targetIdx];
      const pageEntries = entriesByPage.get(targetIdx) ?? [];
      const translatedSlide = applyToPageClone(sourcePage, pageEntries, true);
      const nextPages = [
        ...pages.slice(0, targetIdx + 1),
        translatedSlide,
        ...pages.slice(targetIdx + 1),
      ];
      return { pages: nextPages, nextCurrentIndex: targetIdx + 1 };
    }

    // Duplicate entire deck translated after the original slides
    const translatedDeck = pages.map((page, idx) =>
      applyToPageClone(page, entriesByPage.get(idx) ?? [], true),
    );
    return {
      pages: [...pages, ...translatedDeck],
      nextCurrentIndex: pages.length,
    };
  }

  // Replace in place
  const nextPages = pages.map((page, idx) => {
    const pageEntries = entriesByPage.get(idx);
    if (!pageEntries || pageEntries.length === 0) return page;
    return applyToPageClone(page, pageEntries, false);
  });

  return { pages: nextPages, nextCurrentIndex: currentIndex };
}
