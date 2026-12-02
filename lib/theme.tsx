"use client";

import { useEffect, useState } from "react";
import { Moon, Sun, ALargeSmall } from "lucide-react";

export type Theme = "light" | "dark";
const KEY = "theme";

export function getTheme(): Theme {
  try {
    return localStorage.getItem(KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function applyTheme(t: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", t === "dark");
  root.style.colorScheme = t;
  try {
    localStorage.setItem(KEY, t);
  } catch {}
  window.dispatchEvent(new Event("theme-change"));
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const sync = () => setTheme(getTheme());
    sync();
    window.addEventListener("theme-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("theme-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={() => applyTheme(next)}
      aria-label={next === "dark" ? "Switch to dark mode" : "Switch to light mode"}
      aria-pressed={theme === "dark"}
      title={next === "dark" ? "Dark mode" : "Light mode"}
      data-testid="theme-toggle"
      className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition hover:bg-white/15 ${className}`}
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      <span className="hidden 2xl:inline">{theme === "dark" ? "Light" : "Dark"}</span>
    </button>
  );
}

const SIZE_KEY = "textSize";
export type TextSize = "normal" | "large";

export function getTextSize(): TextSize {
  try {
    return localStorage.getItem(SIZE_KEY) === "large" ? "large" : "normal";
  } catch {
    return "normal";
  }
}

export function applyTextSize(t: TextSize) {
  document.documentElement.style.fontSize = t === "large" ? "125%" : "";
  try {
    localStorage.setItem(SIZE_KEY, t);
  } catch {}
  window.dispatchEvent(new Event("textsize-change"));
}

export function TextSizeToggle({ className = "" }: { className?: string }) {
  const [size, setSize] = useState<TextSize>("normal");

  useEffect(() => {
    const sync = () => setSize(getTextSize());
    sync();
    window.addEventListener("textsize-change", sync);
    return () => window.removeEventListener("textsize-change", sync);
  }, []);

  const large = size === "large";

  return (
    <button
      type="button"
      onClick={() => applyTextSize(large ? "normal" : "large")}
      aria-label={large ? "Use normal text size" : "Use larger text"}
      aria-pressed={large}
      title={large ? "Normal text size" : "Larger text"}
      data-testid="textsize-toggle"
      className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition hover:bg-white/15 ${large ? "bg-white/20" : ""} ${className}`}
    >
      <ALargeSmall size={18} />
      <span className="hidden 2xl:inline">{large ? "Normal text" : "Larger text"}</span>
    </button>
  );
}
