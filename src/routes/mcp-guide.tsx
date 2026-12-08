import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { buildBreadcrumbJsonLd, buildPageHead, absoluteUrl, SITE_NAME } from "@/lib/seo";

export const Route = createFileRoute("/mcp-guide")({
  component: McpGuide,
  head: () =>
    buildPageHead({
      title: "DiapoLab MCP Guide – Connect AI Clients to Decks",
      description:
        "Connect an MCP client to DiapoLab to create, edit, and manage multipage presentations programmatically using the Model Context Protocol.",
      path: "/mcp-guide",
      ogType: "article",
      jsonLd: [
        {
          "@type": "TechArticle",
          headline: "DiapoLab MCP Guide",
          description:
            "Connect an MCP client to DiapoLab to create, edit, and manage multipage presentations programmatically.",
          url: absoluteUrl("/mcp-guide"),
          author: { "@type": "Organization", name: SITE_NAME },
        },
        buildBreadcrumbJsonLd([
          { name: "DiapoLab", path: "/" },
          { name: "MCP Guide", path: "/mcp-guide" },
        ]),
      ],
    }),
});

function McpGuide() {
  const [mcpUrl, setMcpUrl] = useState("https://your-diapolab-domain/mcp");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMcpUrl(`${window.location.origin}/mcp`);
  }, []);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(mcpUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard fallback */
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:py-12">
          <p className="text-xs font-medium text-blue-600">Model Context Protocol</p>
          <h1 className="mt-1.5 max-w-2xl font-display text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl">
            Connect an MCP client to your presentations
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
            Add DiapoLab as a remote MCP server so external clients can list templates, inspect deck
            data, and create or update presentations after you approve access.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="max-w-3xl space-y-10">
          <section>
            <p className="text-xs font-semibold text-slate-900">Remote MCP endpoint</p>
            <div className="mt-2.5 flex flex-col justify-between gap-3 rounded-lg border border-slate-200 bg-slate-950 px-4 py-3.5 sm:flex-row sm:items-center">
              <code className="break-all font-mono text-xs text-slate-100 sm:text-sm">
                {mcpUrl}
              </code>
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    Copy URL
                  </>
                )}
              </button>
            </div>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold tracking-tight text-slate-950">
              Setup steps
            </h2>
            <ol className="mt-4 grid gap-6 border-y border-slate-200 py-6 sm:grid-cols-3">
              {[
                {
                  title: "Open client settings",
                  desc: "Navigate to the remote MCP servers or connectors section in your MCP client.",
                },
                {
                  title: "Register the endpoint",
                  desc: "Paste the server URL above and name the connection DiapoLab.",
                },
                {
                  title: "Authorize & run tasks",
                  desc: "Complete the OAuth prompt once, then ask your client to read or build slides.",
                },
              ].map((step, index) => (
                <li key={step.title}>
                  <span className="font-mono text-xs font-semibold tabular-nums text-blue-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-sm font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{step.desc}</p>
                </li>
              ))}
            </ol>
          </section>

          <div className="border-l-2 border-blue-600 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-700">
            Keep your MCP client signed in to the same DiapoLab account. Never paste private access
            tokens into prompts. If your client does not support remote MCP discovery yet, register
            the endpoint URL above using its OAuth-enabled connector.
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
