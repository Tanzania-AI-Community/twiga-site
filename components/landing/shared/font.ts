import localFont from "next/font/local";

/** Lexend, the brand typeface, for every page in the new design. */
export const lexend = localFont({
  src: "../../../styles/landing/fonts/lexend.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-lexend",
});
