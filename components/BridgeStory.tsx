import Link from "next/link";
import { site } from "@/data/site";
import { visuals } from "@/data/visuals";
import { SceneImage } from "./SceneImage";

export function BridgeStory() {
  return (
    <section className="bridge-story">
      <SceneImage scene={visuals.bridgeScene} className="bridge-story-art" />
      <div className="bridge-story-copy">
        <span className="section-label">{site.bridge.label}</span>
        <h2>{site.bridge.heading}</h2>
        <p>{site.bridge.body}</p>
        <Link
          className="story-button story-button-primary"
          href={site.bridge.cta.href}
        >
          {site.bridge.cta.label}
          <span aria-hidden="true">&#8599;</span>
        </Link>
      </div>
    </section>
  );
}
