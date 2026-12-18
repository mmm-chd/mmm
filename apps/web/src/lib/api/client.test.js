import { afterEach, describe, expect, it, vi } from "vitest";
import { apiRequest, setUnauthorizedHandler } from "./client";

function mockResponse(body, { ok = true, status = 200 } = {}) {
  return {
    ok,
    status,
    text: async () => (body === null ? "" : JSON.stringify(body)),
  };
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("apiRequest", () => {
  it("parses the API error envelope without logging request bodies", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        mockResponse(
          { error: "Enter a valid email address." },
          { ok: false, status: 400 },
        ),
      ),
    );
    const errorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    await expect(
      apiRequest("/api/auth/login", {
        method: "POST",
        body: { email: "user@example.com", password: "super-secret" },
      }),
    ).rejects.toMatchObject({
      message: "Enter a valid email address.",
      status: 400,
    });

    expect(errorSpy).toHaveBeenCalledWith("API request failed.", {
      path: "/api/auth/login",
      method: "POST",
      status: 400,
    });
    expect(JSON.stringify(errorSpy.mock.calls)).not.toContain("super-secret");
    expect(JSON.stringify(errorSpy.mock.calls)).not.toContain("user@example.com");
  });

  it("does not log statuses the caller expects", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        mockResponse(
          { error: "No active Terrarium." },
          { ok: false, status: 404 },
        ),
      ),
    );
    const errorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    await expect(
      apiRequest("/api/terrariums/current", { expectedStatuses: [404] }),
    ).rejects.toMatchObject({ status: 404 });

    expect(errorSpy).not.toHaveBeenCalled();
  });

  it("does not log rate-limited responses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        mockResponse(
          { error: "Too many requests." },
          { ok: false, status: 429 },
        ),
      ),
    );
    const errorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    await expect(
      apiRequest("/api/auth/login", { method: "POST", body: {} }),
    ).rejects.toMatchObject({ status: 429 });

    expect(errorSpy).not.toHaveBeenCalled();
  });

  it("still logs unexpected server failures", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        mockResponse(
          { error: "Unable to load onboarding preferences." },
          { ok: false, status: 500 },
        ),
      ),
    );
    const errorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    await expect(
      apiRequest("/api/onboarding/preferences"),
    ).rejects.toMatchObject({ status: 500 });

    expect(errorSpy).toHaveBeenCalledWith("API request failed.", {
      path: "/api/onboarding/preferences",
      method: "GET",
      status: 500,
    });
  });

  it("times out hanging requests", async () => {
    vi.useFakeTimers();
    vi.stubGlobal(
      "fetch",
      vi.fn(
        (_url, { signal } = {}) =>
          new Promise((_resolve, reject) => {
            signal?.addEventListener("abort", () =>
              reject(new DOMException("Aborted", "AbortError")),
            );
          }),
      ),
    );

    const request = apiRequest("/slow", { timeoutMs: 1000 });
    const assertion = expect(request).rejects.toMatchObject({
      message: "Request timed out.",
      status: 0,
    });

    await vi.advanceTimersByTimeAsync(1000);
    await assertion;
  });

  it("notifies the unauthorized handler only for token-bearing 401 responses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        mockResponse(
          { error: "Authentication required." },
          { ok: false, status: 401 },
        ),
      ),
    );
    const errorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    const handler = vi.fn();
    const clearHandler = setUnauthorizedHandler(handler);

    await expect(
      apiRequest("/api/pomodoro/snapshot", { token: "expired" }),
    ).rejects.toThrow("Authentication required.");

    expect(handler).toHaveBeenCalledTimes(1);
    expect(errorSpy).not.toHaveBeenCalled();

    clearHandler();

    await expect(
      apiRequest("/api/pomodoro/snapshot", { token: "expired" }),
    ).rejects.toThrow("Authentication required.");

    expect(handler).toHaveBeenCalledTimes(1);
  });
});
