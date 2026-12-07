import { COPY } from "@/config/copy";

/**
 * @param {Object} props
 * @param {boolean} [props.isDemo]
 */
export function AppShell({ isDemo = false, children }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-4 py-6">
      <header className="space-y-1 text-center">
        <h1 className="text-xl font-bold">{COPY.appName}</h1>
        <p className="text-sm">{COPY.tagline}</p>
        {isDemo && (
          <p className="inline-block border-2 border-dashed border-[color:var(--color-ink,#2b2d42)] px-2 py-0.5 text-xs">
            {COPY.demoBadge}
          </p>
        )}
      </header>
      <main className="flex flex-1 flex-col gap-6">{children}</main>
    </div>
  );
}