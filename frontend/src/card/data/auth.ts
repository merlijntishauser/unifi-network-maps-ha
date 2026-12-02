export type AuthFetchResult<T> = { data: T } | { error: string } | { aborted: true };

// Sentinel error shared with the card: auth recovery compares against this
// exact value, so it must never be reworded in one place only.
export const MISSING_AUTH_ERROR = "Missing auth token";

// Home Assistant's own authenticated fetch (`hass.fetchWithAuth`). It refreshes
// an expired access token before sending, which a raw `fetch` with the cached
// token cannot do: HA only refreshes tokens on demand, so a long-open tab can
// hold an expired token while its websocket stays connected.
export type HassFetch = (path: string, init?: RequestInit) => Promise<Response>;

export async function fetchWithAuth<T>(
  url: string,
  token: string | undefined,
  signal: AbortSignal,
  parseResponse: (response: Response) => Promise<T>,
  hassFetch?: HassFetch,
): Promise<AuthFetchResult<T>> {
  if (!token) {
    return { error: MISSING_AUTH_ERROR };
  }
  try {
    const response = await sendAuthenticated(url, token, signal, hassFetch);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return { data: await parseResponse(response) };
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      return { aborted: true };
    }
    const message = err instanceof Error ? err.message : String(err);
    return { error: message };
  }
}

function sendAuthenticated(
  url: string,
  token: string,
  signal: AbortSignal,
  hassFetch?: HassFetch,
): Promise<Response> {
  if (hassFetch) {
    return hassFetch(url, { signal });
  }
  return fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    signal,
  });
}
