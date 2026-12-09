import { ArrowDown } from "lucide-react";
import { Action } from "@/components/common/Action";
import { CinematicSunriseBackground } from "./CinematicSunriseBackground";

export function HeroSection() {
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <CinematicSunriseBackground />
      <div className="shell hero-inner">
        <div className="hero-content">
          <h1 className="hero-reveal" id="hero-title">Ideas deserve to become <span className="hero-emphasis">something extraordinary.</span></h1>
          <div className="hero-support">
            <p className="hero-description hero-reveal">We design and develop digital experiences, intelligent applications and technology that move businesses forward.</p>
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
