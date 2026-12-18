import { COPY } from "@/config/copy";
import { VIEW } from "@/config/views";

const BUTTON =
  "border-2 border-[color:var(--color-ink)] px-3 py-1 text-sm aria-pressed:bg-[color:var(--color-ink)] aria-pressed:text-[color:var(--color-paper-raised)]";

/**
 * @param {Object} props
 * @param {string} props.view                  one of VIEW
 * @param {(view: string) => void} props.onChange
 * @param {number} props.shelfCount            number of jars on the shelf
 */
export function ViewSwitch({ view, onChange, shelfCount }) {
  const items = [
    { id: VIEW.JAR, label: COPY.nav.jar },
    { id: VIEW.SHELF, label: COPY.nav.shelf(shelfCount) },
  ];

  return (
    <nav aria-label={COPY.nav.label} className="flex justify-center gap-2">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          aria-pressed={view === item.id}
          onClick={() => onChange(item.id)}
          className={BUTTON}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}