export const API = "https://mentallwell.runasp.net/api/auth";
const KEY = "session";

export type Session = { email: string; name: string; token?: string; id?: string; expiresAt?: string; loggedInAt: string };
export type ApiResult = { ok: boolean; status: number; data: any; error?: string };

/** Turn any server reply into one short, friendly sentence. Never shows stack traces. */
function friendly(status: number, body: any, fallback: string): string {
  if (status === 0) return "Cannot reach the server. Check your internet connection and try again.";
  const errs = body && typeof body === "object" ? body.errors : null;
  if (errs && typeof errs === "object") {
    const first = Object.values(errs).flat()[0];
    if (typeof first === "string") return first.replace(/The (\w+) field is required\./, "$1 is required.");
  }
  const msg = body && typeof body === "object" ? (body.message || body.Message || "") : "";
  if (typeof msg === "string" && msg && msg.length < 120 && !/ at |Exception|\\|\.cs/.test(msg)) {
    if (/invalid credentials|incorrect|wrong/i.test(msg)) return "Wrong email or password.";
    return msg;
  }
  if (status === 401 || status === 403) return "Wrong email or password.";
  if (status === 409) return "This email is already registered. Try signing in.";
  if (status >= 500) return fallback;
  return "Something went wrong. Please try again.";
}

export async function apiPost(path: string, payload: unknown, fallback: string): Promise<ApiResult> {
  try {
    const res = await fetch(`${API}/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    let data: any = null;
    try { data = await res.json(); } catch { data = null; }
    if (res.ok) return { ok: true, status: res.status, data };
    return { ok: false, status: res.status, data: null, error: friendly(res.status, data, fallback) };
  } catch {
    return { ok: false, status: 0, data: null, error: friendly(0, null, fallback) };
  }
}

function dig(obj: any, keys: string[]): string | undefined {
  if (!obj || typeof obj !== "object") return undefined;
  for (const k of keys) {
    for (const key of Object.keys(obj)) {
      if (key.toLowerCase() === k.toLowerCase() && typeof obj[key] === "string" && obj[key]) return obj[key];
    }
  }
  for (const v of Object.values(obj)) {
    if (v && typeof v === "object") { const r = dig(v, keys); if (r) return r; }
  }
  return undefined;
}

/** Build a session from whatever the login response really contains. */
export function startSession(email: string, response: any) {
  const name = dig(response, ["fullName", "name", "userName", "username", "displayName"]) || email.split("@")[0];
  const token = dig(response, ["token", "accessToken", "access_token", "jwt", "jwtToken"]);
  const s: Session = {
    email: dig(response, ["email"]) || email,
    name,
    token,
    id: dig(response, ["id", "userId"]),
    expiresAt: dig(response, ["expiration", "expiresAt", "expires"]),
    loggedInAt: new Date().toISOString(),
  };
  localStorage.setItem(KEY, JSON.stringify(s));
  window.dispatchEvent(new Event("session-change"));
  return s;
}

export function getSession(): Session | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Session;
    // The server token lasts one hour. After that the session is over.
    if (s.expiresAt && new Date(s.expiresAt.endsWith("Z") || /[+-]\d\d:\d\d$/.test(s.expiresAt) ? s.expiresAt : s.expiresAt + "Z").getTime() < Date.now()) {
      localStorage.removeItem(KEY);
      return null;
    }
    return s;
  } catch { return null; }
}

export function endSession() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new Event("session-change"));
}
