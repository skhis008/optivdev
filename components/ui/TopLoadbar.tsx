"use client";

import { useEffect, useState } from "react";

export function TopLoadbar() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDone(true), 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div aria-hidden className={`tm-loadbar ${done ? "done" : "run"}`}>
      <i />
    </div>
  );
}
