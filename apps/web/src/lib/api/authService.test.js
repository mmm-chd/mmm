import { afterEach, describe, expect, it, vi } from "vitest";
import { authService } from "./authService";

function mockResponse(body, { ok = true, status = 200 } = {}) {
  return {
    ok,
    status,
    text: async () => (body === null ? "" : JSON.stringify(body)),
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("authService", () => {
  it("does not log invalid login credentials", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        mockResponse(
          { error: "Invalid email or password." },
          { ok: false, status: 401 },
        ),
      ),
    );
    const errorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    await expect(
      authService.login({
        email: "user@example.com",
        password: "wrong-password",
      }),
    ).rejects.toMatchObject({
      message: "Invalid email or password.",
      status: 401,
    });

    expect(errorSpy).not.toHaveBeenCalled();
  });
});
