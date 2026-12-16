import { PixelBox } from "@/components/ui/PixelBox";
import { COPY } from "@/config/copy";

/** @param {{ doneLabels: string[] }} props */
export function CapNotice({ doneLabels }) {
  return (
    <PixelBox aria-labelledby="capped-title" className="space-y-2 text-center">
      <h2 id="capped-title" className="font-bold">
        {COPY.capped.title}
      </h2>
      <p className="text-sm">{COPY.capped.body}</p>
      {doneLabels.length > 0 && (
        <div className="text-xs">
          <p className="font-bold">{COPY.capped.doneToday}</p>
          <ul>
            {doneLabels.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </div>
      )}
    </PixelBox>
  );
}