import { createFileRoute } from "@tanstack/react-router";

const MAX_TEXTS = 150;
const MAX_TEXT_LENGTH = 8000;
const CONCURRENCY = 6;
const LANG_RE = /^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})?$/;

function shouldSkipTranslation(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  if (!/\p{L}/u.test(trimmed)) return true;
  if (/^(?:https?:\/\/|mailto:|tel:|www\.)\S+$/i.test(trimmed)) return true;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return true;
  return false;
}

async function translateSingle(
  text: string,
  targetLang: string,
  sourceLang: string,
): Promise<{ translated: string; detected?: string }> {
  if (shouldSkipTranslation(text)) {
    return { translated: text };
  }

  const leadingMatch = text.match(/^\s*/);
  const trailingMatch = text.match(/\s*$/);
  const leading = leadingMatch ? leadingMatch[0] : "";
  const trailing = trailingMatch ? trailingMatch[0] : "";
  const core = text.slice(leading.length, text.length - trailing.length);
  if (!core) return { translated: text };

  const url = new URL("https://translate.googleapis.com/translate_a/single");
  url.searchParams.set("client", "gtx");
  url.searchParams.set("sl", sourceLang || "auto");
  url.searchParams.set("tl", targetLang);
  url.searchParams.set("dt", "t");
  url.searchParams.set("q", core);

  let lastError: Error | null = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(url.toString(), {
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; DiapoLab/1.0)",
        },
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) {
        throw new Error(`Translation service returned ${response.status}`);
      }
      const data = (await response.json()) as [
        Array<[string | null, string | null] | null> | null,
        unknown,
        string?,
      ];
      const segments = Array.isArray(data?.[0]) ? data[0] : [];
      const joined = segments
        .map((seg) => (Array.isArray(seg) && typeof seg[0] === "string" ? seg[0] : ""))
        .join("");
      const detected = typeof data?.[2] === "string" ? data[2] : undefined;
      return {
        translated: joined ? `${leading}${joined}${trailing}` : text,
        detected,
      };
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
    }
  }
  throw lastError ?? new Error("Translation failed");
}

async function mapWithConcurrency<T, R>(
  items: T[],
  limit: number,
  worker: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let cursor = 0;

  const run = async () => {
    while (cursor < items.length) {
      const index = cursor++;
      results[index] = await worker(items[index], index);
    }
  };

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => run()));
  return results;
}

export const Route = createFileRoute("/api/translate")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json().catch(() => null)) as {
          texts?: unknown;
          targetLang?: unknown;
          sourceLang?: unknown;
        } | null;

        if (!body || !Array.isArray(body.texts)) {
          return Response.json(
            { error: "A list of texts to translate is required." },
            { status: 400 },
          );
        }
        if (typeof body.targetLang !== "string" || !LANG_RE.test(body.targetLang.trim())) {
          return Response.json(
            { error: "A valid target language code is required." },
            { status: 400 },
          );
        }

        const targetLang = body.targetLang.trim();
        const rawSource = typeof body.sourceLang === "string" ? body.sourceLang.trim() : "auto";
        const sourceLang = rawSource === "auto" || LANG_RE.test(rawSource) ? rawSource : "auto";

        const rawTexts = body.texts
          .slice(0, MAX_TEXTS)
          .map((item) => (typeof item === "string" ? item.slice(0, MAX_TEXT_LENGTH) : ""));

        const uniqueMap = new Map<string, number>();
        const uniqueTexts: string[] = [];
        for (const text of rawTexts) {
          if (!uniqueMap.has(text)) {
            uniqueMap.set(text, uniqueTexts.length);
            uniqueTexts.push(text);
          }
        }

        try {
          const translatedUnique = await mapWithConcurrency(uniqueTexts, CONCURRENCY, (text) =>
            translateSingle(text, targetLang, sourceLang),
          );

          const detectedCounts = new Map<string, number>();
          for (const item of translatedUnique) {
            if (item.detected) {
              detectedCounts.set(item.detected, (detectedCounts.get(item.detected) ?? 0) + 1);
            }
          }
          let detectedSourceLang: string | undefined;
          let topCount = 0;
          for (const [lang, count] of detectedCounts.entries()) {
            if (count > topCount) {
              topCount = count;
              detectedSourceLang = lang;
            }
          }

          const translations = rawTexts.map((text) => {
            const idx = uniqueMap.get(text) ?? 0;
            return translatedUnique[idx]?.translated ?? text;
          });

          return Response.json({ translations, detectedSourceLang });
        } catch (err) {
          const message =
            err instanceof Error && err.message
              ? err.message
              : "Could not translate slide text right now.";
          return Response.json({ error: message }, { status: 502 });
        }
      },
    },
  },
});
