"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { findGuideVideo } from "@/remotion/registry";
import GuideSidebar from "./GuideSidebar";
import GuideToc from "./GuideToc";
import GuideBreadcrumbs from "./GuideBreadcrumbs";
import GuidePager from "./GuidePager";
import GuideVideoProvider from "./GuideVideoProvider";
import GuideVideoStage from "./GuideVideoStage";
import GuideVideoChapters from "./GuideVideoChapters";
import { guideColumn } from "./layout";

export default function GuideShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const video = findGuideVideo(pathname);

  // Every guide page opens on its video, so a new page always starts from the
  // top rather than wherever the last one was left.
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  // Lock the page behind the drawer and allow Escape to dismiss it.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <div className="guide-shell min-h-screen bg-sky text-pencil">
      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[90] lg:hidden",
          menuOpen ? "visible" : "invisible",
        )}
        aria-hidden={!menuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={cn(
            "absolute inset-0 bg-pencil/40 transition-opacity duration-200",
            menuOpen ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Guide navigation"
          className={cn(
            "absolute inset-y-0 left-0 flex w-[86%] max-w-80 flex-col border-r border-line bg-sky transition-transform duration-200 ease-out",
            menuOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-4">
            <span className="font-sans text-lg font-semibold tracking-tight text-evergreen">
              Guide
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close guide navigation"
              className="flex size-9 items-center justify-center rounded-md text-pencil-85 transition-colors hover:bg-evergreen-4 hover:text-evergreen"
            >
              <X className="size-5" strokeWidth={1.75} />
            </button>
          </div>
          <div className="min-h-0 flex-1">
            {menuOpen ? (
              <GuideSidebar onNavigate={() => setMenuOpen(false)} />
            ) : null}
          </div>
        </div>
      </div>

      <GuideVideoProvider video={video}>
        <div className="mx-auto flex max-w-[1600px] items-start">
          {/* Desktop sidebar, held below the fixed site header. */}
          <aside className="sticky top-[var(--guide-header-h)] hidden h-[calc(100vh-var(--guide-header-h))] w-[17rem] shrink-0 border-r border-line lg:block">
            <GuideSidebar />
          </aside>

          {/* The video sits flush at the top of <main> and spans its full
              width; the document proper starts below it, in the reading
              column. */}
          <main className="min-w-0 flex-1 border-line bg-white xl:border-r">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open guide navigation"
              aria-expanded={menuOpen}
              className="flex w-full items-center gap-2.5 border-y border-line px-4 py-3 text-sm font-semibold text-evergreen transition-colors hover:bg-evergreen-4 sm:px-6 lg:hidden"
            >
              <Menu className="size-5" strokeWidth={1.75} />
              Guide pages
            </button>
            <GuideVideoStage />
            <div className={cn(guideColumn, "py-9 sm:py-12")}>
              <GuideBreadcrumbs />
              <article id="guide-article" className="guide-prose">
                {children}
              </article>
              <GuidePager />
            </div>
          </main>

          {/* Video segments where there is a video, page headings otherwise */}
          {/* No horizontal padding: the rail's rows carry their own, so the
              active row's highlight can run the full width of the column
              instead of stopping short of it. */}
          <aside className="sticky top-[var(--guide-header-h)] hidden h-[calc(100vh-var(--guide-header-h))] w-[17rem] shrink-0 overflow-y-auto pb-10 pt-4 xl:block">
            {video ? <GuideVideoChapters /> : <GuideToc />}
          </aside>
        </div>
      </GuideVideoProvider>
    </div>
  );
}
