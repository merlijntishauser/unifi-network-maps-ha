import { fetchWithAuth } from "../card/data/auth";

function okResponse(body: string): Response {
  return { ok: true, status: 200, text: () => Promise.resolve(body) } as unknown as Response;
}

describe("fetchWithAuth", () => {
  afterEach(() => {
    delete (globalThis as { fetch?: typeof fetch }).fetch;
  });

  it("sends the request through hass.fetchWithAuth so HA can refresh an expired token", async () => {
    const globalFetch = jest.fn();
    (globalThis as { fetch?: typeof fetch }).fetch = globalFetch;
    const hassFetch = jest.fn().mockResolvedValue(okResponse("<svg></svg>"));
    const controller = new AbortController();

    const result = await fetchWithAuth(
      "/api/unifi_network_map/entry/svg",
      "expired-token",
      controller.signal,
      (response) => response.text(),
      hassFetch,
    );

    expect(result).toEqual({ data: "<svg></svg>" });
    expect(hassFetch).toHaveBeenCalledWith("/api/unifi_network_map/entry/svg", {
      signal: controller.signal,
    });
    expect(globalFetch).not.toHaveBeenCalled();
  });

  it("reports an HTTP error returned through hass.fetchWithAuth", async () => {
    const hassFetch = jest.fn().mockResolvedValue({ ok: false, status: 401 } as Response);

    const result = await fetchWithAuth(
      "/api/unifi_network_map/entry/payload",
      "token",
      new AbortController().signal,
      (response) => response.json(),
      hassFetch,
    );

    expect(result).toEqual({ error: "HTTP 401" });
  });
});
