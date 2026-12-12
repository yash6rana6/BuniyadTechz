import type { textInterludes } from "@/data/text-interludes";

type Content = (typeof textInterludes)[keyof typeof textInterludes];

export function TextInterlude({ content, id }: { content: Content; id: string }) {
  return (
    <section className="text-interlude" aria-labelledby={id}>
      <div className="text-interlude-inner">
        <div className="text-interlude-heading">
          <span className="section-label">{content.label}</span>
          <h2 id={id}>{content.heading}</h2>
          <p>{content.body}</p>
        </div>
        <div className="text-interlude-points">
          {content.points.map((point) => (
            <article key={point.number}>
              <span>{point.number}</span>
              <h3>{point.title}</h3>
              <p>{point.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
