import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Header } from "@/components/landing/header/Header";
import { LandingScripts } from "@/components/landing/LandingScripts";
import { en } from "@/content/landing/en";
import GuideHashScroll from "@/components/guide/GuideHashScroll";
import GuideShell from "@/components/guide/GuideShell";

export const metadata: Metadata = {
  title: {
    default: "Twiga Guide",
    template: "%s · Twiga Guide",
  },
  description:
    "Documentation for Twiga — the AI teaching companion Tanzanian educators use on WhatsApp.",
};

export default function GuideLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header t={en} home="/" />
      <GuideHashScroll />
      <GuideShell>{children}</GuideShell>
      <LandingScripts page="guide" />
    </>
  );
}
