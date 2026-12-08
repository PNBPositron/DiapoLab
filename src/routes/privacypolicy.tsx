import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { buildBreadcrumbJsonLd, buildPageHead, absoluteUrl } from "@/lib/seo";

export const Route = createFileRoute("/privacypolicy")({
  component: PrivacyPolicy,
  head: () =>
    buildPageHead({
      title: "Privacy Policy – DiapoLab Data & Account Handling",
      description:
        "Read how DiapoLab handles saved designs, local browser storage, account authentication, AI prompts, and published public templates.",
      path: "/privacypolicy",
      jsonLd: [
        {
          "@type": "WebPage",
          name: "Privacy Policy – DiapoLab",
          url: absoluteUrl("/privacypolicy"),
        },
        buildBreadcrumbJsonLd([
          { name: "DiapoLab", path: "/" },
          { name: "Privacy Policy", path: "/privacypolicy" },
        ]),
      ],
    }),
});

const SECTIONS = [
  {
    title: "What we store",
    body: "Designs you save, templates and themes you publish, and likes you give are stored in our hosted database and linked to your account ID. Unsaved work remains in your browser.",
  },
  {
    title: "Account data",
    body: "Authentication is handled by our backend provider. We store your email address and user ID solely to associate your designs, templates, and themes with your account. We never sell personal data.",
  },
  {
    title: "Device preferences",
    body: "Editor preferences — including theme, visible panels, motion tuning, AI model choice, and brand kits — are saved locally in your browser and never leave your device unless you publish them.",
  },
  {
    title: "AI features",
    body: "When you use the deck generator, chat edit, redesign, translate, or import tools, the relevant slide content and prompt are sent to the selected model provider to fulfill the request. Prompts are not used to train our models.",
  },
  {
    title: "Public content",
    body: "Anything you publish as a template or theme becomes publicly readable, including its name and thumbnail. You can rename or unpublish items at any time from Settings.",
  },
  {
    title: "Your choices",
    body: "You can delete individual designs, unpublish templates and themes, or turn off AI features entirely in Settings. To request full account deletion, contact us from the email address on your account.",
  },
];

function PrivacyPolicy() {
  return (
    <LegalShell title="Privacy Policy" subtitle="Last updated · October 2026" kicker="Legal">
      <div className="divide-y divide-slate-200 border-b border-slate-200">
        {SECTIONS.map((s, idx) => (
          <Section key={s.title} index={idx + 1} title={s.title}>
            <p>{s.body}</p>
          </Section>
        ))}
      </div>
    </LegalShell>
  );
}

export function LegalShell({
  title,
  subtitle,
  kicker = "Documentation",
  children,
}: {
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
  kicker?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:py-12">
          <p className="text-xs font-medium text-blue-600">{kicker}</p>
          <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2.5 text-sm text-slate-500">{subtitle}</p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="max-w-4xl">{children}</div>
      </main>

      <SiteFooter />
    </div>
  );
}

export function Section({
  index,
  title,
  children,
}: {
  index?: number;
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-3 py-6 sm:grid-cols-[240px_minmax(0,1fr)] sm:gap-8">
      <div className="flex items-baseline gap-2.5">
        {typeof index === "number" && (
          <span className="font-mono text-xs font-medium tabular-nums text-slate-400">
            {String(index).padStart(2, "0")}
          </span>
        )}
        <h2 className="font-display text-base font-semibold tracking-tight text-slate-950">
          {title}
        </h2>
      </div>
      <div className="space-y-2 text-sm leading-relaxed text-slate-600">{children}</div>
    </section>
  );
}
