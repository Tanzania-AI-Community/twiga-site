"use client";

import { useEffect } from "react";

import { initSupport } from "./close/behaviour";
import { initConditions } from "./conditions/behaviour";
import { initFilm } from "./film/behaviour";
import { initHeader } from "./header/behaviour";
import { initHero } from "./hero/behaviour";
import { initOffers } from "./offers/behaviour";
import { initRailChapters, initRailDrop } from "./rail/behaviour";
import { initGrain, initMedia } from "./shared/media";
import { initPageScroll, initReveals } from "./shared/page";
import { initTeam } from "./team/behaviour";

/* Behaviour reads and changes the rendered markup directly, so it must start once per page load,
   even when React mounts effects twice in development. */
let started = false;

/** Starts every section's behaviour, in the order the sections depend on. Renders nothing.
    Pages other than home (`gaps`) start only the shared behaviour: header, media, page scroll and reveals.
    The guide (`guide`) uses only the header. */
export function LandingScripts({ page = "home" }: { page?: "home" | "gaps" | "guide" }) {
  useEffect(() => {
    if (started) return;
    started = true;
    const html = document.documentElement;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) html.classList.add("rm");
    const rm = html.classList.contains("rm");
    const home = page === "home";

    initHeader();
    if (page === "guide") {
      html.classList.add("past-hero");
      return;
    }
    initMedia();
    if (home) initFilm();
    initGrain();
    initPageScroll();
    if (home) initRailChapters();
    if (rm) html.classList.add("past-hero");
    else {
      if (home) initHero();
      initReveals();
    }
    if (!home) return;
    initConditions();
    initOffers();
    initTeam();
    initSupport();
    initRailDrop();
  }, [page]);
  return null;
}
