import { describe, expect, it } from "vitest";
import { resolveSessionId } from "@/domain/session";

describe("resolveSessionId", () => {
  it("uses the extension session id when present", () => {
    expect(resolveSessionId("s-123", "2026-12-04")).toBe("s-123");
  });

  it("falls back to a per-day id when there is no session", () => {
    expect(resolveSessionId(null, "2026-12-04")).toBe("web-2026-12-04");
    expect(resolveSessionId(undefined, "2026-12-04")).toBe("web-2026-12-04");
    expect(resolveSessionId("", "2026-12-04")).toBe("web-2026-12-04");
  });

  it("never returns an empty id", () => {
    expect(resolveSessionId(null, null)).toBe("web-unknown");
  });
});