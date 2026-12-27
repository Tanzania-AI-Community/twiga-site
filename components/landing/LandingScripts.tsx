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

/** Runs one section's behaviour. A failure is reported but does not stop the sections after it. */
function run(init: () => void, onFail?: () => void) {
  try {
    init();
  } catch (error) {
    reportError(error);
    onFail?.();
  }
}

/** Shows everything without motion: the layout for no script and for reduced motion. */
function showStill() {
  const html = document.documentElement;
  html.classList.remove("js");
  html.classList.add("rm");
}

/** Starts every section's behaviour, in the order the sections depend on. Renders nothing.
    Pages other than home (`gaps`) start only the shared behaviour: header, media, page scroll and reveals.
    The guide (`guide`) uses only the header. */
export function LandingScripts({ page = "home" }: { page?: "home" | "gaps" | "guide" }) {
  useEffect(() => {
    if (started) return;
    started = true;
    const html = document.documentElement;
    clearTimeout((window as { twigaFallback?: number }).twigaFallback);
    /* Started after the fallback in LandingDocument: the content already shows, so it stays still.
       The guide has no such fallback, so it is never marked. */
    if (page !== "guide" && !html.classList.contains("js")) html.classList.add("rm");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) html.classList.add("rm");
    const rm = html.classList.contains("rm");
    const home = page === "home";

    run(initHeader);
    if (page === "guide") {
      html.classList.add("past-hero");
      return;
    }
    run(initMedia);
    if (home) run(initFilm);
    run(initGrain);
    run(initPageScroll);
    if (home) run(initRailChapters);
    if (rm) html.classList.add("past-hero");
    else {
      if (home) run(initHero, showStill);
      run(initReveals, showStill);
    }
    if (!home) return;
    run(initConditions);
    run(initOffers, () => document.querySelector(".fx")?.classList.add("fx--in"));
    run(initTeam);
    run(initSupport);
    run(initRailDrop);
  }, [page]);
  return null;
}
