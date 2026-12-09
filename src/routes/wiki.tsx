import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  LayoutGrid,
  Type,
  Shapes,
  Camera,
  Image,
  Layers,
  Layers3,
  Palette,
  Command,
  ChevronRight,
  Folder,
  Sparkles,
  Check,
  Copy,
} from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { buildBreadcrumbJsonLd, buildPageHead, absoluteUrl, SITE_NAME } from "@/lib/seo";

export const Route = createFileRoute("/wiki")({
  component: Wiki,
  head: () =>
    buildPageHead({
      title: "DiapoLab Wiki – Documentation, Shortcuts & Guides",
      description:
        "Learn DiapoLab features including the AI Slide Agent, canvas formats, interactive widgets, 3D scene transitions, PowerPoint import, keyboard shortcuts, and sharing.",
      path: "/wiki",
      ogType: "article",
      jsonLd: [
        {
          "@type": "TechArticle",
          headline: "DiapoLab Documentation, Shortcuts & Guides",
          description:
            "Learn DiapoLab features including the AI Slide Agent, canvas formats, interactive widgets, 3D scene transitions, PowerPoint import, keyboard shortcuts, and sharing.",
          url: absoluteUrl("/wiki"),
          author: { "@type": "Organization", name: SITE_NAME },
          publisher: { "@type": "Organization", name: SITE_NAME },
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Is DiapoLab free?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. The editor, templates and themes are free to use and remix.",
              },
            },
            {
              "@type": "Question",
              name: "Where are my designs stored?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Locally in your browser, and in your account when you sign in. Publish or share to move them onto the server.",
              },
            },
            {
              "@type": "Question",
              name: "Can I import and export PowerPoint files?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. The import button brings a .pptx into the editor, and the Export menu writes .pptx, PDF and more.",
              },
            },
            {
              "@type": "Question",
              name: "How do I report a bug?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Open an issue directly on GitHub, or use the command palette (Ctrl+K) and search 'report a bug'.",
              },
            },
          ],
        },
        buildBreadcrumbJsonLd([
          { name: "DiapoLab", path: "/" },
          { name: "Wiki", path: "/wiki" },
        ]),
      ],
    }),
});

const SECTIONS = [
  { id: "getting-started", label: "Getting started" },
  { id: "formats", label: "Canvas formats" },
  { id: "panels", label: "Panels" },
  { id: "elements", label: "Elements" },
  { id: "plugins", label: "Plugins & packs" },
  { id: "rotoscope", label: "Rotoscope" },
  { id: "palette", label: "Command palette" },
  { id: "ai", label: "AI slideshow JSON" },
  { id: "agent", label: "AI Slide Agent" },
  { id: "shortcuts", label: "Shortcuts" },
  { id: "effects", label: "Effects & motion" },
  { id: "accessibility", label: "Dark mode & a11y" },
  { id: "publishing", label: "Publishing & sharing" },
  { id: "faq", label: "FAQ" },
];

const PANELS = [
  {
    icon: <LayoutGrid className="size-4" />,
    name: "Home",
    desc: "Community templates and starter decks, loaded in one click.",
  },
  {
    icon: <Type className="size-4" />,
    name: "Text",
    desc: "Titles, headings and paragraphs, with custom fonts.",
  },
  {
    icon: <Shapes className="size-4" />,
    name: "Elements",
    desc: "Shapes, icons, charts, tables, quizzes, buttons and more.",
  },
  {
    icon: <Image className="size-4" />,
    name: "Library",
    desc: "Searchable stock photos and illustrations.",
  },
  {
    icon: <Camera className="size-4" />,
    name: "Media",
    desc: "Upload your own photos, videos and audio, or record your screen and webcam.",
  },
  {
    icon: <Layers className="size-4" />,
    name: "Presets",
    desc: "Ready-made widgets, whole-slide blocks and layout presets.",
  },
  {
    icon: <Palette className="size-4" />,
    name: "Design",
    desc: "Colors, background presets, multi-stop gradients, brand kit, canvas size, magic resize and speaker notes.",
  },
  {
    icon: <Layers3 className="size-4" />,
    name: "Layers",
    desc: "Select, reorder, hide, lock and multi-select elements on the current slide.",
  },
  {
    icon: <Folder className="size-4" />,
    name: "Projects",
    desc: "Open and manage your saved designs.",
  },
  {
    icon: <Sparkles className="size-4" />,
    name: "Agent",
    desc: "Chat with the AI Slide Agent to generate or redesign slides on your canvas.",
  },
];

const ELEMENTS: Array<[string, string]> = [
  [
    "Text",
    "Inline-editable titles and paragraphs, with fonts, transforms, typewriter and count-up animations, masks.",
  ],
  [
    "Shapes",
    "Seventy-six vector shapes in six searchable categories (Basics, Arrows & Flow, Callouts, Stars & Nature, Cyber and Decorative), with five insert styles, plus fills, gradients, strokes and visual effects.",
  ],
  ["Icons", "A searchable icon library, recolorable per element, with animated icons."],
  [
    "Images",
    "Crop, shape masks, one-click remove background and rotoscope cutouts, plus filters including glitch, pixelate and posterize.",
  ],
  ["Photo grids", "Photo and illustration grids where any cell can be swapped for a video."],
  [
    "Whole-slide blocks",
    "Full-canvas blocks (cover, agenda, section, closing) you fill in a single pass.",
  ],
  [
    "Video & audio",
    "Trim window, playback speed, loop and a custom poster frame, straight on the slide.",
  ],
  [
    "Charts",
    "Bar, line, area, pie and donut charts, with a data editor in the inspector (type, style pack, title, data points and options).",
  ],
  ["Tables", "Styled grids with headers, zebra rows and per-style recipes."],
  [
    "Quizzes & polls",
    "Right-or-wrong quizzes (re-skinned by the UI style pack), and live polls synced via Supabase Realtime, with a QR code so the audience votes from their phone.",
  ],
  [
    "Interactive widgets",
    "Live clocks, timers, stopwatches, counters, ratings, tabs and toggles that keep running during the presentation.",
  ],
  [
    "QR codes",
    "A standalone QR element with editable colors and styling, ready to place on any slide.",
  ],
  ["Buttons", "Open a link or jump to any slide during a presentation."],
  ["UI components", "Twenty-four kinds (cards, terminals, phones...) in thirteen style packs."],
  [
    "FlowCraft diagrams",
    "Sixteen diagram types: flows, structures, networks and layouts, with per-style gradients and group restyling.",
  ],
  [
    "Embeds",
    "YouTube, Vimeo, Spotify, SoundCloud, Google Maps and Figma links become embeds automatically.",
  ],
];

const SHORTCUTS: Array<[string, string]> = [
  ["Ctrl K", "Toggle the command palette"],
  ["Ctrl Z", "Undo (Ctrl Shift Z redoes)"],
  ["Ctrl C / V", "Copy and paste the selection"],
  ["Ctrl D", "Duplicate the selection"],
  ["Del", "Delete the selection"],
  ["Ctrl F", "Find and replace across the whole deck"],
  ["Arrows", "Nudge the selection (Shift = 10 px steps)"],
  ["Shift Click", "Add an element to the selection"],
  ["Double-click", "Edit a text element inline"],
  ["Alt (while dragging)", "Temporarily bypass snapping"],
  ["Wheel", "Scroll the workspace"],
  ["Ctrl Wheel", "Zoom the canvas"],
  ["Esc", "Unpin the sidebar, close menus and dialogs"],
];

const SLIDESHOW_SAMPLE_JSON = `{
  "title": "Product launch",
  "canvas": { "width": 1920, "height": 1080, "format": "16:9" },
  "pages": [
    {
      "id": "page-1",
      "background": "#F8FAFC",
      "elements": [
        {
          "id": "title-1", "type": "text",
          "x": 140, "y": 180, "width": 1100, "height": 150,
          "text": "Ship better ideas",
          "fontSize": 76, "fontFamily": "Plus Jakarta Sans", "fontWeight": 700,
          "color": "#0F172A", "align": "left"
        },
        {
          "id": "hero-1", "type": "shape",
          "shape": "roundedRect", "x": 140, "y": 390,
          "width": 720, "height": 280, "fill": "#2563EB",
          "radius": 24, "opacity": 1
        },
        {
          "id": "image-1", "type": "image",
          "src": "/assets/sample-hero.jpg",
          "x": 980, "y": 180, "width": 720, "height": 490,
          "fit": "cover", "radius": 24
        }
      ]
    }
  ]
}`;

function Wiki() {
  const [copiedJson, setCopiedJson] = useState(false);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(SLIDESHOW_SAMPLE_JSON);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      /* ignore clipboard fallback */
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <SiteHeader />

      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:py-12">
          <p className="text-xs font-medium text-blue-600">Documentation</p>
          <h1 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl">
            DiapoLab Handbook
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
            Reference guide for canvas formats, panels, interactive elements, 3D scene motion,
            keyboard shortcuts, rotoscope cutouts, and deck sharing.
          </p>

          <nav
            aria-label="Section jump links"
            className="mt-6 flex items-center gap-4 overflow-x-auto border-t border-slate-100 pt-4 text-xs font-medium text-slate-600 lg:hidden"
          >
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="shrink-0 whitespace-nowrap transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl gap-12 px-6 py-12">
        <aside className="sticky top-24 hidden h-fit w-52 shrink-0 flex-col lg:flex">
          <p className="mb-3 text-xs font-semibold text-slate-900">On this page</p>
          <div className="flex flex-col border-l border-slate-200">
            {SECTIONS.map((s, idx) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="-ml-px flex items-center gap-2.5 border-l border-transparent py-1.5 pl-3.5 text-xs font-medium text-slate-500 transition-colors hover:border-slate-900 hover:text-slate-950"
              >
                <span className="font-mono text-[11px] tabular-nums text-slate-400">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </aside>

        <main className="min-w-0 max-w-3xl flex-1 space-y-12">
          <Section id="getting-started" kicker="01 · Basics" title="Getting started">
            <p>
              The first time you open the editor, a setup dialog walks you through three quick
              choices: your canvas format, whether to start from a public template, and which panel
              to open first. Prefer to explore on your own? Hit <em>Skip</em>. You can always pick a
              template later from the <strong>Home</strong> panel, a format from{" "}
              <strong>Design</strong>, and your saved designs from <strong>Projects</strong>.
            </p>
            <p>
              Name your deck in the toolbar, and press <strong>Save</strong> to store it in your
              account once you are signed in. The <strong>History</strong> button in the bottom dock
              snapshots versions of your deck so you can revert to any point.
            </p>
            <Callout>
              Fastest workflow: load a template from Home, adjust colors and fonts with the Design
              panel and brand kit, then press <strong>Present</strong> in the toolbar.
            </Callout>
            <p>
              Each slide can carry <strong>speaker notes</strong>, edited inside the{" "}
              <strong>Speaker notes</strong> section of the Design panel. Notes are saved with the
              slide, hidden from the canvas, and displayed in <strong>presenter view</strong> beside
              a timer and next-slide preview.
            </p>
            <p>
              In the pages bar, the <strong>slide grid</strong> button opens an overview of every
              slide for quick reordering, and the <strong>eye</strong> toggle hides individual
              slides or elements from presentation mode without removing them from your workspace.
            </p>
          </Section>

          <Section id="formats" kicker="02 · Canvas" title="Canvas formats">
            <p>
              Pick the aspect ratio that fits your destination. You can switch formats at any point
              from <strong>Design</strong>: magic resize adapts every slide layout and scales text
              to match the new bounds.
            </p>
            <dl className="mt-4 divide-y divide-slate-200 border-y border-slate-200 text-xs">
              {[
                ["Slide 16:9", "1920 × 1080 — Default widescreen presentation deck"],
                ["Landscape", "1920 × 1080 — Standard horizontal frame"],
                ["Square", "1080 × 1080 — Social feed post"],
                ["Story", "1080 × 1920 — Vertical mobile slide"],
                ["Post 4:5", "1080 × 1350 — Portrait editorial card"],
                ["A4", "1240 × 1754 — Print handout"],
              ].map(([name, spec]) => (
                <div
                  key={name}
                  className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center"
                >
                  <dt className="font-semibold text-slate-900">{name}</dt>
                  <dd className="font-mono tabular-nums text-slate-500">{spec}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="panels" kicker="03 · Sidebar" title="Panels">
            <p>
              Hover the left rail to preview a panel, or click a tool icon to pin it open. Hide or
              reorder panels under <strong>Settings → Visible panels</strong>, and press{" "}
              <Kbd>Esc</Kbd> to unpin. Use <strong>Layers</strong> to lock, hide, reorder, and
              multi-select elements.
            </p>
            <div className="mt-5 grid gap-x-8 gap-y-5 border-t border-slate-200 pt-6 sm:grid-cols-2">
              {PANELS.map((p) => (
                <div key={p.name} className="flex items-start gap-3">
                  <span className="mt-0.5 shrink-0 text-slate-500">{p.icon}</span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900">{p.name}</div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="elements" kicker="04 · Insert" title="Elements">
            <p>
              Insert objects from the sidebar panels or the command palette, then adjust geometry,
              typography, fills, and motion in the inspector. Smart snapping aligns edges and
              centers automatically (hold <Kbd>Alt</Kbd> while dragging to disable snapping). Use{" "}
              <strong>Auto-arrange</strong> in the Design panel (<strong>Smart auto</strong>,{" "}
              <strong>Balanced grid</strong>, <strong>Row flow</strong>, or{" "}
              <strong>Column flow</strong>) to resolve overlaps in one pass.
            </p>
            <div className="mt-5 grid gap-x-8 gap-y-5 border-t border-slate-200 pt-6 sm:grid-cols-2">
              {ELEMENTS.map(([name, desc]) => (
                <div key={name}>
                  <div className="text-xs font-semibold text-slate-900">{name}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500">{desc}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section id="plugins" kicker="05 · Extend" title="Plugins & widget packs">
            <p>
              Four add-ons ship built in: <strong>Widget packs</strong> (glitch, terminal, digital,
              glass, and modern grouped components), <strong>Paint</strong> (freehand drawing
              studio), <strong>Video</strong> (trim and insert clips), and{" "}
              <strong>AI Search</strong> (sourced web lookup).
            </p>
            <p>
              Import custom JavaScript packs with{" "}
              <code>diapolabPlugin({"{ name, apps, widgets }"})</code>,{" "}
              <code>diapolabApp({"{ name, apps }"})</code>, or{" "}
              <code>diapolabPack({"{ name, widgets }"})</code> from the Presets panel, the{" "}
              <Link to="/marketplace" className="font-medium text-blue-600 underline">
                Marketplace
              </Link>
              , or the command palette. Runtime apps execute inside a sandboxed iframe and insert
              native elements via <code>diapolab.insert()</code>.
            </p>
            <Callout>
              Imported widgets behave like native slide elements: they respond to inspector styling,
              move as a grouped block, and serialize cleanly inside saved decks.
            </Callout>
          </Section>

          <Section id="rotoscope" kicker="06 · Images" title="Rotoscope & cutouts">
            <p>
              Select an image and open the <strong>rotoscope editor</strong> from the inspector to
              separate a subject from its background. Paint directly with erase/restore brushes, or
              switch to <strong>Outline (points)</strong> to trace a polygon around the subject and
              choose whether to keep or mask out the enclosed area.
            </p>
            <p>
              Every cutout is saved as a <strong>non-destructive mask</strong>: the source asset
              remains untouched so you can reopen and refine the boundary anytime.
            </p>
            <Callout>
              For clean product or portrait edges, trace the contour in Outline mode and step back a
              vertex whenever you want to adjust a curve.
            </Callout>
          </Section>

          <Section id="palette" kicker="07 · Productivity" title="Command palette">
            <p>
              Press <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd> anywhere in the workspace to open the command
              palette. It fuzzy-searches editor actions, element insertions, keyboard shortcuts,
              guides, add-on widgets, and external links while keeping recent commands at the top.
            </p>
          </Section>

          <Section id="ai" kicker="08 · Schema" title="Generate slideshows with JSON">
            <p>
              Share the contract below with any code assistant or external script and import the
              resulting <code>.json</code> file into the editor. Pages accept backgrounds,
              transitions, and presenter notes across every element type in the catalog.
            </p>
            <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-slate-950">
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
                <span className="font-mono text-xs font-medium text-slate-200">slideshow.json</span>
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                >
                  {copiedJson ? (
                    <>
                      <Check className="size-3 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3" />
                      Copy JSON
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-slate-200">
                <code>{SLIDESHOW_SAMPLE_JSON}</code>
              </pre>
            </div>
            <Callout>
              Prompt pattern: “Create a 5-page product brief about [topic]. Return only valid JSON
              matching the DiapoLab slideshow schema using unique IDs inside a 1920×1080 canvas.”
            </Callout>
          </Section>

          <Section id="agent" kicker="09 · AI Slide Agent" title="AI Slide Agent">
            <p>
              The <strong>AI Slide Agent</strong> reads your current deck structure and brand kit to
              generate or restructure slides as native, editable canvas elements — headings, shapes,
              charts, tables, UI components, and buttons.
            </p>
            <p>
              Switch action modes between <strong>Auto</strong>, <strong>Add</strong> (insert after
              the active slide), <strong>Slide</strong> (rebuild the active slide), and{" "}
              <strong>Deck</strong> (replace with a new deck), or pick a target slide count and
              visual style. Each action can be reverted with <strong>Undo last</strong>.
            </p>
          </Section>

          <Section id="shortcuts" kicker="10 · Keyboard" title="Shortcuts">
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {SHORTCUTS.map(([keys, label]) => (
                <div key={keys} className="flex items-center justify-between gap-4 py-2.5">
                  <span className="text-xs font-medium text-slate-700">{label}</span>
                  <Kbd>{keys}</Kbd>
                </div>
              ))}
            </div>
            <p className="mt-4">
              <strong>While presenting:</strong> <Kbd>←</Kbd> <Kbd>→</Kbd> or <Kbd>Space</Kbd>{" "}
              advance slides, <Kbd>1</Kbd>–<Kbd>9</Kbd> jump directly, <Kbd>P</Kbd> toggles
              presenter view, <Kbd>R</Kbd> replays animations, and <Kbd>Esc</Kbd> exits fullscreen.
            </p>
            <p>
              <strong>Presenter toolkit:</strong> <Kbd>L</Kbd> activates the laser pointer,{" "}
              <Kbd>D</Kbd> toggles freehand annotation ink (<Kbd>C</Kbd> clears), <Kbd>B</Kbd> /{" "}
              <Kbd>W</Kbd> drops a black or white stage curtain, and <Kbd>G</Kbd> opens the slide
              overview grid. Auto-play controls and broadcast visibility toggles live in Settings.
            </p>
          </Section>

          <Section id="effects" kicker="11 · Motion" title="Effects & motion">
            <ul className="space-y-3">
              <li>
                <strong>Slide transitions</strong> — Fade, slide, zoom, flip, morph, TV, neon, cube,
                blur, three parallax modes, reveal, shutter, swirl, warp, prism, origami, plus five
                WebGL 3D transitions (<strong>cube, carousel, flip, fold, helix</strong>) configured
                in the bottom dock. Optional slide sound cues can be enabled in Settings.
              </li>
              <li>
                <strong>3D scenes</strong> — Pair 3D transitions with the{" "}
                <strong>3D Scene &amp; Colors</strong> dialog for custom stage lighting, camera
                presets (front, hero, low), duration control, and per-part palettes.
              </li>
              <li>
                <strong>Element animations &amp; keyframes</strong> — Combine entrance delays,
                typewriter/count-up text motion, custom motion paths with audio triggers, and
                keyframe timeline tweening.
              </li>
              <li>
                <strong>Surface &amp; image effects</strong> — Liquid Glass translucency, multi-stop
                gradients, shape masks, perspective 3D tilts, color temperature, blur, pixelate,
                posterize, and hover/click slide jumps.
              </li>
            </ul>
          </Section>

          <Section id="accessibility" kicker="12 · Comfort" title="Dark mode & accessibility">
            <p>
              Switch the workspace chrome between light and dark with the theme button at the bottom
              of the left rail. Your slide canvas always preserves its own colors so what you edit
              matches what your audience sees.
            </p>
            <p>
              The built-in <strong>accessibility checker</strong> inspects the active slide for WCAG
              contrast ratios, small font sizes, and off-canvas clipping. Additional workspace
              themes, Theme Studio token editing, canvas grid toggles, and reduced-motion sliders
              live in <strong>Settings</strong>.
            </p>
          </Section>

          <Section id="publishing" kicker="13 · Sharing" title="Publishing & sharing">
            <ul className="space-y-3">
              <li>
                <strong>Publish a template</strong> — Share any deck to the{" "}
                <Link to="/marketplace" className="font-medium text-blue-600 underline">
                  Marketplace
                </Link>{" "}
                from the toolbar menu, or rename and unpublish it from{" "}
                <strong>Settings → My published templates</strong>.
              </li>
              <li>
                <strong>Private share links</strong> — Generate a view-only link with presentation
                controls and revoke access anytime under{" "}
                <strong>Settings → Private share links</strong>.
              </li>
              <li>
                <strong>Exports &amp; imports</strong> — Export individual slides as PNG or JPG,
                full decks as PDF, PPTX, HTML, Markdown, MP4, animated GIF, or editable JSON, and
                import <code>.pptx</code> or <code>.json</code> decks straight back into the canvas.
              </li>
              <li>
                <strong>Cloud sync &amp; creator profiles</strong> — Sign in to sync projects across
                devices and maintain a public creator profile.
              </li>
            </ul>
          </Section>

          <Section id="faq" kicker="14 · FAQ" title="Frequently asked questions">
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              <Faq q="Is DiapoLab free?">
                Yes. The editor, templates, and themes are free to use and remix.
              </Faq>
              <Faq q="Where are my designs stored?">
                Locally in your browser, and synced to your account when you sign in. Publish or
                create a share link to host a copy on the server.
              </Faq>
              <Faq q="Can I import and export PowerPoint files?">
                Yes. Use Import in the toolbar to load a .pptx file into the canvas, and use Export
                to download .pptx, PDF, HTML, MP4, or PNG.
              </Faq>
              <Faq q="How do I report a bug?">
                Open an issue on{" "}
                <a
                  href="https://github.com/PNBPositron/DiapoLab/issues"
                  className="font-medium text-blue-600 underline"
                >
                  GitHub
                </a>
                , or press <Kbd>Ctrl</Kbd>+<Kbd>K</Kbd> and search “report a bug”.
              </Faq>
            </div>
          </Section>
        </main>
      </div>

      <SiteFooter />
    </div>
  );
}

function Section({
  id,
  kicker,
  title,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-slate-200 pt-10 first:border-t-0 first:pt-0"
    >
      <p className="font-mono text-xs font-medium text-blue-600">{kicker}</p>
      <h2 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-slate-950 [text-wrap:balance] sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">{children}</div>
    </section>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-700">
      {children}
    </kbd>
  );
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 border-l-2 border-blue-600 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-700">
      {children}
    </div>
  );
}

function Faq({ q, children }: { q: string; children: React.ReactNode }) {
  return (
    <details className="group py-3.5 [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-medium text-slate-900">
        {q}
        <ChevronRight className="size-4 shrink-0 text-slate-400 transition-transform group-open:rotate-90" />
      </summary>
      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{children}</p>
    </details>
  );
}
