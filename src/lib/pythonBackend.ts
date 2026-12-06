/**
 * DAK 360 — Python Backend (FastAPI on Render) Bridge
 *
 * Connects Next.js to the high-performance Python FastAPI service
 * when PYTHON_BACKEND_URL is set (e.g., in Render full-stack deployment
 * or local Docker compose). If unreachable, gracefully degrades.
 */

export function getPythonBackendUrl(): string | null {
  const url = process.env.PYTHON_BACKEND_URL?.trim();
  return url || null;
}

export async function checkPythonBackendHealth(): Promise<{
  connected: boolean;
  url: string | null;
  status?: string;
  pythonVersion?: string;
  error?: string;
}> {
  const backendUrl = getPythonBackendUrl();
  if (!backendUrl) {
    return { connected: false, url: null, status: "unconfigured" };
  }

  try {
    const res = await fetch(`${backendUrl}/health`, {
      signal: AbortSignal.timeout(4000),
      cache: "no-store",
    });
    if (res.ok) {
      const data = await res.json();
      return {
        connected: true,
        url: backendUrl,
        status: data.status || "ok",
        pythonVersion: typeof data.python_version === "string" ? data.python_version : undefined,
      };
    }
    return { connected: false, url: backendUrl, error: `HTTP ${res.status}` };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Connection failed";
    return { connected: false, url: backendUrl, error: msg };
  }
}
