"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const currentYear = () => new Date().getFullYear();

/** The build year in the prerendered page, corrected in the browser. */
export function CopyrightYear({ buildYear }: { buildYear: number }) {
  return useSyncExternalStore(subscribe, currentYear, () => buildYear);
}
