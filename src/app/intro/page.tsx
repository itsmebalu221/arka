import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Film } from "./Film";

export const metadata: Metadata = {
  title: "Birth of the Sun",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default async function IntroPage() {
  const request = await headers();
  const still = request.get("sec-ch-prefers-reduced-motion") === "reduce";
  return (
    <div id="arka-film">
      <Film still={still} />
      <noscript>
        <meta httpEquiv="refresh" content="1;url=/" />
        <div className="film-hold" />
      </noscript>
    </div>
  );
}
