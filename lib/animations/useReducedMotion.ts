"use client";

import { useEffect, useState } from "react";

export function useReducedMotion() {
  // Must start `false` on both server and client: the server can't know
  // the visitor's OS preference, so reading it during the client's first
  // render (e.g. via a lazy initializer) would desync from the
  // server-rendered markup and break hydration.
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Sync the real value once mounted; this only runs on the client, so
    // it can't cause a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduced(query.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setReduced(event.matches);
    };

    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  return reduced;
}
