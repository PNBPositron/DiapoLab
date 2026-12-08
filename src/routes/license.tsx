import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Copy } from "lucide-react";
import { LegalShell } from "./privacypolicy";
import { buildBreadcrumbJsonLd, buildPageHead, absoluteUrl } from "@/lib/seo";

export const Route = createFileRoute("/license")({
  component: LicensePage,
  head: () =>
    buildPageHead({
      title: "MIT License – DiapoLab Open-Source Permissions",
      description:
        "DiapoLab is open-source software under the MIT License. Review commercial use, modification, redistribution, and warranty terms.",
      path: "/license",
      jsonLd: [
        {
          "@type": "WebPage",
          name: "MIT License – DiapoLab",
          url: absoluteUrl("/license"),
          license: "https://opensource.org/licenses/MIT",
        },
        buildBreadcrumbJsonLd([
          { name: "DiapoLab", path: "/" },
          { name: "MIT License", path: "/license" },
        ]),
      ],
    }),
});

const PERMISSIONS = [
  {
    title: "Use commercially",
    desc: "Personal, commercial, or inside your own product — no permission needed.",
  },
  {
    title: "Modify & remix",
    desc: "Fork it, change it, build on it — the code is yours to adapt.",
  },
  {
    title: "Redistribute",
    desc: "Share copies freely, provided the copyright and license notice remain.",
  },
];

const MIT_TEXT = `MIT License

Copyright (c) 2026 DiapoLab

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

function LicensePage() {
  const [copied, setCopied] = useState(false);

  const handleCopyLicense = async () => {
    try {
      await navigator.clipboard.writeText(MIT_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore clipboard fallback */
    }
  };

  return (
    <LegalShell
      title="MIT License"
      subtitle="Permissive open source · Copyright (c) 2026"
      kicker="Open Source"
    >
      <div className="space-y-10">
        <section>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
            DiapoLab is open-source software for creating, remixing, exporting, and presenting slide
            decks. You can use the editor in personal and commercial projects without asking
            permission.
          </p>

          <div className="mt-6 grid gap-6 border-y border-slate-200 py-6 sm:grid-cols-3">
            {PERMISSIONS.map((p, idx) => (
              <div key={p.title}>
                <span className="font-mono text-xs font-semibold tabular-nums text-blue-600">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-1.5 text-sm font-semibold text-slate-900">{p.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-base font-semibold tracking-tight text-slate-950">
            Summary terms
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {[
              "Use commercially, privately, or embedded in your own product",
              "Modify, fork, and redistribute freely",
              "Preserve the copyright and license notice in copies",
              "Provided as-is with no warranty and no liability",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-1 size-3.5 shrink-0 text-blue-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="overflow-hidden rounded-lg border border-slate-200 bg-slate-950">
          <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
            <h2 className="font-mono text-xs font-medium text-slate-200">LICENSE (MIT)</h2>
            <button
              type="button"
              onClick={handleCopyLicense}
              className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="size-3 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="size-3" />
                  Copy text
                </>
              )}
            </button>
          </div>
          <pre className="whitespace-pre-wrap px-5 py-4 font-mono text-xs leading-relaxed text-slate-200">
            {MIT_TEXT}
          </pre>
        </section>

        <section className="border-t border-slate-200 pt-8">
          <h2 className="font-display text-base font-semibold tracking-tight text-slate-950">
            Community content
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            The MIT license covers the editor codebase. Templates and themes published to the{" "}
            <Link to="/marketplace" className="font-medium text-blue-600 underline">
              Marketplace
            </Link>{" "}
            remain the property of their authors, who grant everyone permission to use and remix
            them inside DiapoLab.
          </p>
        </section>
      </div>
    </LegalShell>
  );
}
