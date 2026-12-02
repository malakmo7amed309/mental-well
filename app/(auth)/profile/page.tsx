'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { Camera, Check, Trash2, UserRound } from 'lucide-react';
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
import { AVATARS, AvatarArt, isAvatarId } from '@/lib/avatars';
import { Button } from '@/components/ui/button';
import { useLang } from '@/lib/i18n';

/** Everything Mental Well saves in this browser. The account itself and the theme are not touched. */
const LOCAL_DATA_KEYS = [
  'answers', 'lastSavedAnswers', 'history', 'moodHistory', 'todayMood',
  'streak', 'lastVisit', 'visitedBreathing', 'visitedResources', 'lastBreathingMood', 'profile',
  'journal', 'journalDraft',
];

export default function ProfilePage() {
  const { t } = useLang();
  const [mounted, setMounted] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile>({});
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [avatar, setAvatar] = useState<string | undefined>(undefined);
  const [avatarId, setAvatarId] = useState<string | undefined>(undefined);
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
    setAvatar(p.avatar);
    setAvatarId(p.avatarId);
    setMounted(true);
  }, []);

  /** Photo and avatar changes are kept straight away, so the navbar circle updates at once. */
  const keepNow = (next: { avatar?: string; avatarId?: string }, note: string) => {
    const merged: Profile = {
      fullName: (name.trim() || profile.fullName || session?.name || ''),
      email: (email.trim() || profile.email || session?.email || ''),
      avatar: next.avatar,
      avatarId: next.avatarId,
    };
    saveProfile(merged);
    setProfile({ ...merged, savedAt: new Date().toISOString() });
    toast.success(note);
  };

  const onPick = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error(t("p.badImage"));
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await fileToAvatar(file);
      setAvatar(dataUrl);
      setAvatarId(undefined);
      keepNow({ avatar: dataUrl, avatarId: undefined }, t("p.photoSaved"));
    } catch {
      toast.error(t("p.badPhoto"));
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const pickAvatar = (id: string) => {
    setAvatarId(id);
    setAvatar(undefined);
    keepNow({ avatar: undefined, avatarId: id }, t("p.avatarSaved"));
  };

  const useInitials = () => {
    setAvatarId(undefined);
    setAvatar(undefined);
    keepNow({ avatar: undefined, avatarId: undefined }, t("p.showingInitials"));
  };

  const onSave = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = name.trim();
    if (clean.length < 2) {
      toast.error(t("p.needName"));
      return;
    }
    const merged: Profile = { fullName: clean, email: email.trim(), avatar, avatarId };
    saveProfile(merged);
    setProfile({ ...merged, savedAt: new Date().toISOString() });
    toast.success(t("p.profileSaved"));
  };

  const clearMyData = () => {
    LOCAL_DATA_KEYS.forEach((k) => localStorage.removeItem(k));
    setConfirmClear(false);
    setAvatar(undefined);
    setAvatarId(undefined);
    setName(session?.name || '');
    setProfile({});
    window.dispatchEvent(new Event('session-change'));
    toast.success(t("p.cleared"));
  };

  if (!mounted) return null;

  const displayName = name.trim() || session?.name || 'Guest';
  const hasFace = !!avatar || isAvatarId(avatarId);

  return (
    <div className="min-h-screen bg-[#f5f8f6] px-4 py-10">
      <div className="mx-auto max-w-3xl space-y-6">

        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-extrabold text-gray-800">{t("p.title")}</h1>
          {session && (
            <Button variant="outline" onClick={() => { endSession(); window.location.href = '/'; }}>{t("p.logout")}</Button>
          )}
        </div>

        {/* Identity */}
        <form onSubmit={onSave} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
            <div className="shrink-0" data-testid="profile-preview">
              {avatar ? (
                <img src={avatar} alt="Your profile photo" className="h-24 w-24 rounded-full object-cover ring-4 ring-[#2f7d6b]/15" />
              ) : isAvatarId(avatarId) ? (
                <AvatarArt id={avatarId} className="h-24 w-24 rounded-full ring-4 ring-[#2f7d6b]/10" />
              ) : displayName && displayName !== 'Guest' ? (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#2f7d6b]/12 text-2xl font-bold text-[#1f3a33] ring-4 ring-[#2f7d6b]/10">
                  {initialsOf(displayName)}
                </div>
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#2f7d6b]/12 text-[#1f3a33] ring-4 ring-[#2f7d6b]/10">
                  <UserRound size={34} />
                </div>
              )}
            </div>

            <div className="w-full space-y-2 text-center sm:text-left">
              <p className="text-xl font-bold text-gray-800">{displayName}</p>
              <p className="text-sm text-gray-500">
                {session ? session.email : t("p.notSigned")}
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-1 sm:justify-start">
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPick} />
                <Button type="button" variant="outline" onClick={() => fileRef.current?.click()} disabled={busy} className="gap-2">
                  <Camera size={16} /> {avatar ? t("p.change") : t("p.upload")}
                </Button>
                {hasFace && (
                  <Button type="button" variant="outline" onClick={useInitials} className="gap-2 border-red-200 text-red-600 hover:bg-red-50">
                    <Trash2 size={16} /> {t("p.useInitials")}
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Avatar picker */}
          <div className="mt-7">
            <p className="text-sm font-semibold text-[#276a5a]">{t("p.pickAvatar")}</p>
            <p className="mt-1 text-xs text-gray-400">{t("p.avatarHint")}</p>
            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
              {AVATARS.map((a) => {
                const active = !avatar && avatarId === a.id;
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => pickAvatar(a.id)}
                    aria-pressed={active}
                    aria-label={`${a.label} avatar`}
                    title={a.label}
                    className={`relative flex flex-col items-center gap-1 rounded-xl p-2 transition ${active ? 'bg-[#2f7d6b]/10 ring-2 ring-[#2f7d6b]' : 'hover:bg-gray-50 ring-1 ring-black/5'}`}
                  >
                    <AvatarArt id={a.id} className="h-12 w-12 rounded-full" />
                    <span className="text-[11px] font-medium text-gray-500">{a.label}</span>
                    {active && (
                      <span className="absolute right-1 top-1 grid h-4 w-4 place-items-center rounded-full bg-[#2f7d6b] text-white">
                        <Check size={10} strokeWidth={3} />
                      </span>
                    )}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={useInitials}
                aria-pressed={!hasFace}
                aria-label="Initials avatar"
                title="Initials"
                className={`relative flex flex-col items-center gap-1 rounded-xl p-2 transition ${!hasFace ? 'bg-[#2f7d6b]/10 ring-2 ring-[#2f7d6b]' : 'hover:bg-gray-50 ring-1 ring-black/5'}`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2f7d6b]/12 text-sm font-bold text-[#1f3a33]">
                  {initialsOf(displayName === 'Guest' ? 'Mental Well' : displayName)}
                </span>
                <span className="text-[11px] font-medium text-gray-500">{t("p.initials")}</span>
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="fullName" className="mb-1 block text-sm font-semibold text-[#276a5a]">{t("p.name")}</label>
              <input
                id="fullName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("p.namePh")}
                className="h-12 w-full rounded-xl border bg-white px-4 text-gray-800 outline-none focus:border-[#2f7d6b]"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-semibold text-[#276a5a]">{t("p.email")}</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-12 w-full rounded-xl border bg-white px-4 text-gray-800 outline-none focus:border-[#2f7d6b]"
              />
              <p className="mt-1 text-xs text-gray-400">{t("p.emailNote")}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={busy} className="h-11 rounded-xl bg-[#2f7d6b] px-6 font-semibold text-white hover:bg-[#457a60]">
              {t("p.save")}
            </Button>
            {profile.savedAt && <span className="text-xs text-gray-400">{t("p.savedOn")} {new Date(profile.savedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>}
          </div>
        </form>

        {!session && (
          <div className="rounded-2xl border border-[#2f7d6b]/20 bg-[#2f7d6b]/8 p-5 text-sm text-[#1f3a33]">
            <p className="font-semibold">{t("p.guestStrong")}</p>
            <p className="mt-1 text-[#3d5a4d]">
              {t("p.guestBody")}
              {' '}
              <Link href="/register" className="font-semibold underline underline-offset-4">{t("p.create")}</Link> {t("p.or")}
              {' '}
              <Link href="/login" className="font-semibold underline underline-offset-4">{t("p.signIn")}</Link>.
            </p>
          </div>
        )}

        {/* Your data */}
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-red-100">
          <h2 className="flex items-center gap-2 text-lg font-bold text-gray-800"><UserRound size={18} /> {t("p.dataTitle")}</h2>
          <p className="mt-2 text-sm text-gray-600">
            {t("p.dataBody")}
          </p>
          {confirmClear ? (
            <div role="alertdialog" aria-label="Confirm clear data" className="mt-4 flex flex-wrap items-center gap-3 rounded-xl bg-red-50 p-4">
              <span className="text-sm font-medium text-red-800">{t("p.confirm")}</span>
              <Button variant="outline" onClick={() => setConfirmClear(false)}>{t("p.cancel")}</Button>
              <Button className="bg-red-600 text-white hover:bg-red-700" onClick={clearMyData}>{t("p.yesDelete")}</Button>
            </div>
          ) : (
            <Button variant="outline" className="mt-4 border-red-300 text-red-700 hover:bg-red-50" onClick={() => setConfirmClear(true)}>
              {t("p.clear")}
            </Button>
          )}
        </div>

      </div>
    </div>
  );
}
