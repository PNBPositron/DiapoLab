import { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  Send,
  Loader2,
  CheckCircle2,
  RotateCcw,
  Trash2,
  AlertCircle,
  Plus,
  Layers,
  Wand2,
  FilePlus2,
  ArrowUpRight,
} from "lucide-react";
import { useEditor } from "@/store/editor";
import { PanelHeader, SegmentedControl } from "../ui/selectors";
import { applyAgentPlan, runSlideAgent } from "@/lib/slide-agent";
import {
  AGENT_STYLE_OPTIONS,
  type AgentHistoryTurn,
  type AgentMode,
  type AgentOperation,
  type AgentStyle,
} from "@/lib/slide-agent-types";

type ChatEntry =
  | {
      id: string;
      role: "user";
      content: string;
    }
  | {
      id: string;
      role: "assistant";
      content: string;
      steps: string[];
      operation: AgentOperation;
      appliedSlides: Array<{ index: number; title: string }>;
      followUpSuggestions: string[];
    };

const STARTER_PROMPTS: Array<{ label: string; prompt: string; mode?: AgentMode }> = [
  {
    label: "Startup pitch deck",
    prompt:
      "Create a 5-slide Series A pitch deck for an AI-powered climate analytics platform with problem, solution, market chart, business model, and ask.",
    mode: "replace_deck",
  },
  {
    label: "KPI & chart slide",
    prompt:
      "Add a slide showing Q1–Q4 ARR growth ($1.2M to $4.8M) with a bar chart and 3 concise executive highlight cards.",
    mode: "insert_after_current",
  },
  {
    label: "Pricing comparison table",
    prompt:
      "Add a comparison slide with a clean feature table comparing Starter, Pro, and Enterprise tiers.",
    mode: "insert_after_current",
  },
  {
    label: "Redesign active slide",
    prompt:
      "Redesign the current slide with bold headline typography, 3 structured feature cards with icons, and crisp speaker notes.",
    mode: "replace_current",
  },
];

const SLIDE_COUNT_OPTIONS: Array<{ value: string; label: string }> = [
  { value: "auto", label: "Auto" },
  { value: "1", label: "1" },
  { value: "3", label: "3" },
  { value: "5", label: "5" },
  { value: "7", label: "7" },
];

export function AgentPanel() {
  const currentIndex = useEditor((s) => s.currentIndex);
  const totalSlides = useEditor((s) => s.pages.length);
  const canUndo = useEditor((s) => s.history.length > 0);
  const setCurrentPage = useEditor((s) => s.setCurrentPage);
  const undo = useEditor((s) => s.undo);

  const [prompt, setPrompt] = useState("");
  const [mode, setMode] = useState<AgentMode>("auto");
  const [style, setStyle] = useState<AgentStyle>("auto");
  const [slideCountChoice, setSlideCountChoice] = useState<string>("auto");
  const [messages, setMessages] = useState<ChatEntry[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, busy, error]);

  const sendPrompt = async (rawPrompt: string, overrideMode?: AgentMode) => {
    const clean = rawPrompt.trim();
    if (!clean || busy) return;

    const activeMode = overrideMode ?? mode;
    const slideCount = slideCountChoice === "auto" ? null : Number(slideCountChoice);

    const history: AgentHistoryTurn[] = messages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const userMsg: ChatEntry = {
      id: `u_${Date.now()}`,
      role: "user",
      content: clean,
    };

    setMessages((prev) => [...prev, userMsg]);
    setPrompt("");
    setError(null);
    setBusy(true);

    try {
      const plan = await runSlideAgent({
        prompt: clean,
        mode: activeMode,
        style,
        slideCount,
        history,
      });

      const applied = await applyAgentPlan(plan);
      const appliedSlides = applied.appliedIndices.map((idx, i) => ({
        index: idx,
        title: applied.titles[i] ?? `Slide ${idx + 1}`,
      }));

      const assistantMsg: ChatEntry = {
        id: `a_${Date.now()}`,
        role: "assistant",
        content: plan.message,
        steps: plan.steps,
        operation: plan.operation,
        appliedSlides,
        followUpSuggestions: plan.followUpSuggestions,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "The AI Slide Agent could not complete the request.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <PanelHeader
        kicker="Gemini Agent"
        title="AI Slide Agent"
        description="Plan, generate, and refine slides on your canvas."
        icon={Sparkles}
      >
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setMessages([]);
              setError(null);
            }}
            disabled={busy}
            title="Clear conversation"
            aria-label="Clear conversation"
            className="flex h-6 w-6 items-center justify-center rounded-md border border-slate-200 text-slate-400 transition-colors hover:bg-slate-50 hover:text-slate-700 disabled:opacity-40"
          >
            <Trash2 className="size-3.5" />
          </button>
        )}
      </PanelHeader>

      {/* Agent controls */}
      <div className="mt-2.5 space-y-2 border-b border-slate-100 pb-2.5">
        <SegmentedControl<AgentMode>
          label="Agent action mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: "auto", label: "Auto", icon: Wand2, title: "Agent decides best action" },
            {
              value: "insert_after_current",
              label: "Add",
              icon: Plus,
              title: "Insert slides after current slide",
            },
            {
              value: "replace_current",
              label: "Slide",
              icon: Layers,
              title: "Rebuild current slide",
            },
            {
              value: "replace_deck",
              label: "Deck",
              icon: FilePlus2,
              title: "Create full new deck",
            },
          ]}
        />

        <div className="grid grid-cols-2 gap-1.5">
          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-medium text-slate-500">Slides</span>
            <select
              aria-label="Slide count"
              value={slideCountChoice}
              onChange={(e) => setSlideCountChoice(e.target.value)}
              className="h-7 rounded-md border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-700 outline-none focus:border-blue-500"
            >
              {SLIDE_COUNT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.value === "auto"
                    ? "Auto count"
                    : `${opt.label} slide${opt.label === "1" ? "" : "s"}`}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-[10px] font-medium text-slate-500">Visual style</span>
            <select
              aria-label="Visual style"
              value={style}
              onChange={(e) => setStyle(e.target.value as AgentStyle)}
              className="h-7 rounded-md border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-700 outline-none focus:border-blue-500"
            >
              {AGENT_STYLE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-400">
          <span>
            Active: Slide {currentIndex + 1} of {totalSlides}
          </span>
          {canUndo && (
            <button
              type="button"
              onClick={undo}
              className="inline-flex items-center gap-1 font-medium text-slate-500 transition-colors hover:text-blue-600"
            >
              <RotateCcw className="size-2.5" />
              Undo last
            </button>
          )}
        </div>
      </div>

      {/* Conversation & Plan feed */}
      <div ref={scrollRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto py-3 pr-0.5">
        {messages.length === 0 && !busy && (
          <div className="space-y-2.5">
            <div className="rounded-lg border border-blue-100 bg-blue-50/55 p-2.5 text-[11px] leading-relaxed text-slate-600">
              Describe a deck, a single slide, charts, tables, or edits. The agent builds native,
              editable elements directly on your slides.
            </div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Quick starts
            </p>
            <div className="space-y-1.5">
              {STARTER_PROMPTS.map((starter) => (
                <button
                  key={starter.label}
                  type="button"
                  onClick={() => {
                    if (starter.mode) setMode(starter.mode);
                    void sendPrompt(starter.prompt, starter.mode);
                  }}
                  className="group flex w-full items-start justify-between gap-2 rounded-lg border border-slate-200 bg-white p-2.5 text-left transition-colors hover:border-blue-300 hover:bg-blue-50/40"
                >
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-slate-800 group-hover:text-blue-700">
                      {starter.label}
                    </div>
                    <div className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-slate-500">
                      {starter.prompt}
                    </div>
                  </div>
                  <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-slate-300 transition-colors group-hover:text-blue-600" />
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) =>
          msg.role === "user" ? (
            <div key={msg.id} className="flex justify-end">
              <div className="max-w-[90%] rounded-xl rounded-br-sm bg-blue-600 px-3 py-2 text-[11.5px] leading-relaxed text-white shadow-xs">
                {msg.content}
              </div>
            </div>
          ) : (
            <div
              key={msg.id}
              className="space-y-2 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 text-[11.5px] text-slate-700"
            >
              <p className="leading-relaxed text-slate-800">{msg.content}</p>

              {msg.steps.length > 0 && (
                <ul className="space-y-1 border-t border-slate-200/70 pt-2">
                  {msg.steps.map((step, i) => (
                    <li
                      key={`${msg.id}-step-${i}`}
                      className="flex items-start gap-1.5 text-[10.5px] leading-snug text-slate-600"
                    >
                      <CheckCircle2 className="mt-0.5 size-3 shrink-0 text-emerald-600" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              )}

              {msg.appliedSlides.length > 0 && (
                <div className="space-y-1 border-t border-slate-200/70 pt-2">
                  <div className="flex items-center justify-between text-[10px] font-semibold text-slate-500">
                    <span>
                      {msg.operation === "replace_deck"
                        ? "Deck created"
                        : msg.operation === "replace_current"
                          ? "Updated slide"
                          : "Inserted slides"}
                    </span>
                    {canUndo && (
                      <button
                        type="button"
                        onClick={undo}
                        className="inline-flex items-center gap-1 font-medium text-blue-600 hover:underline"
                      >
                        <RotateCcw className="size-2.5" />
                        Undo
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {msg.appliedSlides.map((s) => (
                      <button
                        key={`${msg.id}-slide-${s.index}`}
                        type="button"
                        onClick={() => setCurrentPage(s.index)}
                        className={`inline-flex max-w-full items-center gap-1 rounded-md border px-2 py-1 text-[10px] font-medium transition-colors ${
                          currentIndex === s.index
                            ? "border-blue-400 bg-blue-50 text-blue-700"
                            : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-600"
                        }`}
                      >
                        <span className="font-mono text-[9.5px] text-slate-400">{s.index + 1}</span>
                        <span className="truncate">{s.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {msg.followUpSuggestions.length > 0 && (
                <div className="flex flex-wrap gap-1 border-t border-slate-200/70 pt-2">
                  {msg.followUpSuggestions.map((sug, i) => (
                    <button
                      key={`${msg.id}-sug-${i}`}
                      type="button"
                      disabled={busy}
                      onClick={() => void sendPrompt(sug)}
                      className="rounded-md border border-slate-200 bg-white px-2 py-1 text-left text-[10px] font-medium text-slate-600 transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700 disabled:opacity-50"
                    >
                      {sug}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ),
        )}

        {busy && (
          <div className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50/60 px-3 py-2.5 text-[11px] font-medium text-blue-700">
            <Loader2 className="size-3.5 shrink-0 animate-spin" />
            <span>Planning layout and generating slides…</span>
          </div>
        )}

        {error && (
          <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-[11px] leading-snug text-rose-700">
            <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Prompt composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendPrompt(prompt);
        }}
        className="border-t border-slate-200 pt-2.5"
      >
        <div className="rounded-lg border border-slate-200 bg-white p-2 focus-within:border-blue-500">
          <textarea
            rows={3}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void sendPrompt(prompt);
              }
            }}
            placeholder="Describe slides to create or edit… (Enter to send)"
            disabled={busy}
            className="w-full resize-none bg-transparent text-xs leading-relaxed text-slate-800 placeholder:text-slate-400 focus:outline-none disabled:opacity-60"
          />
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <span className="text-[10px] text-slate-400">Shift+Enter for new line</span>
            <button
              type="submit"
              disabled={busy || !prompt.trim()}
              className="inline-flex h-7 items-center gap-1.5 rounded-md bg-blue-600 px-2.5 text-[11px] font-semibold text-white transition-colors hover:bg-blue-700 disabled:pointer-events-none disabled:opacity-45"
            >
              {busy ? <Loader2 className="size-3 animate-spin" /> : <Send className="size-3" />}
              <span>{busy ? "Building" : "Create"}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
