import { ArrowDown } from "lucide-react";
import { Action } from "@/components/common/Action";
import { CinematicSunriseBackground } from "./CinematicSunriseBackground";
import { HomeIntro } from "./HomeIntro";

export function HeroSection() {
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <CinematicSunriseBackground />
      <HomeIntro />
      <div className="shell hero-inner">
        <div className="hero-content">
          <h1 className="hero-reveal" id="hero-title">Software Development <span className="hero-emphasis">Studio</span></h1>
          <div className="hero-support">
            <p className="hero-description hero-reveal">ARKA Technospace designs and builds business websites, custom web applications and workflow automation.</p>
            <div className="hero-actions hero-reveal">
              <Action href="#discovery">Start a Project</Action>
              <Action href="#work" variant="text">Explore Our Work</Action>
            </div>
          </div>
        </div>
        <a href="#studio" className="hero-scroll"><span><ArrowDown size={15} strokeWidth={1.5} /></span> Explore the studio</a>
      </div>
    </section>
  </>;
}
