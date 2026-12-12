
/**
 * @param {Object} props
 * @param {boolean} [props.isDemo]
 */
export function AppShell({ isDemo = false, children }) {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {isDemo && (
        <div className="absolute right-4 top-4 z-50 border-2 border-dashed border-[color:var(--color-ink,#2b2d42)] bg-white/70 px-2 py-1 text-xs">
          DEMO
        </div>
      )}

      <main className="relative min-h-screen w-full">
        {children}
      </main>
    </div>
  );
}
