import Link from "next/link";
import { site } from "@/data/site";
import { SceneImage } from "./SceneImage";

export function StudioStory() {
  return (
    <section className="studio-story">
      <div className="studio-story-copy">
        <span className="section-label">{site.studioStory.label}</span>
        <h2>{site.studioStory.heading}</h2>
        <p>{site.studioStory.body}</p>
        <Link
          className="story-button story-button-primary"
          href={site.studioStory.cta.href}
        >
          {site.studioStory.cta.label}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <SceneImage scene="studio" className="studio-story-art" />
    </section>
  );
}
