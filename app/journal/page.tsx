"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Lock, NotebookPen, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const KEY = "journal";
const DRAFT_KEY = "journalDraft";
const MAX = 5000;

const MOODS = [
  { label: "Great", emoji: "😊" },
  { label: "Good", emoji: "🙂" },
  { label: "Okay", emoji: "😐" },
  { label: "Bad", emoji: "☹️" },
  { label: "Very bad", emoji: "😞" },
];

type Entry = { id: string; at: string; text: string; mood?: string };

function read(): Entry[] {
  try {
    const raw = localStorage.getItem(KEY);
    const list = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(list)) return [];
    return list.filter((e: any) => e && typeof e.text === "string" && typeof e.at === "string");
  } catch {
    return [];
  }
}

function write(list: Entry[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage full or blocked: nothing else to do */
  }
}

function when(iso: string) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const day = d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return `${day}, ${time}`;
}

export default function JournalPage() {
  const [mounted, setMounted] = useState(false);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [text, setText] = useState("");
  const [mood, setMood] = useState<string | undefined>(undefined);
  const [confirmId, setConfirmId] = useState<string | null>(null);

  useEffect(() => {
    setEntries(read());
    try {
      setText(localStorage.getItem(DRAFT_KEY) || "");
    } catch {
      setText("");
    }
    setMounted(true);
  }, []);

  /** The draft is kept as you type, so a half-written entry survives a refresh. */
  const onText = (v: string) => {
    const next = v.slice(0, MAX);
    setText(next);
    try {
      localStorage.setItem(DRAFT_KEY, next);
    } catch {
      /* ignore */
    }
  };

  const save = () => {
    const clean = text.trim();
    if (!clean) {
      toast.error("Write something first, even one line.");
      return;
    }
    const entry: Entry = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, at: new Date().toISOString(), text: clean, mood };
    const next = [entry, ...entries];
    setEntries(next);
    write(next);
    setText("");
    setMood(undefined);
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* ignore */
    }
    toast.success("Saved in this browser.");
  };

  const remove = (id: string) => {
    const next = entries.filter((e) => e.id !== id);
    setEntries(next);
    write(next);
    setConfirmId(null);
    toast.success("Entry deleted.");
  };

  const countLine = useMemo(() => {
    if (entries.length === 0) return "Nothing written yet";
    if (entries.length === 1) return "1 entry on this device";
    return `${entries.length} entries on this device`;
  }, [entries.length]);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#f5f8f6] px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-800">Private journal</h1>
          <p className="mt-2 text-sm text-gray-600">
            A place to put the day down in your own words. Nothing here is scored, and nothing is shared.
          </p>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-[#2f7d6b]/20 bg-[#2f7d6b]/8 p-4 text-sm text-[#1f3a33]">
          <Lock size={16} className="mt-0.5 shrink-0" />
          <p>
            <span className="font-semibold">Only this device holds it.</span>{" "}
            Your entries stay in this browser. They are never sent to a server, never shown in your report, and never seen by anyone else.
            Clearing your data on the profile page deletes them.
          </p>
        </div>

        {/* Composer */}
        <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-6">
          <label htmlFor="entry" className="mb-2 block text-sm font-semibold text-[#276a5a]">
            How was today?
          </label>
          <textarea
            id="entry"
            data-testid="journal-input"
            value={text}
            onChange={(e) => onText(e.target.value)}
            rows={5}
            maxLength={MAX}
            placeholder="Start anywhere. No one else will read it."
            className="w-full resize-y rounded-xl border bg-white px-4 py-3 text-[15px] leading-relaxed text-gray-800 outline-none focus:border-[#2f7d6b]"
          />

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-gray-500">Mood, if you want to tag it</span>
            {MOODS.map((m) => {
              const active = mood === m.label;
              return (
                <button
                  key={m.label}
                  type="button"
                  onClick={() => setMood(active ? undefined : m.label)}
                  aria-pressed={active}
                  data-testid={`journal-mood-${m.label.toLowerCase().replace(" ", "-")}`}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    active ? "bg-[#2f7d6b] text-white ring-2 ring-[#2f7d6b]" : "bg-gray-100 text-gray-600 ring-1 ring-black/5 hover:bg-gray-50"
                  }`}
                >
                  <span aria-hidden>{m.emoji}</span> {m.label}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-gray-400">{text.length > 4000 ? `${text.length} / ${MAX}` : countLine}</span>
            <Button
              onClick={save}
              data-testid="journal-save"
              className="h-11 rounded-xl bg-[#2f7d6b] px-6 font-semibold text-white hover:bg-[#457a60]"
            >
              <NotebookPen size={16} className="mr-2" /> Save entry
            </Button>
          </div>
        </div>

        {/* Entries */}
        <div className="space-y-3">
          {entries.length === 0 ? (
            <div data-testid="journal-empty" className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5">
              <p className="text-sm font-semibold text-gray-700">Your journal is empty.</p>
              <p className="mt-1 text-sm text-gray-500">
                One honest line is enough to start. Writing about a hard day tends to make it sit a little easier.
              </p>
            </div>
          ) : (
            entries.map((e) => (
              <article key={e.id} data-testid="journal-entry" className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-gray-500">{when(e.at)}</span>
                    {e.mood && (
                      <span className="rounded-full bg-[#2f7d6b]/10 px-2 py-0.5 text-xs font-semibold text-[#1f3a33]">
                        {MOODS.find((m) => m.label === e.mood)?.emoji} {e.mood}
                      </span>
                    )}
                  </div>
                  {confirmId === e.id ? (
                    <span className="flex items-center gap-2">
                      <span className="text-xs font-medium text-red-800">Delete this entry?</span>
                      <Button variant="outline" className="h-8 px-3 text-xs" onClick={() => setConfirmId(null)}>
                        Cancel
                      </Button>
                      <Button
                        data-testid="journal-delete-confirm"
                        className="h-8 bg-red-600 px-3 text-xs text-white hover:bg-red-700"
                        onClick={() => remove(e.id)}
                      >
                        Yes, delete
                      </Button>
                    </span>
                  ) : (
                    <button
                      type="button"
                      data-testid="journal-delete"
                      onClick={() => setConfirmId(e.id)}
                      aria-label="Delete this entry"
                      className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
                <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed text-gray-700">{e.text}</p>
              </article>
            ))
          )}
        </div>

        <p className="pb-4 text-center text-xs text-gray-400">
          Want to see how this week has been? <Link href="/dashboard" className="font-semibold text-[#2f7d6b] underline underline-offset-4">Open the dashboard</Link>.
        </p>
      </div>
    </div>
  );
}
