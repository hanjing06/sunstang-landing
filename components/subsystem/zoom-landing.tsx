"use client";

import { useEffect, useRef } from "react";
import { land } from "@/components/home/zoom-handoff";

/**
 * Put inside the subteam page's photo slot. When the page was opened from the home ring, the
 * full-screen photo shrinks into this slot; otherwise it renders nothing and does nothing.
 */
export default function ZoomLanding() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const slot = ref.current?.parentElement;
    if (slot) land(slot);
  }, []);
  return <span ref={ref} hidden />;
}
