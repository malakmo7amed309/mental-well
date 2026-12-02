'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { Camera, Trash2, UserRound } from 'lucide-react';
import {
  getSession,
  getProfile,
  saveProfile,
  endSession,
  initialsOf,
  fileToAvatar,
  type Session,
  type Profile,
} from '@/lib/auth';
import { Button } from '@/components/ui/button';

/** Everything Mental Well saves in this browser. The account itself and the theme are not touched. */
const LOCAL_DATA_KEYS = [
  'answers', 'lastSavedAnswers', 'history', 'moodHistory', 'todayMood',
  'streak', 'lastVisit', 'visitedBreathing', 'visitedResources', 'lastBreathingMood', 'profile',
];

export default function ProfilePage() {
  const [mounted, setMounted] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile>({});
  const [name, setName] = useState('');
  const [about, setAbout] = useState('');
  const [email, setEmail] = useState('');
  const [avatar, setAvatar] = useState<string | undefined>(undefined);
  const [confirmClear, setConfirmClear] = useState(false);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const s = getSession();
    const p = getProfile();
    setSession(s);
    setProfile(p);
    setName(p.fullName || s?.name || '');
    setEmail(p.email || s?.email || '');
    setAbout(p.about || '');
    setAvatar(p.avatar);
    setMounted(true);
  }, []);

  const onPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please choose an image file.');
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await fileToAvatar(file);
      setAvatar(dataUrl);
      toast.success('Photo added. Press Save profile to keep it.');
    } catch {
      toast.error('That photo could not be read. Try a different one.');
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = name.trim();
    if (clean.length < 2) {
      toast.error('Please write your name (at least 2 letters).');
      return;
    }
    saveProfile({ fullName: clean, email: email.trim(), about: about.trim(), avatar });
    setProfile({ fullName: clean, email: email.trim(), about: about.trim(), avatar });
    toast.success('Profile saved on this device.');
  };

  const clearMyData = () => {
    LOCAL_DATA_KEYS.forEach((k) => localStorage.removeItem(k));
    setConfirmClear(false);
    setAvatar(undefined);
    setAbout('');
    setName(session?.name || '');
    setProfile({});
    toast.success('Your data on this device was cleared.');
  };

  if (!mounted) return null;

  const displayName = name.trim() || session?.name || 'Guest';

  return (
    <div className="min-h-screen bg-[#f5f8f6] px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-6">

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-extrabold text-gray-800">My profile</h1>
          {session && (
            <Button variant="outline" onClick={() => { endSession(); window.location.href = '/'; }}>Log out</Button>
          )}
        </div>

        {/* Identity */}
        <form onSubmit={onSave} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <div className="shrink-0">
              {avatar ? (
                <img src={avatar} alt="Your profile photo" className="h-24 w-24 rounded-full object-cover ring-4 ring-[#518D70]/15" />
              ) : displayName && displayName !== 'Guest' ? (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#518D70]/12 text-2xl font-bold text-[#2f6048] ring-4 ring-[#518D70]/10">
                  {initialsOf(displayName)}
                </div>
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#518D70]/12 text-[#2f6048] ring-4 ring-[#518D70]/10">
                  <UserRound size={34} />
                </div>
              )}
            </div>

            <div className="w-full space-y-2 text-center sm:text-left">
              <p className="text-xl font-bold text-gray-800">{displayName}</p>
              <p className="text-sm text-gray-500">
                {session ? session.email : 'Not signed in. This profile is saved in this browser only.'}
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1 sm:justify-start">
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPick} />
                <Button type="button" variant="outline" onClick={() => fileRef.current?.click()} disabled={busy} className="gap-2">
                  <Camera size={16} /> {avatar ? 'Change photo' : 'Add photo'}
                </Button>
                {avatar && (
                  <Button type="button" variant="outline" onClick={() => setAvatar(undefined)} className="gap-2 border-red-200 text-red-600 hover:bg-red-50">
                    <Trash2 size={16} /> Remove
                  </Button>
                )}
              </div>
              <p className="text-xs text-gray-400">A photo is optional. Without one we show your initials.</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="fullName" className="mb-1 block text-sm font-semibold text-[#518D70]">Name</label>
              <input
                id="fullName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="h-12 w-full rounded-xl border bg-white px-4 text-gray-800 outline-none focus:border-[#518D70]"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-semibold text-[#518D70]">Email</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-12 w-full rounded-xl border bg-white px-4 text-gray-800 outline-none focus:border-[#518D70]"
              />
              <p className="mt-1 text-xs text-gray-400">Only used to show on this page. Nothing is sent anywhere.</p>
            </div>

            <div>
              <label htmlFor="about" className="mb-1 block text-sm font-semibold text-[#518D70]">About you</label>
              <textarea
                id="about"
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                rows={4}
                maxLength={400}
                placeholder="A sentence or two about yourself. What helps you, what you are working on."
                className="w-full rounded-xl border bg-white p-4 text-gray-800 outline-none focus:border-[#518D70]"
              />
              <p className="mt-1 text-right text-xs text-gray-400">{about.length}/400</p>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={busy} className="h-11 rounded-xl bg-[#518D70] px-6 font-semibold text-white hover:bg-[#457a60]">
              Save profile
            </Button>
            {profile.savedAt && <span className="text-xs text-gray-400">Saved {new Date(profile.savedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>}
          </div>
        </form>

        {!session && (
          <div className="rounded-2xl border border-[#518D70]/20 bg-[#518D70]/8 p-5 text-sm text-[#2f6048]">
            <p className="font-semibold">Browsing without an account is fine.</p>
            <p className="mt-1 text-[#3d5a4d]">
              Everything in Mental Well works without signing in. An account is only useful if you want your name on the report.
              {' '}
              <Link href="/register" className="font-semibold underline underline-offset-4">Create one</Link> or
              {' '}
              <Link href="/login" className="font-semibold underline underline-offset-4">sign in</Link>.
            </p>
          </div>
        )}

        {/* Your data */}
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-red-100">
          <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800"><UserRound size={18} /> Your data on this device</h2>
          <p className="mt-2 text-sm text-gray-600">
            Mental Well keeps your answers, results, mood check-ins, streak and profile photo in this browser only.
            Clearing deletes all of it from this device and cannot be undone. Your account stays.
          </p>
          {confirmClear ? (
            <div role="alertdialog" aria-label="Confirm clear data" className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-red-50 p-4">
              <span className="text-sm font-medium text-red-800">Delete all saved results, check-ins and profile details?</span>
              <Button variant="outline" onClick={() => setConfirmClear(false)}>Cancel</Button>
              <Button className="bg-red-600 text-white hover:bg-red-700" onClick={clearMyData}>Yes, delete</Button>
            </div>
          ) : (
            <Button variant="outline" className="mt-4 border-red-300 text-red-700 hover:bg-red-50" onClick={() => setConfirmClear(true)}>
              Clear my data
            </Button>
          )}
        </div>

      </div>
    </div>
  );
}
