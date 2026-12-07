import type { Metadata } from "next";
import Home from "@/app/(home)/page";

export const metadata: Metadata = {
  title: "Presença digital — Revisão estática | AMSAF",
  robots: { index: false, follow: false },
};

export default function PresenceExperiment() {
  return <Home />;
}
