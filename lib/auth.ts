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
  if (typeof msg === "string" && msg) {
    // The auth server explains password rules in its own words; say them plainly
    // instead of hiding them behind a generic failure.
    if (/Passwords must/i.test(msg)) {
      const parts: string[] = [];
      if (/at least (\d+) characters/i.test(msg)) parts.push(`at least ${(msg.match(/at least (\d+) characters/i) || [])[1]} characters`);
      if (/uppercase/i.test(msg)) parts.push("a capital letter");
      if (/lowercase/i.test(msg)) parts.push("a lowercase letter");
      if (/digit|number/i.test(msg)) parts.push("a number");
      if (/non-alphanumeric|symbol/i.test(msg)) parts.push("a symbol");
      return `Use ${parts.join(", ").replace(/, ([^,]*)$/, " and $1")}.`;
    }
    if (/already (exists|registered|taken)/i.test(msg)) return "This email is already registered. Try signing in.";
    if (/invalid credentials|incorrect|wrong/i.test(msg)) return "Wrong email or password.";
    if (msg.length < 160 && !/ at |Exception|\\|\.cs/.test(msg)) return msg;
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

/**
 * Build a session from whatever the login response really contains.
 * remember = true keeps the session on this device for the next visit (localStorage).
 * Without it the session lasts only while the browser is open (sessionStorage).
 * The password itself is never stored anywhere.
 */
export function startSession(email: string, response: any, remember = false) {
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
  const keep = remember ? localStorage : sessionStorage;
  const other = remember ? sessionStorage : localStorage;
  keep.setItem(KEY, JSON.stringify(s));
  try { other.removeItem(KEY); } catch {}
  window.dispatchEvent(new Event("session-change"));
  return s;
}

export function getSession(): Session | null {
  try {
    const raw = localStorage.getItem(KEY) || sessionStorage.getItem(KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as Session;
    // The sign in stays until the visitor logs out. The server token may expire, but everything
    // the app shows (results, history, profile) lives in this browser, so we do not sign people
    // out when it does. A 401 from the API is what ends a session that is really over.
    return s;
  } catch { return null; }
}

/** True when the stored server token is past its expiry. The app keeps working either way. */
export function isTokenExpired(s: Session | null): boolean {
  if (!s?.expiresAt) return false;
  const raw = /Z$|[+-]\d\d:\d\d$/.test(s.expiresAt) ? s.expiresAt : s.expiresAt + "Z";
  const t = new Date(raw).getTime();
  return Number.isFinite(t) && t < Date.now();
}

export type Profile = { fullName?: string; email?: string; avatar?: string; avatarId?: string; savedAt?: string };
const PROFILE_KEY = "profile";

export function getProfile(): Profile {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}") as Profile;
  } catch {
    return {};
  }
}

export function saveProfile(p: Profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify({ ...p, savedAt: new Date().toISOString() }));
  window.dispatchEvent(new Event("session-change"));
}

export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "MW";
  return (parts[0][0] + (parts[1]?.[0] ?? "")).toUpperCase();
}

/** Read an image file into a small square data URL so it survives a reload. */
export function fileToAvatar(file: File, size = 256): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read that file"));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error("That file is not an image"));
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas not available"));
        const side = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function endSession() {
  localStorage.removeItem(KEY);
  sessionStorage.removeItem(KEY);
  window.dispatchEvent(new Event("session-change"));
}

/** A safe in-app path from ?next=, or the fallback. Never an outside address. */
export function nextPath(fallback = "/"): string {
  try {
    const n = new URLSearchParams(window.location.search).get("next");
    if (n && n.startsWith("/") && !n.startsWith("//")) return n;
  } catch {}
  return fallback;
}
