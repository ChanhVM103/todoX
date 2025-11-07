// Minimal API client using fetch to avoid extra dependencies
// Base URL can be overridden via VITE_API_BASE_URL (e.g., http://localhost:5001/api)

const API_BASE = (import.meta as any).env?.VITE_API_BASE_URL || "http://localhost:5001/api";

async function request(path: string, init: RequestInit = {}) {
  const url = `${API_BASE}${path}`;
  // Debugging: log URL and init (without sensitive headers)
  console.debug("API request:", url, {
    method: init.method,
    // do not print full headers for security, but show keys
    headers: init.headers ? Object.keys(init.headers as Record<string, unknown>) : undefined,
  });

  const res = await fetch(url, init);
  const text = await res.text();
  // Log response status and body for easier debugging of 400 errors
  if (!res.ok) {
    console.warn("API response error:", res.status, text);
  }
  const data = (() => {
    try { return JSON.parse(text); } catch { return text || null; }
  })();
  if (!res.ok) {
    const message = typeof data === "string" ? data : (data?.message || `Request failed: ${res.status}`);
    // include status on the thrown error for easier handling
    const err: any = new Error(message);
    err.status = res.status;
    throw err;
  }
  return data;
}

const api = {
  get: (path: string) => request(path, { method: "GET" }),
  post: (path: string, body?: unknown) =>
    request(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }),
  put: (path: string, body?: unknown) =>
    request(path, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    }),
  delete: (path: string) => request(path, { method: "DELETE" }),
};

export default api;
