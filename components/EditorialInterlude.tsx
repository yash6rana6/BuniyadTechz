import Link from "next/link";
import { SceneImage } from "./SceneImage";
import type { SceneName } from "@/data/scene-slots";

type Interlude = {
  scene: SceneName;
  label: string;
  heading: string;
  body: string;
  href: string;
  cta: string;
};

export function EditorialInterlude({
  content,
  reverse = false,
}: {
  content: Interlude;
  reverse?: boolean;
}) {
  return (
    <section
      className={`editorial-interlude${reverse ? " editorial-interlude-reverse" : ""}`}
    >
      <SceneImage scene={content.scene} className="editorial-interlude-image" />
      <div className="editorial-interlude-copy">
        <span className="section-label">{content.label}</span>
        <h2>{content.heading}</h2>
        <p>{content.body}</p>
        <Link className="under-link" href={content.href}>
          {content.cta}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
