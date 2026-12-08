import { useEffect, useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { Loader2, Eye, EyeOff, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteChrome";
import { supabase } from "@/integrations/supabase/client";
import { useAuthStore } from "@/hooks/use-auth";
import { buildPageHead } from "@/lib/seo";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  validateSearch: (s: Record<string, unknown>) => ({
    next:
      typeof s.next === "string" && s.next.startsWith("/") && !s.next.startsWith("//")
        ? s.next
        : undefined,
  }),
  head: () =>
    buildPageHead({
      title: "Sign In – DiapoLab Presentation Editor",
      description:
        "Sign in or create a DiapoLab account to save slide decks to the cloud, publish templates, and sync projects across devices.",
      path: "/auth",
      twitterCard: "summary",
    }),
});

function AuthPage() {
  const navigate = useNavigate();
  const { next } = Route.useSearch();
  const user = useAuthStore((s) => s.user);
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    if (next) window.location.replace(next);
    else navigate({ to: "/" });
  }, [user, navigate, next]);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result =
        mode === "signup"
          ? await supabase.auth.signUp({
              email,
              password,
              options: {
                emailRedirectTo: next ? window.location.origin + next : window.location.origin,
                data: { display_name: name || email.split("@")[0] },
              },
            })
          : await supabase.auth.signInWithPassword({ email, password });
      if (result.error) throw result.error;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-slate-900">
      <SiteHeader />

      <main className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl items-center justify-center px-6 py-10">
        <div className="grid w-full max-w-4xl overflow-hidden rounded-xl border border-slate-200 bg-white lg:grid-cols-2">
          {/* Left panel */}
          <div className="hidden flex-col justify-between border-r border-slate-200 bg-slate-50/70 p-10 text-slate-900 lg:flex">
            <div>
              <p className="text-xs font-medium text-blue-600">Presentation studio</p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-slate-950 [text-wrap:balance]">
                One workspace for slides, motion, and live decks.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Save projects to your account, share view-only presentation links, and publish
                reusable templates.
              </p>
            </div>

            <dl className="divide-y divide-slate-200 border-y border-slate-200 text-xs">
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-semibold text-slate-900">Cloud projects</dt>
                <dd className="text-slate-600">Sync saved decks across devices</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-semibold text-slate-900">Export formats</dt>
                <dd className="text-slate-600">PPTX, PDF, standalone HTML, MP4</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 py-3">
                <dt className="font-semibold text-slate-900">Presenter view</dt>
                <dd className="text-slate-600">Notes, timer, laser, and ink annotations</dd>
              </div>
            </dl>

            <p className="text-xs text-slate-500">
              Free browser workspace ·{" "}
              <Link to="/privacypolicy" className="underline hover:text-slate-800">
                Privacy Policy
              </Link>
            </p>
          </div>

          {/* Right panel — form */}
          <div className="flex flex-col justify-center bg-white p-6 sm:p-10">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-950">
              {mode === "signin" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="mt-1.5 text-sm text-slate-500">
              {mode === "signin"
                ? "Sign in to access your saved presentations."
                : "Sign up to store decks and publish templates."}
            </p>

            <form onSubmit={submit} className="mt-7 space-y-4">
              {mode === "signup" && (
                <Field label="Display name">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ada Lovelace"
                    className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
                  />
                </Field>
              )}
              <Field label="Email">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
                />
              </Field>
              <Field label="Password">
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-md border border-slate-200 bg-white px-3.5 py-2.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 transition hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </Field>

              {error && (
                <div className="rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-600">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:pointer-events-none disabled:opacity-60"
              >
                {loading && <Loader2 className="size-4 animate-spin" />}
                {mode === "signin" ? "Sign in" : "Create account"}
                {!loading && (
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => {
                  setMode(mode === "signin" ? "signup" : "signin");
                  setError(null);
                }}
                className="text-xs text-slate-500 transition hover:text-slate-900"
              >
                {mode === "signin" ? (
                  <>
                    No account yet?{" "}
                    <span className="font-semibold text-blue-600 hover:underline">Sign up</span>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <span className="font-semibold text-blue-600 hover:underline">Sign in</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-slate-700">{label}</span>
      {children}
    </label>
  );
}
