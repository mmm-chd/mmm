import { Jar } from "@/components/jar/Jar";
import { PixelBox } from "@/components/ui/PixelBox";
import { COPY } from "@/config/copy";
import { shelfEntries } from "@/domain/shelf";
import { selectPlantsWithStage } from "@/store/selectors";

/** @param {{ archive: import("@/domain/types").Jar[] }} props */
export function Shelf({ archive }) {
  const entries = shelfEntries(archive);

  if (entries.length === 0) {
    return (
      <PixelBox aria-labelledby="shelf-empty-title" className="space-y-2 text-center">
        <h2 id="shelf-empty-title" className="font-bold">
          {COPY.shelf.empty.title}
        </h2>
        <p className="text-sm">{COPY.shelf.empty.body}</p>
      </PixelBox>
    );
  }

  return (
    <section aria-labelledby="shelf-title" className="space-y-4">
      <header className="space-y-1 text-center">
        <h2 id="shelf-title" className="font-bold">
          {COPY.shelf.title}
        </h2>
        <p className="text-sm">{COPY.shelf.body}</p>
      </header>

      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {entries.map((entry, index) => (
          <li key={`${entry.month}-${index}`} className="space-y-1 text-center">
            <Jar
              month={entry.month}
              plants={selectPlantsWithStage(entry)}
              scale={1}
              animate={false}
            />
            <p className="text-xs">{COPY.shelf.summary(entry.plantCount, entry.bloomedCount)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}