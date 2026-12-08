"use client";

import { useEffect } from "react";
import { installServicesMotion } from "./services-motion";

/** Enhance the server-rendered section without adding a layout wrapper. */
export function ServicesEntrance() {
  useEffect(() => {
    const section = document.getElementById("servicos");
    if (section) return installServicesMotion(section);
  }, []);

  return null;
}
