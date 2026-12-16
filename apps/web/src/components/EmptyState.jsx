import { PixelBox } from "@/components/ui/PixelBox";
import { COPY } from "@/config/copy";

/** @param {{ connected: boolean }} props */
export function EmptyState({ connected }) {
  return (
    <PixelBox aria-labelledby="locked-title" className="space-y-2 text-center">
      <h2 id="locked-title" className="font-bold">
        {COPY.locked.title}
      </h2>
      <p className="text-sm">{COPY.locked.body}</p>
      {!connected && <p className="text-xs opacity-70">{COPY.locked.noExtension}</p>}
    </PixelBox>
  );
}