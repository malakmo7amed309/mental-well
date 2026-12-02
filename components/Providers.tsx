"use client";

import { MotionConfig } from "framer-motion";
import { MomentButton } from "./MomentButton";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="page-in">{children}</div>
      <MomentButton />
    </MotionConfig>
  );
}
