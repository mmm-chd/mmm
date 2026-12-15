
import { OpeningSequence } from "@/components/opening/OpeningSequence";
import WorkStateBridge from "./work-state-bridge";

export default function Page() {
  return (
    <>
      <WorkStateBridge />
      <OpeningSequence />
    </>
  );
}
