import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpen,
  Sparkles,
  LayoutGrid,
  Type,
  Shapes,
  Camera,
  Image,
  Layers,
  Layers3,
  Palette,
  WandSparkles,
  Command,
  Keyboard,
  Share2,
  FileUp,
  Presentation,
  ChevronRight,
  Zap,
  ArrowLeft,
  CircleHelp,
  MonitorPlay,
  Braces,
  Folder,
  Moon,
  Scissors,
  Puzzle,
  Plug,
  Languages,
} from "lucide-react";
import { buildBreadcrumbJsonLd, buildPageHead, absoluteUrl, SITE_NAME } from "@/lib/seo";

export const Route = createFileRoute("/wiki")({
  component: Wiki,
  head: () =>
    buildPageHead({
      title: "DiapoLab Wiki – Documentation, Shortcuts & Guides",
      description:
        "Learn DiapoLab features including the AI Slide Agent, canvas formats, interactive widgets, 3D scene transitions, slide translation, PowerPoint import, keyboard shortcuts, and sharing.",
      path: "/wiki",
      ogType: "article",
      jsonLd: [
        {
          "@type": "TechArticle",
          headline: "DiapoLab Documentation, Shortcuts & Guides",
          description:
            "Learn DiapoLab features including the AI Slide Agent, canvas formats, interactive widgets, 3D scene transitions, slide translation, PowerPoint import, keyboard shortcuts, and sharing.",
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
                text: "Locally in your browser, and in your account when you sign
 in. Publish or share to move them onto the server.",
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
  { id: "getting-started", label: "Getting started", icon: <Sparkles className="size-3.5" /> },
  { id: "formats", label: "Canvas formats", icon: <MonitorPlay className="size-3.5" /> },
  { id: "panels", label: "Panels", icon: <LayoutGrid className="size-3.5" /> },
  { id: "elements", label: "Elements", icon: <Shapes className="size-3.5" /> },
  { id: "plugins", label: "Plugins & packs", icon: <Puzzle className="size-3.5" /> },
  { id: "rotoscope", label: "Rotoscope", icon: <Scissors className="size-3.5" /> },
  { id: "palette", label: "Command palette", icon: <Command className="size-3.5" /> },
  { id: "ai", label: "AI slideshow JSON", icon: <Braces className="size-3.5" /> },
  { id: "agent", label: "AI Slide Agent", icon: <Sparkles className="size-3.5" /> },
  { id: "shortcuts", label: "Shortcuts", icon: <Keyboard className="size-3.5" /> },
  { id: "effects", label: "Effects & motion", icon: <WandSparkles className="size-3.5" /> },
  { id: "translate", label: "Translate slides", icon: <Languages className="size-3.5" /> },
  { id: "accessibility", label: "Dark mode & a11y", icon: <Moon className="size-3.5" /> },
  { id: "publishing", l
abel: "Publishing & sharing", icon: <Share2 className="size-3.5" /> },
  { id: "faq", label: "FAQ", icon: <CircleHelp className="size-3.5" /> },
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
    "Seventy-six vector shapes in six searchable categories (Basics, Arrows & Flow, Callouts, Stars & Nature, Cyber and Decorative), with five insert styl
es, plus fills, gradients, strokes and visual effects.",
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
  ["Ctrl D", "Du
plicate the selection"],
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

function Wiki() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top navigation */}
      <nav className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 text-sm font-semibold tracking-tight text-slate-900"
            >
              <img src="/favicon.ico" alt="DiapoLab" className="size-6 rounded-lg object-contain" />
              <span>DiapoLab</span>
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-xs font-medium text-slate-500">Wiki</span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/marketplace"
              className="hidden rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
            >
              Marketplace
            </Link>
            <Link
              to="/mcp-guide"
              className="hidden rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
            >
              MCP guide
            </Link>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border 
border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
            >
              <ArrowLeft className="size-3.5" /> Back to editor
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:py-12">
          <div className="flex items-center gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-blue-100 bg-blue-50 text-blue-600">
              <BookOpen className="size-5" />
            </span>
            <div>
              <p className="text-xs font-semibold text-blue-600">Documentation</p>
              <h1 className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                DiapoLab Wiki
              </h1>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
            Everything you need to build decks fast: the AI Slide Agent, formats, panels, elements,
            motion, audio, rotoscope cutouts, shortcuts, effects, dark mode, and how to share your
            work with the community.
          </p>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl gap-10 px-6 py-10">
        {/* TOC */}
        <aside className="sticky top-20 hidden h-fit w-52 shrink-0 flex-col gap-0.5 lg:flex">
          <p className="mb-2 px-3 text-xs font-semibold text-slate-500">On this page</p>
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-slate-600 transition hover:bg-slate-50 hover:text-blue-600"
            >
              <span className="text-slate-400">{s.icon}</span>
              {s.label}
            </a>
          ))}
     
   </aside>

        {/* Content */}
        <main className="min-w-0 flex-1 space-y-6">
          <Section
            id="getting-started"
            icon={<Sparkles className="size-4" />}
            kicker="Basics"
            title="Getting started"
          >
            <p>
              The first time you open the editor, a welcome dialog walks you through three quick
              choices: your canvas format, whether to start from a public template, and which panel
              to open first. Prefer to explore on your own? Hit <em>Skip</em>. You can always pick a
              template later from the <strong>Home</strong> panel, a format from{" "}
              <strong>Design</strong>, and your saved designs from <strong>Projects</strong>.
            </p>
            <p>
              Name your deck in the toolbar, and press <strong>Save</strong> to store it in your
              account once you are signed in. The <strong>History</strong> button in the bottom dock
              snapshots versions of your deck so you can go back to any of them.
            </p>
            <Callout icon={<Zap className="size-3.5" />}>
              The fastest route to a finished deck: load a template from Home, restyle it with the
              Design panel and the brand kit, then hit <strong>Present</strong> in the toolbar.
            </Callout>
            <p>
              Each slide can also carry <strong>speaker notes</strong>, written in the{" "}
              <strong>Speaker notes</strong> section of the Design panel. They are saved with the
              slide, never rendered on the canvas, and show up in <strong>presenter view</strong>{" "}
              next to the timer and a preview of the next slide, and each slide thumbnail can show a
              badge when it carries notes, so nothing gets lost while you rehearse.
            </p>
            <p>
              Two more helpers live in the pages bar: the <strong>slide grid</strong> button opens
       
       an overview of every slide, so you can jump anywhere or reorder the deck at a glance,
              and the <strong>eye</strong> toggle on any slide hides it from the presentation — the
              deck keeps it while editing, but the audience never sees it during Present.
            </p>
            <p>
              Individual <strong>elements</strong> can be hidden from the presentation too, using
              the same <strong>Hide in presentation</strong> action from the element menu: handy for
              off-slide staging areas or helper notes.
            </p>
          </Section>

          <Section
            id="formats"
            icon={<MonitorPlay className="size-4" />}
            kicker="Canvas"
            title="Canvas formats"
          >
            <p>
              Pick the right canvas for the job. You can change the size at any time from{" "}
              <strong>Design</strong>: magic resize re-flows every slide to the new proportions,
              keeping the composition and scaling type along the way.
            </p>
            <ul>
              <li>• Slide 16:9 — 1920×1080, the default for decks</li>
              <li>• Landscape — 1920×1080</li>
              <li>• Square — 1080×1080, for feed posts</li>
              <li>• Story — 1080×1920, vertical social format</li>
              <li>• Post 4:5 — 1080×1350</li>
              <li>• A4 — 1240×1754, for print</li>
            </ul>
          </Section>

          <Section
            id="panels"
            icon={<LayoutGrid className="size-4" />}
            kicker="Sidebar"
            title="Panels"
          >
            <p>
              Hover the left rail to open the sidebar, or click a tool to pin it open. Each tool is
              a panel with its own job. Hide or show panels in{" "}
              <strong>Settings → Visible panels</strong>, and press <Kbd>Esc</Kbd> to unpin. Use the{" "}
              <strong>Layers</strong> panel under Design to toggle vis
ibility, lock, reorder and
              multi-select elements.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {PANELS.map((p) => (
                <div
                  key={p.name}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 transition-colors hover:border-slate-300"
                >
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700">
                    {p.icon}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900">{p.name}</div>
                    <div className="mt-0.5 text-xs leading-relaxed text-slate-500">{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section
            id="elements"
            icon={<Shapes className="size-4" />}
            kicker="Insert"
            title="Elements"
          >
            <p>
              Everything that can live on a slide. Insert them from the panels or the command
              palette, then style each one in the inspector on the right. Align and distribute
              actions work on a single element or a multi-selection, and smart snapping keeps
              everything on the grid (hold <Kbd>Alt</Kbd> to bypass it while dragging). To tidy a
              crowded slide, use <strong>Auto-arrange</strong> in the Design panel:{" "}
              <strong>Smart auto</strong>, <strong>Balanced grid</strong>, <strong>Row flow</strong>{" "}
              or <strong>Column flow</strong> places your selection (or every unlocked element on
              the slide) without overlaps, with an auto-fit for oversized items.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {ELEMENTS.map(([name, desc]) => (
   
             <div
                  key={name}
                  className="rounded-2xl border border-slate-200 bg-white px-4 py-3.5 transition-colors hover:border-slate-300"
                >
                  <div className="text-xs font-semibold text-slate-900">{name}</div>
                  <div className="mt-1 text-xs leading-relaxed text-slate-500">{desc}</div>
                </div>
              ))}
            </div>
          </Section>

          <Section
            id="plugins"
            icon={<Puzzle className="size-4" />}
            kicker="Extend"
            title="Plugins & widget packs"
          >
            <p>
              Plugins extend the editor with ready-made widgets and mini-apps. Four ships built in —
              you never have to install them: <strong>Widget packs</strong> (glitch, terminal,
              digital, glass and modern text and shape groups that drop on the canvas as one grouped
              block), <strong>Paint</strong> (a drawing studio: brush, shapes, arrows),{" "}
              <strong>Video</strong> (upload, trim and insert clips) and <strong>AI Search</strong>{" "}
              (web search with sourced results from Context.dev).
            </p>
            <p>
              You can also plug in your own: the plugin formats are small pieces of JavaScript —{" "}
              <code>diapolabPlugin({"{ name, apps, widgets }"})</code>,
              <code>diapolabApp({"{ name, apps }"})</code> for apps only, or{" "}
              <code>diapolabPack({"{ name, widgets }"})</code> for widget packs only. Import the
              code from the Components panel or the command palette, then enable, disable or remove
              each plugin. Apps of type <strong>runtime</strong> run your HTML in a sandboxed iframe
              with a tiny <code>diapolab.insert()</code> API that places elements on the slide, and
              any imported plugin can be exported back to portable code to share or publish it.
            
</p>
            <Callout icon={<Zap className="size-3.5" />}>
              Plugin widgets behave like native elements: they are restyled by the inspector, group
              as one block, and can be saved inside any deck.
            </Callout>
          </Section>

          <Section
            id="rotoscope"
            icon={<Scissors className="size-4" />}
            kicker="Images"
            title="Rotoscope & cutouts"
          >
            <p>
              Select an image and open the <strong>rotoscope editor</strong> from the inspector to
              cut a subject out of its background. Paint over the areas to hide with the
              erase/restore brushes, or switch to <strong>Outline (points)</strong> mode and click
              point by point around the subject, then close the shape. The tinted overlay shows
              exactly what will be hidden, and you choose whether the outlined shape is kept or
              masked out.
            </p>
            <p>
              The cutout is stored as a <strong>non-destructive mask</strong> on the element: the
              original image is never modified, and you can reopen the editor at any time to refine
              the mask.
            </p>
            <Callout icon={<Zap className="size-3.5" />}>
              For a quick cutout, start from Outline mode and click a point every few pixels around
              the subject; undo a point with the step-back button.
            </Callout>
          </Section>

          <Section
            id="palette"
            icon={<Command className="size-4" />}
            kicker="Power tool"
            title="Command palette"
          >
            <p>
              Press <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd> anywhere in the editor to open the command
              palette. It fuzzy-searches across actions, insertions, shortcuts, feature guides,
              add-on widgets and links, and remembers your recent commands. Type “insert chart”,
             
 “group”, or “undo”, navigate with the arrow keys, run with <Kbd>↵</Kbd>, close with{" "}
              <Kbd>Esc</Kbd>.
            </p>
          </Section>

          <Section
            id="ai"
            icon={<Braces className="size-4" />}
            kicker="For LLMs"
            title="Generate slideshows with AI"
          >
            <p>
              Give an LLM the editor contract below, then ask it to return only valid JSON. The
              example shows the shape of a complete deck: canvas settings, pages, and elements with
              position, size, styling, and content. Pages can also set a background, a transition
              and presenter notes, and elements cover the whole catalog above: shapes, images, text,
              charts, tables, quizzes, buttons, UI components and embeds. Keep element types and
              properties consistent with the example so the result can be imported safely as a .json
              design.
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-950">
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
                <span className="font-mono text-xs font-semibold text-blue-300">
                  slideshow.json
                </span>
                <span className="text-xs text-slate-400">Starter contract</span>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-slate-200">
                <code>{`{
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
          "fontSize": 76, "fontFamily": "Inter", "fontWeight": 700,
          "color": "#0F172A", "ali
gn": "left"
        },
        {
          "id": "hero-1", "type": "shape",
          "shape": "roundedRect", "x": 140, "y": 390,
          "width": 720, "height": 280, "fill": "#2563EB",
          "radius": 24, "opacity": 1
        },
        {
          "id": "image-1", "type": "image",
          "src": "https://images.unsplash.com/photo-example",
          "x": 980, "y": 180, "width": 720, "height": 490,
          "fit": "cover", "radius": 24
        }
      ]
    }
  ]
}`}</code>
              </pre>
            </div>
            <Callout icon={<Braces className="size-3.5" />}>
              Prompt pattern: “Create a 5-page investor pitch about [topic]. Return only JSON
              matching the DiapoLab slideshow contract. Use unique ids, a 1920×1080 canvas, and keep
              every element inside the page bounds.”
            </Callout>
          </Section>

          <Section
            id="agent"
            icon={<Sparkles className="size-4" />}
            kicker="AI"
            title="AI Slide Agent"
          >
            <p>
              The <strong>AI Slide Agent</strong> panel (in the sidebar, powered by Gemini) turns
              plain-language requests into finished slides: describe a deck, a single slide, charts,
              tables or edits, and it plans the layout and builds native, fully editable elements
              directly on your canvas — text, shapes, icons, charts, tables, UI components and
              buttons. It can see your current deck structure and brand kit, so new slides stay
              consistent with the rest of the presentation.
            </p>
            <p>
              Choose how the agent applies its work with the action mode: <strong>Auto</strong>{" "}
              decides the best operation, <strong>Add</strong> inserts slides after the current one,{" "}
              <strong>Slide</strong> rebuilds the current slide, and <strong>Deck</strong> creates a
              whole new deck. Pick a slide count
 (Auto, 1, 3, 5 or 7) and a visual style — Minimal,
              Editorial, Midnight, Aurora, Cyber, Glass, Nordic or Sunset — or leave both on Auto to
              match the topic and brand kit.
            </p>
            <p>
              Each reply shows a summary, the plan steps it executed, and every slide it touched as
              a button that jumps straight to it. Follow-up suggestion chips continue the
              conversation (“add speaker notes”, “make the headline bolder”), the conversation
              remembers previous turns, and <strong>Undo last</strong> reverts the agent's most
              recent change with one click.
            </p>
            <Callout icon={<Zap className="size-3.5" />}>
              Not sure where to start? The panel's quick starts build a startup pitch deck, a KPI
              chart slide, a pricing comparison table or redesign the current slide in one click.
            </Callout>
          </Section>

          <Section
            id="shortcuts"
            icon={<Keyboard className="size-4" />}
            kicker="Speed"
            title="Shortcuts"
          >
            <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
              {SHORTCUTS.map(([keys, label]) => (
                <div key={keys} className="flex items-center justify-between gap-3 px-4 py-2.5">
                  <span className="text-xs font-medium text-slate-700">{label}</span>
                  <Kbd>{keys}</Kbd>
                </div>
              ))}
            </div>
            <p className="mt-3">
              <strong>While presenting:</strong> <Kbd>←</Kbd> <Kbd>→</Kbd> or <Kbd>Space</Kbd>{" "}
              navigate slides, <Kbd>1</Kbd>–<Kbd>9</Kbd> jump to a slide, <Kbd>P</Kbd> toggles the
              presenter view (notes, timer and next slide), <Kbd>R</Kbd> replays the slide
              animations, and <Kbd>Esc</Kbd> leaves the presentation.
            </p>
      
      <p className="mt-3">
              <strong>Presenter toolkit:</strong> the presentation HUD doubles as a live annotation
              layer. <Kbd>L</Kbd> turns the cursor into a <strong>laser pointer</strong> with a
              glowing trail, <Kbd>D</Kbd> lets you <strong>draw ink</strong> directly on the slide
              (pick a pen color from the palette, and press <Kbd>C</Kbd> to wipe it clean),{" "}
              <Kbd>B</Kbd> / <Kbd>W</Kbd> drop a <strong>black or white curtain</strong> over the
              stage so you can pause the projection, and <Kbd>G</Kbd> opens the full{" "}
              <strong>slide overview grid</strong>, just like in the editor.
            </p>
            <p className="mt-3">
              The same HUD can <strong>auto-play</strong> the deck: set the interval in seconds,
              toggle looping, and the presentation advances on its own while respecting hidden
              slides. Settings gathers the matching display options: auto-hide the controls and
              cursor after inactivity, hide the ink annotations, the 3D stage button or the slide
              counter, for a cleaner broadcast.
            </p>
          </Section>

          <Section
            id="effects"
            icon={<WandSparkles className="size-4" />}
            kicker="Motion"
            title="Effects & motion"
          >
            <ul className="space-y-2">
              <li>
                <strong>Slide transitions</strong> — fade, slide, zoom, flip, morph, tv, neon, cube,
                blur, three parallax modes, reveal, shutter, swirl, warp, prism and origami, plus
                five true 3D scene transitions rendered in WebGL:{" "}
                <strong>cube, carousel, flip, fold and helix</strong>. Pick one per slide from the
                dock under the canvas, with a live preview, and filter the picker by category —{" "}
                <strong>All</strong>, <strong>Classic</strong>, <strong>Glitch</strong>,{
" "}
                <strong>Cinema</strong> or <strong>3D</strong> — to find the right transition
                faster. A short sound can accompany each
                transition: enable <strong>Slide sound effects</strong> in Settings and pick a soft
                whoosh or a subtle click, then use <strong>Test sound</strong> to preview it.
              </li>
              <li>
                <strong>3D scenes</strong> — with a 3D transition selected, the{" "}
                <strong>3D Scene &amp; Colors</strong> dialog gives your slides a real Three.js
                stage: ten scene environments, a draggable live preview with front, hero and low
                camera angles, a duration slider (0.6–2.2 s), stage floor and floating prisms
                toggles, and per-part color pickers (backdrop, accent &amp; glow, frame, floor) with
                a palette shuffle. Apply the scene to all slides in one click.
              </li>
              <li>
                <strong>Element animations</strong> — entrance animations per element (pop, fade-up,
                glitch, bounce, spin, blur-in and more, including 3D entrances like flip, tumble,
                orbit or depth pop), with a delay to stagger objects.
              </li>
              <li>
                <strong>Typewriter & count-up</strong> — animate text typing itself letter by
                letter, and count numbers up to their final value, ideal for big figures and KPI
                slides.
              </li>
              <li>
                <strong>Motion paths</strong> — trace a custom path in the inspector and make any
                element travel along it, with audio cues that fire as the element passes each point.
              </li>
              <li>
                <strong>Audio & music</strong> — attach audio cues to elements, and set a background
                music track per slide. Everything stays synced to the slide timeline while
                presenting.

              </li>
              <li>
                <strong>Keyframe animations</strong> — capture any element state on a timeline and
                tween between keyframes with easing curves, from expo-out to overshoot.
              </li>
              <li>
                <strong>Shape effects</strong> — Liquid Glass for a frosted translucent look, plus
                neon, soft shadow, inner glow, holographic, glitch and honeycomb.
              </li>
              <li>
                <strong>Shape masks</strong> — clip text, shapes and images into circles, hexagons,
                blobs and more.
              </li>
              <li>
                <strong>Image filters</strong> — brightness, contrast, saturation, temperature and more, plus creative looks like glitch, pixelate and posterize, all previewed live on the element.
              </li>
            </ul>
          </Section>

          <Section
            id="translate"
            icon={<Languages className="size-4" />}
            kicker="Localization"
            title="Translate slides"
          >
            <p>
              The <strong>Translate slide</strong> dialog rewrites the text of a deck in 29 languages
              while keeping the layout untouched. Open it from the pages bar or the command palette (
              <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>, type “translate”). Choose a scope — the current slide,
              the whole deck, or just the selected elements — pick a source language (auto-detect is
              the default) and a target language, and include <strong>speaker notes</strong> if you
              want them translated too. Text inside titles, paragraphs, buttons, tables, charts,
              widgets and UI components is all translatable, and right-to-left languages such as
              Arabic and Hebrew are handled.
            </p>
            <p>
              Hit <strong>Preview</strong> to review every translation in an editable list — adjust
              any line before applying — then choose a delivery mode:{" "}
              <strong>replace in place</strong> rewrites the original slides, while{" "}
              <strong>duplicate</strong> adds a translated copy of the slide (or a full translated
              copy of the deck) next to the original. Applied translations land in the undo history,
              so <Kbd>Ctrl</Kbd> + <Kbd>Z</Kbd> reverts them.
            </p>
            <Callout icon={<Zap className="size-3.5" />}>
              Localizing for a multilingual audience? Translate the deck once per language with{" "}
              <strong>Duplicate translated deck</strong>: you get one fully editable deck per
              language, all sharing the same design.
            </Callout>
          </Section>

          <Section
            id="accessibility"
            icon={<Moon className="size-4" />}
            kicker="Comfort"
            title="Dark mode & accessibility"
          >
            <p>
              Switch the whole editor to a dark theme from{" "}
              <strong>Settings → Editor theme</strong>: the canvas chrome, panels, dialogs and
              command palette all follow, while slide content keeps its own colors. A{" "}
              <strong>reduced motion</strong> setting tones down non-essential animation across the
              interface, and you can hide or show sidebar panels at any time from{" "}
              <strong>Settings → Visible panels</strong>.
            </p>
            <p>
              The editor stays keyboard-first: every dialog traps focus with proper ARIA roles, the
              slide grid supports arrow-key navigation, and the command palette (
              <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>) reaches any action without touching the mouse.
            </p>
          </Section>

          <Section
            id="publishing"
            icon={<Share2 className="size-4" />}
            kicker="Share"
            title="Publishing & sharing"
          >
            <p>
              <FileUp className="inline size-3.5" /> <strong>Export</strong> from the toolbar writes
              your deck to <strong>.pptx, PDF, PNG, JPG, interactive HTML and Markdown</strong>; the
              import button brings a <strong>.pptx</strong> straight back into the editor. Sign in
              from <strong>Sign In</strong> to save decks to your account, open them from the{" "}
              <strong>Projects</strong> panel, and keep version history across devices.
            </p>
            <p>
              Sharing works two ways: a deck can get a <strong>private share link</strong> for
              view-only access, or you can <strong>publish it as a public template</strong> to the
              Marketplace for the community to remix. Both are managed from{" "}
              <strong>Settings → Sharing</strong>, where you can revoke links or unpublish
              templates at any time.
            </p>
            <p>
              Automating DiapoLab from other tools? The <Plug className="inline size-3.5" />{" "}
              <strong>MCP guide</strong> shows how to connect Model Context Protocol clients to
              create and edit decks programmatically.
            </p>
          </Section>

          <Section
            id="faq"
            icon={<CircleHelp className="size-4" />}
            kicker="Answers"
            title="FAQ"
          >
            <ul className="space-y-2">
              <li>
                <strong>Is DiapoLab free?</strong> — Yes. The editor, templates and themes are free
                to use and remix.
              </li>
              <li>
                <strong>Where are my designs stored?</strong> — Locally in your browser, and in your
                account when you sign in. Publish or share to move them onto the server.
              </li>
              <li>
                <strong>Can I import and export PowerPoint files?</strong> — Yes. The import button
                brings a .pptx into the editor, and the Export menu writes .pptx, PDF and more.
              </li>
              <li>
                <strong>How do I report a bug?</strong> — Open an issue directly on GitHub, or use
                the command palette (<Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>) and search “report a bug”.
              </li>
            </ul>
          </Section>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6">
            <p className="text-xs text-slate-500">
              DiapoLab — open-source presentation editor, MIT licensed.
            </p>
            <div className="flex items-center gap-2">
              <Link
                to="/marketplace"
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition hover:text-blue-600"
              >
                Marketplace <ChevronRight className="size-3.5" />
              </Link>
              <Link
                to="/mcp-guide"
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition hover:text-blue-600"
              >
                MCP guide <ChevronRight className="size-3.5" />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition hover:text-blue-600"
              >
                <Presentation className="size-3.5" /> Back to editor
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function Section({
  id,
  icon,
  kicker,
  title,
  children,
}: {
  id: string;
  icon?: React.ReactNode;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-blue-600">
          {icon}
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-blue-600">{kicker}</p>
          <h2 className="font-display text-lg font-semibold tracking-tight text-slate-900">
            {title}
          </h2>
        </div>
      </div>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">{children}</div>
    </section>
  );
}

function Callout({ icon, children }: { icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3">
      <span className="mt-0.5 shrink-0 text-blue-600">{icon}</span>
      <div className="min-w-0 text-sm leading-relaxed text-slate-700">{children}</div>
    </div>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-700">
      {children}
    </kbd>
  );
}
