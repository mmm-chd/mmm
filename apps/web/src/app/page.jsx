import { AppFlow } from "@/components/app/AppFlow";
import { DesktopOnlyGuard } from "@/components/guards/DesktopOnlyGuard";
import WorkStateBridge from "./work-state-bridge";

export default function Page() {
  return (
    <>
      <DesktopOnlyGuard>
        <WorkStateBridge />
        <AppFlow />
      </DesktopOnlyGuard>
    </>
  );
}