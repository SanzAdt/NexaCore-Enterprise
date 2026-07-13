"use client";

import { useEffect, useState } from "react";
import { Logo } from "./logo";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-navy text-white">
      <div className="relative">
        <div className="network-pulse absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/40" />
        <div className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <Logo variant="light" />
        </div>
      </div>
    </div>
  );
}
