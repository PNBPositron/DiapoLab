import { useEffect, useState } from "react";
import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  ArrowRight,
  Cloud,
  Palette,
  MonitorSmartphone,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuthStore } from "@/hooks/use-auth";
import { buildPageHead } from "@/lib/seo";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { TextInput } from "@astryxdesign/core/TextInput";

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
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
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
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-background-body)] p-4 text-[var(--color-text-primary)] sm:p-6">
      <div className="mb-4 flex w-full max-w-4xl items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--color-border)] bg-[var(--color-background-surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-text-primary)] transition hover:border-[var(--color-border-emphasized)] hover:text-[var(--color-text-blue)]"
        >
          <ArrowLeft className="size-3.5" /> Back to editor
        </Link>
        <Link
          to="/wiki"
          className="text-xs font-medium text-[var(--color-text-secondary)] transition hover:text-[var(--color-text-primary)] hover:underline hover:underline-offset-4"
        >
          Documentation
        </Link>
      </div>

      <Card maxWidth={896} padding={0} className="grid w-full overflow-hidden lg:grid-cols-2">
        {/* Left panel — brand & highlights */}
        <div className="hidden flex-col justify-between border-r border-[var(--color-border)] bg-[var(--color-background-surface)] p-10 text-[var(--color-text-primary)] lg:flex">
          <Link to="/" className="flex items-center gap-2.5">
            <img src="/favicon.ico" alt="DiapoLab" className="size-9 rounded-xl object-contain" />
            <span className="font-display text-base font-semibold tracking-tight text-[var(--color-text-primary)]">
              DiapoLab
            </span>
          </Link>

          <div className="space-y-8">
            <div>
              <p className="text-xs font-semibold text-[var(--color-text-blue)]">
                Presentation studio
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--color-text-primary)]">
                Design slides that{" "}
                <span className="text-[var(--color-text-blue)]">feel alive.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                Build decks with shapes, morph transitions, live polls, and clean exports.
              </p>
            </div>

            <ul className="space-y-3.5">
              {[
                { icon: Cloud, text: "Save your designs and pick up on any device" },
                { icon: Palette, text: "40+ shape effects, liquid glass, themes" },
                {
                  icon: MonitorSmartphone,
                  text: "Present fullscreen with laser & annotation tools",
                },
              ].map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-3 text-xs font-medium text-[var(--color-text-primary)]"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-background-body)] text-[var(--color-text-blue)]">
                    <Icon className="size-4" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs text-[var(--color-text-secondary)]">
            DiapoLab · Design &amp; presentation editor
          </p>
        </div>

        {/* Right panel — form */}
        <div className="flex flex-col justify-center bg-[var(--color-background-surface)] p-6 sm:p-10">
          <Link to="/" className="mb-6 flex items-center gap-2.5 lg:hidden">
            <img src="/favicon.ico" alt="DiapoLab" className="size-8 rounded-lg object-contain" />
            <span className="font-display text-base font-semibold tracking-tight text-[var(--color-text-primary)]">
              DiapoLab
            </span>
          </Link>

          <h1 className="font-display text-2xl font-semibold tracking-tight text-[var(--color-text-primary)]">
            {mode === "signin" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
            {mode === "signin"
              ? "Sign in to sync your designs across devices."
              : "Sign up to save and share your presentations."}
          </p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            {mode === "signup" && (
              <TextInput
                label="Display name"
                value={name}
                onChange={setName}
                placeholder="Ada Lovelace"
              />
            )}
            <TextInput
              type="email"
              label="Email"
              isRequired
              value={email}
              onChange={setEmail}
              placeholder="you@example.com"
              autoComplete="email"
            />
            <div className="relative">
              <TextInput
                type={showPassword ? "text" : "password"}
                label="Password"
                isRequired
                value={password}
                onChange={setPassword}
                placeholder="••••••••"
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                controlClassName="pr-10"
              />
              <Button
                type="button"
                label={showPassword ? "Hide password" : "Show password"}
                variant="ghost"
                size="sm"
                isIconOnly
                icon={showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-0 bottom-0"
              />
            </div>

            {error && (
              <div className="rounded-lg border border-[var(--color-border-red)] bg-[var(--color-background-red)] px-3.5 py-2.5 text-xs font-medium text-[var(--color-text-red)]">
                {error}
              </div>
            )}

            <Button
              type="submit"
              label={mode === "signin" ? "Sign in" : "Create account"}
              variant="primary"
              width="100%"
              isDisabled={loading}
              isLoading={loading}
              endContent={!loading && <ArrowRight className="size-4" />}
            >
              {mode === "signin" ? "Sign in" : "Create account"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Button
              type="button"
              label={mode === "signin" ? "Create an account" : "Sign in"}
              variant="ghost"
              onClick={() => {
                setMode(mode === "signin" ? "signup" : "signin");
                setError(null);
              }}
            >
              {mode === "signin" ? (
                <>
                  No account yet?{" "}
                  <span className="font-semibold text-[var(--color-text-blue)] hover:underline">
                    Sign up
                  </span>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <span className="font-semibold text-[var(--color-text-blue)] hover:underline">
                    Sign in
                  </span>
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
