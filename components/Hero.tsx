import Link from "next/link";
import { site } from "@/data/site";
import { ui } from "@/data/ui";
import { resolveScene } from "@/data/scene-slots";

export function Hero() {
  const scene = resolveScene("home-hero");
  return (
    <section
      id="home"
      className="story-hero"
      aria-label={scene.alt}
      style={{ "--hero-day": `url('${scene.day}')`, "--hero-night": `url('${scene.night}')` } as React.CSSProperties}
    >
      <div className="story-hero-scene" aria-hidden="true" />
      <div className="story-hero-content">
        <span className="story-eyebrow">
          <i />
          {site.hero.kicker}
        </span>
        <h1>
          {site.hero.lineOne}
          <br />
          <em>{site.hero.lineTwo}</em>
        </h1>
        <p>{site.hero.description}</p>
        <div className="story-hero-actions">
          <Link
            className="story-button story-button-primary"
            href={site.hero.primary.href}
          >
            {site.hero.primary.label}
            <span aria-hidden="true">↗</span>
          </Link>
          <Link
            className="story-button story-button-secondary"
            href={site.hero.secondary.href}
          >
            {site.hero.secondary.label}
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
      <div className="story-hero-bottom">
        <span>{ui.scroll}</span>
        <span>{site.hero.visual.note}</span>
        <span>{site.hero.index}</span>
      </div>
    </section>
  );
}
