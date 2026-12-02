"use client";

import { renderToStaticMarkup } from "react-dom/server";
import { initialsOf } from "./auth";

/**
 * A small set of hand-drawn avatars, all in the same style: one soft circle,
 * one small motif on top, two eyes and a gentle smile. Flat colour only, so
 * they stay crisp from 24px in the navbar to 96px on the profile page.
 */
export type AvatarId =
  | "leaf" | "sun" | "moon" | "cloud" | "flower" | "wave" | "hill" | "star";

export const AVATARS: { id: AvatarId; label: string; bg: string }[] = [
  { id: "leaf", label: "Leaf", bg: "#DCEBDD" },
  { id: "sun", label: "Sun", bg: "#FBE6C7" },
  { id: "moon", label: "Moon", bg: "#E4E1F3" },
  { id: "cloud", label: "Cloud", bg: "#DCE8F2" },
  { id: "flower", label: "Flower", bg: "#F8DEE3" },
  { id: "wave", label: "Wave", bg: "#D7EAE7" },
  { id: "hill", label: "Hill", bg: "#F4E2D8" },
  { id: "star", label: "Star", bg: "#EAE3F2" },
];

const INK = "#3F4A45";
const BLUSH = "#E4A08F";

function Face({ closed = false }: { closed?: boolean }) {
  return (
    <g>
      {closed ? (
        <>
          <path d="M34 50 q4 -5 8 0" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M54 50 q4 -5 8 0" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="38" cy="49" r="2.7" fill={INK} />
          <circle cx="58" cy="49" r="2.7" fill={INK} />
        </>
      )}
      <path d="M42 59 q6 6 12 0" stroke={INK} strokeWidth="2.3" fill="none" strokeLinecap="round" />
      <ellipse cx="31" cy="57" rx="4.5" ry="2.8" fill={BLUSH} opacity="0.35" />
      <ellipse cx="65" cy="57" rx="4.5" ry="2.8" fill={BLUSH} opacity="0.35" />
    </g>
  );
}

function Motif({ id }: { id: AvatarId }) {
  switch (id) {
    case "leaf":
      return (
        <g>
          <path d="M48 26 q-11 2 -11 12 q0 6 11 6 q11 0 11 -6 q0 -10 -11 -12z" fill="#6FA98A" />
          <path d="M48 26 v18" stroke="#4C7F63" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      );
    case "sun":
      return (
        <g stroke="#E2A45B" strokeWidth="2.6" strokeLinecap="round">
          <circle cx="48" cy="30" r="8" fill="#F3C27C" stroke="none" />
          <path d="M48 15v-4M61 19l3-3M35 19l-3-3M66 30h4M30 30h-4" />
        </g>
      );
    case "moon":
      return <path d="M53 18 a13 13 0 1 0 9 21 a10 10 0 1 1 -9 -21z" fill="#8E82C4" />;
    case "cloud":
      return (
        <g fill="#9CBFD8">
          <circle cx="40" cy="30" r="8" />
          <circle cx="52" cy="27" r="9.5" />
          <circle cx="61" cy="32" r="6.5" />
          <rect x="36" y="30" width="28" height="8" rx="4" />
        </g>
      );
    case "flower":
      return (
        <g fill="#E093A6">
          <circle cx="48" cy="21" r="6" />
          <circle cx="39" cy="27" r="6" />
          <circle cx="57" cy="27" r="6" />
          <circle cx="43" cy="35" r="6" />
          <circle cx="53" cy="35" r="6" />
          <circle cx="48" cy="28" r="4.2" fill="#F6E7C9" />
        </g>
      );
    case "wave":
      return (
        <g>
          <path d="M30 36 q7 -12 14 -4 q7 8 14 -4 q6 -10 12 -2" stroke="#5EA79D" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M30 28 q7 -10 14 -3 q7 7 14 -3 q6 -8 12 -1" stroke="#8AC4BB" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      );
    case "hill":
      return (
        <g>
          <path d="M28 40 L44 18 L60 40 Z" fill="#C98261" />
          <path d="M44 18 L51 40 L37 40 Z" fill="#DDA184" opacity="0.75" />
          <circle cx="62" cy="24" r="4.5" fill="#E8B77A" />
        </g>
      );
    case "star":
      return (
        <path d="M48 16 l4.6 10.2 11 1.2 -8.2 7.4 2.3 10.9 -9.7 -5.4 -9.7 5.4 2.3 -10.9 -8.2 -7.4 11 -1.2z" fill="#9C86C9" />
      );
  }
}

export function AvatarArt({ id, className = "" }: { id: AvatarId; className?: string }) {
  const bg = AVATARS.find((a) => a.id === id)?.bg ?? "#DCEBDD";
  const closed = id === "moon" || id === "wave";
  return (
    <svg viewBox="0 0 96 96" role="img" aria-hidden="true" className={className} data-avatar-id={id}>
      <circle cx="48" cy="48" r="48" fill={bg} />
      <Motif id={id} />
      <Face closed={closed} />
    </svg>
  );
}

export function isAvatarId(v?: string): v is AvatarId {
  return !!v && AVATARS.some((a) => a.id === v);
}

/** Photo first, then the chosen avatar, then initials. Used by the navbar and the profile page. */
export function AvatarView({
  photo,
  avatarId,
  name,
  className = "h-6 w-6",
}: {
  photo?: string;
  avatarId?: string;
  name: string;
  className?: string;
}) {
  if (photo) {
    return <img src={photo} alt="" className={`${className} rounded-full object-cover`} />;
  }
  if (isAvatarId(avatarId)) {
    return <AvatarArt id={avatarId} className={`${className} rounded-full`} />;
  }
  return (
    <span
      className={`${className} flex items-center justify-center rounded-full bg-white/25 text-[10px] font-bold`}
    >
      {initialsOf(name)}
    </span>
  );
}

/** A round PNG of the photo or avatar, for the PDF. Resolves null when there is neither. */
export function avatarToPng(photo?: string, avatarId?: string, name = ""): Promise<string | null> {
  return new Promise((resolve) => {
    const size = 256;
    const finish = (src: string | null, fallbackInitials: boolean) => {
      const canvas = document.createElement("canvas");
      canvas.width = size; canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(null);
      ctx.beginPath(); ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2); ctx.closePath(); ctx.clip();
      if (!src) {
        if (!fallbackInitials) return resolve(null);
        ctx.fillStyle = "#DCEBDD"; ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = "#1f3a33"; ctx.font = "bold 96px Helvetica, Arial, sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(initialsOf(name), size / 2, size / 2 + 6);
        return resolve(canvas.toDataURL("image/png"));
      }
      const img = new window.Image();
      img.onload = () => { ctx.drawImage(img, 0, 0, size, size); resolve(canvas.toDataURL("image/png")); };
      img.onerror = () => resolve(null);
      img.src = src;
    };
    if (photo) return finish(photo, false);
    if (isAvatarId(avatarId)) {
      const svg = renderToStaticMarkup(<AvatarArt id={avatarId} />).replace("<svg ", `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" `);
      return finish("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg), false);
    }
    return finish(null, !!name);
  });
}
