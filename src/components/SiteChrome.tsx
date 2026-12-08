import { Link, useRouterState } from "@tanstack/react-router";

const PUBLIC_NAV = [
  { to: "/marketplace" as const, label: "Marketplace" },
  { to: "/wiki" as const, label: "Documentation" },
  { to: "/mcp-guide" as const, label: "MCP Guide" },
  { to: "/license" as const, label: "License" },
];

export function SiteHeader({
  maxWidthClass = "max-w-6xl",
  rightSlot,
}: {
  maxWidthClass?: string;
  rightSlot?: React.ReactNode;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className={`mx-auto flex h-16 items-center justify-between gap-6 px-6 ${maxWidthClass}`}>
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-base font-semibold tracking-tight text-slate-950"
        >
          <img src="/favicon.svg" alt="" className="size-6 shrink-0 rounded-md object-contain" />
          <span>DiapoLab</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex"
        >
          {PUBLIC_NAV.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`shrink-0 whitespace-nowrap transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4 ${
                  active ? "text-slate-950 underline underline-offset-4" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center">
          {rightSlot ?? (
            <Link
              to="/"
              className="inline-flex shrink-0 items-center whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Open editor
            </Link>
          )}
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        className={`mx-auto flex items-center gap-5 overflow-x-auto border-t border-slate-100 px-6 py-2.5 text-xs font-medium text-slate-600 md:hidden ${maxWidthClass}`}
      >
        {PUBLIC_NAV.map((item) => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`shrink-0 whitespace-nowrap transition-colors hover:text-slate-950 ${
                active ? "font-semibold text-slate-950 underline underline-offset-4" : ""
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

export function SiteFooter({ maxWidthClass = "max-w-6xl" }: { maxWidthClass?: string }) {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div
        className={`mx-auto flex flex-col justify-between gap-4 px-6 py-8 text-xs text-slate-500 sm:flex-row sm:items-center ${maxWidthClass}`}
      >
        <div className="flex items-center gap-2.5">
          <Link
            to="/"
            className="font-display text-sm font-semibold tracking-tight text-slate-900 hover:text-blue-600"
          >
            DiapoLab
          </Link>
          <span aria-hidden="true" className="text-slate-300">
            ·
          </span>
          <span>Open-source presentation &amp; slide studio</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            to="/"
            className="font-medium text-slate-600 transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4"
          >
            Editor
          </Link>
          <Link
            to="/marketplace"
            className="font-medium text-slate-600 transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4"
          >
            Marketplace
          </Link>
          <Link
            to="/wiki"
            className="font-medium text-slate-600 transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4"
          >
            Documentation
          </Link>
          <Link
            to="/mcp-guide"
            className="font-medium text-slate-600 transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4"
          >
            MCP Guide
          </Link>
          <Link
            to="/privacypolicy"
            className="font-medium text-slate-600 transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4"
          >
            Privacy
          </Link>
          <Link
            to="/license"
            className="font-medium text-slate-600 transition-colors hover:text-slate-950 hover:underline hover:underline-offset-4"
          >
            License
          </Link>
        </nav>
      </div>
    </footer>
  );
}
