import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowRightLeft,
  Check,
  Copy,
  Eye,
  Languages,
  Loader2,
  Replace,
  X,
} from "lucide-react";
import { useEditor } from "@/store/editor";
import { useSettings } from "@/store/settings";
import {
  TRANSLATE_LANGUAGES,
  buildTranslatedPages,
  extractTranslatableEntries,
  requestTranslations,
  type TranslateDelivery,
  type TranslateScope,
} from "@/lib/translate-slide";

const LAST_TARGET_LANG_KEY = "diapolab.translate.targetLang.v1";

function loadSavedTargetLang(): string {
  try {
    const saved = localStorage.getItem(LAST_TARGET_LANG_KEY);
    if (saved && TRANSLATE_LANGUAGES.some((l) => l.code === saved)) return saved;
  } catch {
    /* ignore storage errors */
  }
  return "es";
}

function saveTargetLang(code: string) {
  try {
    localStorage.setItem(LAST_TARGET_LANG_KEY, code);
  } catch {
    /* ignore storage errors */
  }
}

export function TranslateDialog() {
  const { pages, currentIndex, selectedIds, applyTranslatedPages } = useEditor();
  const editorDark = useSettings((s) => s.editorDark);

  const [open, setOpen] = useState(false);
  const [scope, setScope] = useState<TranslateScope>("slide");
  const [sourceLang, setSourceLang] = useState<string>("auto");
  const [targetLang, setTargetLang] = useState<string>(() =>
    typeof window !== "undefined" ? loadSavedTargetLang() : "es",
  );
  const [delivery, setDelivery] = useState<TranslateDelivery>("replace");
  const [includeNotes, setIncludeNotes] = useState(true);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [detectedLang, setDetectedLang] = useState<string | null>(null);
  const [previewTexts, setPreviewTexts] = useState<string[] | null>(null);
  const [appliedCount, setAppliedCount] = useState<number | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ scope?: TranslateScope }> | undefined)?.detail;
      const state = useEditor.getState();
      const nextScope: TranslateScope =
        detail?.scope ?? (state.selectedIds.length > 0 ? "selection" : "slide");
      setScope(nextScope);
      setPreviewTexts(null);
      setError(null);
      setAppliedCount(null);
      setDetectedLang(null);
      setOpen(true);
    };
    window.addEventListener("diapolab:open-translate", onOpen);
    return () => window.removeEventListener("diapolab:open-translate", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const effectiveDelivery: TranslateDelivery = scope === "selection" ? "replace" : delivery;

  const entries = useMemo(
    () =>
      open
        ? extractTranslatableEntries(pages, {
            scope,
            currentIndex,
            selectedIds,
            includeNotes,
          })
        : [],
    [open, pages, scope, currentIndex, selectedIds, includeNotes],
  );

  const hasNotesInScope = useMemo(() => {
    if (!open || scope === "selection") return false;
    if (scope === "deck") return pages.some((p) => Boolean(p.notes?.trim()));
    return Boolean(pages[currentIndex]?.notes?.trim());
  }, [open, scope, pages, currentIndex]);

  const resetPreview = () => {
    setPreviewTexts(null);
    setError(null);
    setAppliedCount(null);
    setDetectedLang(null);
  };

  const handleSwapLanguages = () => {
    if (sourceLang === "auto") return;
    const prevSource = sourceLang;
    setSourceLang(targetLang);
    setTargetLang(prevSource);
    saveTargetLang(prevSource);
    resetPreview();
  };

  const handlePreview = async () => {
    if (entries.length === 0 || loading) return;
    setLoading(true);
    setError(null);
    setAppliedCount(null);
    try {
      const { translations, detectedSourceLang } = await requestTranslations({
        texts: entries.map((e) => e.text),
        targetLang,
        sourceLang,
      });
      setPreviewTexts(translations);
      setDetectedLang(detectedSourceLang ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not translate slide.");
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (entries.length === 0 || loading) return;
    setError(null);
    try {
      let translations = previewTexts;
      if (!translations || translations.length !== entries.length) {
        setLoading(true);
        const res = await requestTranslations({
          texts: entries.map((e) => e.text),
          targetLang,
          sourceLang,
        });
        translations = res.translations;
        if (res.detectedSourceLang) setDetectedLang(res.detectedSourceLang);
      }

      const { pages: nextPages, nextCurrentIndex } = buildTranslatedPages({
        pages,
        entries,
        translatedTexts: translations,
        scope,
        delivery: effectiveDelivery,
        currentIndex,
      });

      applyTranslatedPages(nextPages, nextCurrentIndex, scope === "selection");
      setAppliedCount(entries.length);
      setPreviewTexts(null);
      if (effectiveDelivery === "duplicate") {
        setOpen(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not translate slide.");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  const detectedName = detectedLang
    ? (TRANSLATE_LANGUAGES.find((l) => l.code.toLowerCase() === detectedLang.toLowerCase())?.name ??
      detectedLang.toUpperCase())
    : null;
  const targetLangObj = TRANSLATE_LANGUAGES.find((l) => l.code === targetLang);

  const scopeCountLabel =
    entries.length === 0
      ? "No translatable text found in this scope"
      : `${entries.length} text item${entries.length === 1 ? "" : "s"} ready`;

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center bg-slate-950/40 p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={`w-full max-w-xl rounded-xl border p-5 shadow-2xl animate-in fade-in zoom-in-95 ${
          editorDark
            ? "border-slate-700 bg-slate-900 text-slate-100"
            : "border-slate-200 bg-white text-slate-900"
        }`}
      >
        {/* Header */}
        <div className="flex items-center gap-3">
          <span
            className={`grid size-9 place-items-center rounded-lg border ${
              editorDark
                ? "border-blue-500/30 bg-blue-500/15 text-blue-400"
                : "border-blue-200 bg-blue-50 text-blue-600"
            }`}
          >
            <Languages className="size-4" />
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-sm font-semibold tracking-tight">Translate slide</h2>
            <p className={`text-xs ${editorDark ? "text-slate-400" : "text-slate-500"}`}>
              Translates text, buttons, tables, charts, widgets, and notes while preserving layout
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className={`flex size-8 items-center justify-center rounded-md border transition-colors ${
              editorDark
                ? "border-slate-700 bg-slate-800 text-slate-400 hover:text-slate-100"
                : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            }`}
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Scope tabs */}
        <div className="mt-4">
          <div
            className={`grid grid-cols-3 gap-1 rounded-lg border p-1 ${
              editorDark ? "border-slate-700 bg-slate-950/70" : "border-slate-200 bg-slate-100/80"
            }`}
          >
            {(
              [
                { id: "slide", label: `Slide #${currentIndex + 1}` },
                { id: "deck", label: `All slides (${pages.length})` },
                {
                  id: "selection",
                  label: selectedIds.length > 0 ? `Selected (${selectedIds.length})` : "Selection",
                  disabled: selectedIds.length === 0,
                },
              ] as Array<{ id: TranslateScope; label: string; disabled?: boolean }>
            ).map((tab) => {
              const active = scope === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  disabled={tab.disabled}
                  onClick={() => {
                    setScope(tab.id);
                    resetPreview();
                  }}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                    active
                      ? editorDark
                        ? "bg-slate-800 text-white shadow-xs"
                        : "bg-white text-slate-900 shadow-xs"
                      : editorDark
                        ? "text-slate-400 hover:text-slate-200"
                        : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Languages */}
        <div className="mt-3.5 grid grid-cols-[1fr_auto_1fr] items-end gap-2">
          <label className="block space-y-1">
            <span
              className={`block text-[11px] font-medium ${
                editorDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              From
            </span>
            <select
              value={sourceLang}
              onChange={(e) => {
                setSourceLang(e.target.value);
                resetPreview();
              }}
              className={`h-9 w-full rounded-md border px-2.5 text-xs font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 ${
                editorDark
                  ? "border-slate-700 bg-slate-950 text-slate-100"
                  : "border-slate-200 bg-slate-50 text-slate-900"
              }`}
            >
              <option value="auto">Auto-detect{detectedName ? ` (${detectedName})` : ""}</option>
              {TRANSLATE_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name} — {lang.nativeName}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={handleSwapLanguages}
            disabled={sourceLang === "auto"}
            title={
              sourceLang === "auto"
                ? "Select a source language to swap"
                : "Swap source and target languages"
            }
            aria-label="Swap languages"
            className={`flex size-9 items-center justify-center rounded-md border transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              editorDark
                ? "border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            <ArrowRightLeft className="size-3.5" />
          </button>

          <label className="block space-y-1">
            <span
              className={`block text-[11px] font-medium ${
                editorDark ? "text-slate-400" : "text-slate-600"
              }`}
            >
              To
            </span>
            <select
              value={targetLang}
              onChange={(e) => {
                const next = e.target.value;
                setTargetLang(next);
                saveTargetLang(next);
                resetPreview();
              }}
              className={`h-9 w-full rounded-md border px-2.5 text-xs font-medium outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 ${
                editorDark
                  ? "border-slate-700 bg-slate-950 text-slate-100"
                  : "border-slate-200 bg-slate-50 text-slate-900"
              }`}
            >
              {TRANSLATE_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name} — {lang.nativeName}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Delivery mode & speaker notes */}
        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
          {scope !== "selection" ? (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setDelivery("replace")}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                  effectiveDelivery === "replace"
                    ? editorDark
                      ? "border-blue-500/60 bg-blue-500/15 text-blue-300"
                      : "border-blue-300 bg-blue-50 text-blue-700"
                    : editorDark
                      ? "border-slate-700 bg-slate-800/60 text-slate-400 hover:text-slate-200"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Replace className="size-3" />
                Replace in place
              </button>
              <button
                type="button"
                onClick={() => setDelivery("duplicate")}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                  effectiveDelivery === "duplicate"
                    ? editorDark
                      ? "border-blue-500/60 bg-blue-500/15 text-blue-300"
                      : "border-blue-300 bg-blue-50 text-blue-700"
                    : editorDark
                      ? "border-slate-700 bg-slate-800/60 text-slate-400 hover:text-slate-200"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <Copy className="size-3" />
                {scope === "deck" ? "Duplicate translated deck" : "Duplicate translated slide"}
              </button>
            </div>
          ) : (
            <span className={`text-[11px] ${editorDark ? "text-slate-400" : "text-slate-500"}`}>
              Replaces text in the selected element{selectedIds.length > 1 ? "s" : ""}
            </span>
          )}

          {hasNotesInScope && (
            <label
              className={`flex cursor-pointer items-center gap-1.5 text-[11px] font-medium ${
                editorDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              <input
                type="checkbox"
                checked={includeNotes}
                onChange={(e) => {
                  setIncludeNotes(e.target.checked);
                  resetPreview();
                }}
                className="size-3.5 rounded border-slate-300 text-blue-600 accent-blue-600"
              />
              Include speaker notes
            </label>
          )}
        </div>

        {/* Status / error */}
        {error && (
          <div
            className={`mt-3 rounded-lg border px-3 py-2 text-xs ${
              editorDark
                ? "border-rose-500/40 bg-rose-950/50 text-rose-200"
                : "border-rose-200 bg-rose-50 text-rose-700"
            }`}
          >
            {error}
          </div>
        )}

        {appliedCount != null && (
          <div
            className={`mt-3 flex items-center justify-between rounded-lg border px-3 py-2 text-xs ${
              editorDark
                ? "border-emerald-500/40 bg-emerald-950/40 text-emerald-200"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            <span className="flex items-center gap-1.5 font-medium">
              <Check className="size-3.5" />
              Translated {appliedCount} item{appliedCount === 1 ? "" : "s"} to{" "}
              {targetLangObj?.name ?? targetLang}
            </span>
            <span className="text-[11px] opacity-80">Ctrl+Z to undo</span>
          </div>
        )}

        {/* Editable translation preview */}
        {previewTexts && previewTexts.length > 0 && (
          <div
            className={`mt-3 max-h-60 space-y-2 overflow-y-auto rounded-lg border p-2.5 ${
              editorDark ? "border-slate-700 bg-slate-950/60" : "border-slate-200 bg-slate-50/70"
            }`}
          >
            <div className="flex items-center justify-between px-1">
              <span
                className={`text-[11px] font-semibold ${
                  editorDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                Preview &amp; edit translations ({previewTexts.length})
              </span>
              {detectedName && (
                <span className="text-[11px] text-slate-400">Detected: {detectedName}</span>
              )}
            </div>
            {entries.map((entry, idx) => (
              <div
                key={entry.key}
                className={`space-y-1 rounded-md border p-2 ${
                  editorDark ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[10px]">
                  <span className="font-semibold text-slate-400">
                    {scope === "deck" ? `Slide ${entry.pageIndex + 1} · ` : ""}
                    {entry.label}
                  </span>
                  <span className="max-w-[62%] truncate text-slate-400" title={entry.text}>
                    {entry.text}
                  </span>
                </div>
                <textarea
                  rows={entry.text.includes("\n") || entry.text.length > 70 ? 2 : 1}
                  dir={targetLangObj?.rtl ? "rtl" : "ltr"}
                  value={previewTexts[idx] ?? ""}
                  onChange={(e) => {
                    const val = e.target.value;
                    setPreviewTexts((prev) =>
                      prev ? prev.map((item, i) => (i === idx ? val : item)) : prev,
                    );
                  }}
                  className={`w-full resize-y rounded border px-2 py-1 text-xs outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 ${
                    editorDark
                      ? "border-slate-700 bg-slate-950 text-slate-100"
                      : "border-slate-200 bg-slate-50 text-slate-900 focus:bg-white"
                  }`}
                />
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <span
            className={`text-xs tabular-nums ${editorDark ? "text-slate-400" : "text-slate-500"}`}
          >
            {scopeCountLabel}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePreview}
              disabled={entries.length === 0 || loading}
              className={`inline-flex h-8 items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors disabled:pointer-events-none disabled:opacity-45 ${
                editorDark
                  ? "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Eye className="size-3.5" />
              <span>Preview</span>
            </button>

            <button
              type="button"
              onClick={handleApply}
              disabled={entries.length === 0 || loading}
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-blue-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700 disabled:pointer-events-none disabled:opacity-45"
            >
              {loading ? (
                <>
                  <Loader2 className="size-3.5 animate-spin" />
                  <span>Translating…</span>
                </>
              ) : previewTexts ? (
                <>
                  <Check className="size-3.5" />
                  <span>Apply translation</span>
                </>
              ) : (
                <>
                  <span>
                    {effectiveDelivery === "duplicate"
                      ? "Duplicate & translate"
                      : scope === "deck"
                        ? "Translate deck"
                        : "Translate slide"}
                  </span>
                  <ArrowRight className="size-3.5" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
