import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { pages } from "@/data/pages";
import { site } from "@/data/site";
import { articles, projects } from "@/data/editorial";
import {
  articleDetails,
  pageExtras,
  projectDetails,
  serviceDetails,
} from "@/data/details";
import { ui } from "@/data/ui";
import { SceneImage } from "@/components/SceneImage";
import { EditorialInterlude } from "@/components/EditorialInterlude";
import { SampleSlot } from "@/components/samples/SampleSlot";
import { visuals } from "@/data/visuals";
import { resolveScene, type SceneName } from "@/data/scene-slots";
import { careers } from "@/data/careers";
import { CareerSections } from "@/components/CareerSections";
import { TextInterlude } from "@/components/TextInterlude";
import { textInterludes } from "@/data/text-interludes";

type Params = { slug: string[] };
type Detail = {
  label: string;
  title: string;
  intro: string;
  blocks: readonly { title: string; body: string }[];
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function generateStaticParams() {
  return [
    ...Object.keys(pages).map((slug) => ({ slug: [slug] })),
    ...site.services.map((service) => ({
      slug: ["services", slugify(service.title)],
    })),
    ...projects.map((project) => ({ slug: ["work", project.slug] })),
    ...articles.map((article) => ({ slug: ["article", article.slug] })),
    { slug: ["blog", "tags"] },
    { slug: ["author", "buniyad-techz"] },
    ...[...new Set(articles.map((article) => slugify(article.category)))].map(
      (category) => ({ slug: ["blog", "category", category] }),
    ),
    ...[...new Set(articles.flatMap((article) => [...article.tags]))].map(
      (tag) => ({ slug: ["blog", "tag", tag] }),
    ),
  ];
}

function resolvePage(slug: string[]): Detail | null {
  if (slug.length === 1 && slug[0] in pages)
    return pages[slug[0] as keyof typeof pages];
  if (slug[0] === "services" && slug.length === 2) {
    const service = site.services.find(
      (item) => slugify(item.title) === slug[1],
    );
    if (service)
      return {
        label: `${ui.detail.serviceLabel} / ${service.number}`,
        title: service.title,
        intro: serviceDetails[slug[1]]?.intro || service.summary,
        blocks: [],
      };
  }
  if (slug[0] === "work" && slug.length === 2) {
    const project = projects.find((item) => item.slug === slug[1]);
    if (project)
      return {
        label: project.category,
        title: project.title,
        intro: project.summary,
        blocks: [{ title: ui.opportunity, body: project.details }],
      };
  }
  if (slug[0] === "article" && slug.length === 2) {
    const article = articles.find((item) => item.slug === slug[1]);
    if (article)
      return {
        label: article.category,
        title: article.title,
        intro: article.excerpt,
        blocks: article.paragraphs.map((body, index) => ({
          title: String(index + 1).padStart(2, "0"),
          body,
        })),
      };
  }
  if (slug[0] === "blog" && slug[1] === "tags" && slug.length === 2)
    return {
      label: ui.detail.journal,
      title: ui.blogTopics,
      intro: ui.blogTopicsIntro,
      blocks: [],
    };
  if (
    slug[0] === "blog" &&
    slug.length === 3 &&
    ["tag", "category"].includes(slug[1])
  )
    return {
      label: ui.detail.journal,
      title: slug[2].replaceAll("-", " "),
      intro: ui.blogTopicsIntro,
      blocks: [],
    };
  if (slug[0] === "author" && slug[1] === "buniyad-techz" && slug.length === 2)
    return {
      label: ui.detail.journal,
      title: ui.authoredBy,
      intro: ui.authoredByIntro,
      blocks: [],
    };
  return null;
}

function ListSection({
  label,
  title,
  items,
}: {
  label: string;
  title: string;
  items: readonly string[];
}) {
  return (
    <section className="detail-section">
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      <div className="detail-list">
        {items.map((item, index) => (
          <div key={item}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default async function ContentPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const page = resolvePage(slug);
  if (!page) notFound();
  const topLevel = slug.length === 1 ? slug[0] : "";
  const extra = pageExtras[topLevel];
  const service =
    slug[0] === "services" && slug.length === 2
      ? serviceDetails[slug[1]]
      : undefined;
  const serviceArchive = service
    ? visuals.serviceArchive[slug[1] as keyof typeof visuals.serviceArchive]
    : undefined;
  const project =
    slug[0] === "work" && slug.length === 2
      ? projectDetails[slug[1]]
      : undefined;
  const article =
    slug[0] === "article" && slug.length === 2
      ? articleDetails[slug[1]]
      : undefined;
  const showBlog = slug[0] === "blog" || slug[0] === "author";
  const visibleArticles =
    slug[1] === "tag"
      ? articles.filter((item) =>
          (item.tags as readonly string[]).includes(slug[2]),
        )
      : slug[1] === "category"
        ? articles.filter((item) => slugify(item.category) === slug[2])
        : articles;
  const categories = [...new Set(articles.map((item) => item.category))];
  const tags = [...new Set(articles.flatMap((item) => [...item.tags]))];
  const pageScene =
    (slug[0] === "services" && slug[1]
      ? visuals.serviceDetailScenes[
          slug[1] as keyof typeof visuals.serviceDetailScenes
        ]
      : undefined) ??
    (slug[0] === "work" && slug[1]
      ? visuals.projectDetailScenes[
          slug[1] as keyof typeof visuals.projectDetailScenes
        ]
      : undefined) ??
    (slug[0] === "article" && slug[1]
      ? visuals.articleDetailScenes[
          slug[1] as keyof typeof visuals.articleDetailScenes
        ]
      : undefined) ??
    (topLevel
      ? visuals.pageScenes[topLevel as keyof typeof visuals.pageScenes]
      : undefined) ??
    visuals.detailScenes[slug[0] as keyof typeof visuals.detailScenes] ??
    "cityStudio";
  const heroScene = resolveScene(pageScene as SceneName);
  const pageNote =
    (topLevel
      ? visuals.pageNotes[topLevel as keyof typeof visuals.pageNotes]
      : undefined) ??
    visuals.detailNotes[slug[0] as keyof typeof visuals.detailNotes] ??
    (showBlog ? visuals.pageNotes.blog : undefined);
  const relatedKind = service
    ? "services"
    : project
      ? "work"
      : article
        ? "article"
        : null;
  const relatedItems = service
    ? site.services
        .map((item, index) => ({
          ...item,
          cardScene: visuals.serviceScenes[index] as SceneName,
        }))
        .filter((item) => slugify(item.title) !== slug[1])
        .slice(0, 3)
        .map((item) => ({
          title: item.title,
          body: item.summary,
          href: `/services/${slugify(item.title)}`,
          scene: item.cardScene,
        }))
    : project
      ? projects
          .filter((item) => item.slug !== slug[1])
          .map((item) => ({
            title: item.title,
            body: item.summary,
            href: `/work/${item.slug}`,
            scene: visuals.projectDetailScenes[
              item.slug as keyof typeof visuals.projectDetailScenes
            ] as SceneName,
          }))
      : article
        ? articles
            .filter((item) => item.slug !== slug[1])
            .map((item) => ({
              title: item.title,
              body: item.excerpt,
              href: `/article/${item.slug}`,
              scene: visuals.articleDetailScenes[
                item.slug as keyof typeof visuals.articleDetailScenes
              ] as SceneName,
            }))
        : [];

  return (
    <>
      <Header />
      <main className="subpage">
        <div
          className={`subpage-hero${topLevel === "careers" ? " career-hero" : ""}`}
          data-text-side={heroScene.textSide}
          data-scene-ready={heroScene.ready ? "true" : "false"}
        >
          <div className="subpage-hero-copy">
            <span className="section-label">{page.label}</span>
            <h1>{page.title}</h1>
            <p>{page.intro}</p>
            <Link
              href={topLevel === "careers" ? "#career-application" : topLevel === "contact" ? "#contact-form" : service ? `/contact?service=${slug[1]}#contact-form` : "/contact"}
              className="button button-gold"
            >
              {topLevel === "careers" ? careers.heroAction : site.hero.primary.label}
              <span aria-hidden="true">&#8599;</span>
            </Link>
          </div>
          <SceneImage
            scene={pageScene as SceneName}
            className="subpage-hero-image"
          />
        </div>
        {service && <section className="service-sample-section"><SampleSlot service={slug[1]} /></section>}
        {serviceArchive && (
          <section className="service-archive-section">
            <SceneImage scene={serviceArchive.scene} className="service-archive-image" />
            <div>
              <span className="section-label">{serviceArchive.label}</span>
              <h2>{serviceArchive.heading}</h2>
              <p>{serviceArchive.body}</p>
            </div>
          </section>
        )}
        <div className="subpage-body">
          {page.blocks.length > 0 && (
            <div className="page-blocks">
              {page.blocks.map((block) => (
                <article key={block.title}>
                  <span>↗</span>
                  <div>
                    <h2>{block.title}</h2>
                    <p>{block.body}</p>
                  </div>
                </article>
              ))}
            </div>
          )}

          {topLevel === "services" && (
            <div className="listing-grid">
              {site.services.map((item, index) => (
                <Link
                  key={item.number}
                  href={`/services/${slugify(item.title)}`}
                >
                  <SceneImage
                    scene={visuals.serviceScenes[index] as SceneName}
                    className="listing-card-image"
                  />
                  <span>
                    {item.number} /{" "}
                    {String(site.services.length).padStart(2, "0")}
                  </span>
                  <h2>{item.title}</h2>
                  <p>{item.summary}</p>
                  <b>{ui.serviceLink}</b>
                </Link>
              ))}
            </div>
          )}
          {topLevel === "work" && (
            <div className="listing-grid">
              {projects.map((item, index) => (
                <Link key={item.slug} href={`/work/${item.slug}`}>
                  <SceneImage
                    scene={
                      visuals.projectScenes[
                        index % visuals.projectScenes.length
                      ] as SceneName
                    }
                    className="listing-card-image"
                  />
                  <span>{item.category}</span>
                  <h2>{item.title}</h2>
                  <p>{item.summary}</p>
                  <b>{ui.workLink}</b>
                </Link>
              ))}
            </div>
          )}
          {showBlog && (
            <>
              <div className="topic-links">
                <Link href="/blog">{ui.detail.allArticles}</Link>
                {categories.map((category) => (
                  <Link
                    href={`/blog/category/${slugify(category)}`}
                    key={category}
                  >
                    {category}
                  </Link>
                ))}
                <Link href="/blog/tags">{ui.detail.allTags}</Link>
              </div>
              {slug[1] === "tags" && (
                <div className="tag-cloud">
                  {tags.map((tag) => (
                    <Link key={tag} href={`/blog/tag/${tag}`}>
                      {tag.replaceAll("-", " ")} ↗
                    </Link>
                  ))}
                </div>
              )}
              <div className="listing-grid">
                {visibleArticles.map((item, index) => (
                  <Link key={item.slug} href={`/article/${item.slug}`}>
                    <SceneImage
                      scene={
                        visuals.articleScenes[
                          index % visuals.articleScenes.length
                        ] as SceneName
                      }
                      className="listing-card-image"
                    />
                    <span>{item.category}</span>
                    <h2>{item.title}</h2>
                    <p>{item.excerpt}</p>
                    <b>{ui.articleLink}</b>
                  </Link>
                ))}
              </div>
            </>
          )}

          {service && (
            <>
              <ListSection
                label={ui.detail.work}
                title={ui.detail.workTitle}
                items={service.deliverables}
              />
              <div className="detail-callout">
                <span className="section-label">{ui.detail.fit}</span>
                <p>{service.idealFor}</p>
              </div>
              <ListSection
                label={ui.detail.process}
                title={ui.detail.processTitle}
                items={service.approach}
              />
            </>
          )}
          {project && (
            <>
              <div className="project-facts">
                <div>
                  <span>{ui.detail.stage}</span>
                  <strong>{project.stage}</strong>
                </div>
                <div>
                  <span>{ui.detail.designedFor}</span>
                  <strong>{project.audience}</strong>
                </div>
              </div>
              <ListSection
                label={ui.detail.plannedProduct}
                title={ui.detail.modulesTitle}
                items={project.modules}
              />
              <ListSection
                label={ui.detail.aim}
                title={ui.detail.aimTitle}
                items={project.goals}
              />
            </>
          )}
          {article && (
            <div className="article-longform">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <span className="section-label">{ui.detail.guide}</span>
                  <h2>{section.heading}</h2>
                  <p>{section.body}</p>
                  <ul>
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </section>
              ))}
              <div className="detail-callout">
                <span className="section-label">{ui.detail.takeaway}</span>
                <p>{article.takeaway}</p>
              </div>
              <Link href="/blog" className="under-link">
                {ui.detail.backToJournal} <span>↗</span>
              </Link>
            </div>
          )}

          {extra && (
            <section className="page-extra">
              <span className="section-label">{extra.label}</span>
              <div className="page-extra-head">
                <h2>{extra.heading}</h2>
                <p>{extra.lead}</p>
              </div>
              <div className="extra-grid">
                {extra.items.map((item, index) => (
                  <article key={item.title}>
                    <span>0{index + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                ))}
              </div>
            </section>
          )}
          {topLevel === "careers" && <CareerSections />}
          {topLevel === "about" && (
            <ListSection
              label={site.outcomes.label}
              title={site.outcomes.heading}
              items={site.outcomes.groups.flatMap((group) => group.items)}
            />
          )}
          {topLevel === "clients" && (
            <section className="detail-callout quote-callout">
              <span className="section-label">{site.testimonial.label}</span>
              <p>“{site.testimonial.quote}”</p>
              <small>
                {site.testimonial.name} · {site.testimonial.role}
              </small>
            </section>
          )}
          {topLevel === "contact" && (
            <section id="contact-form" className="inner-contact">
              <div>
                <span className="section-label">
                  {ui.detail.contactDetails}
                </span>
                <a href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>
                <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>
                  {site.contact.phone}
                </a>
                <p>{site.contact.location}</p>
              </div>
              <ContactForm />
            </section>
          )}
          {topLevel === "stats" && (
            <div className="stats-strip">
              <span>
                {site.services.length} {ui.detail.servicesCount}
              </span>
              <span>
                {projects.length} {ui.detail.productsCount}
              </span>
              <span>
                {articles.length} {ui.detail.guidesCount}
              </span>
            </div>
          )}
          {topLevel === "blog" && (
            <div className="tag-cloud">
              {tags.map((tag) => (
                <Link key={tag} href={`/blog/tag/${tag}`}>
                  {tag.replaceAll("-", " ")} ↗
                </Link>
              ))}
            </div>
          )}
          {relatedKind && (
            <section className="related-section">
              <span className="section-label">
                {visuals.related[relatedKind].label}
              </span>
              <h2>{visuals.related[relatedKind].heading}</h2>
              <div className="related-grid">
                {relatedItems.map((item) => (
                  <Link href={item.href} key={item.href}>
                    <SceneImage scene={item.scene} className="related-image" />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                      <span>{visuals.related[relatedKind].action} &#8599;</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
        {pageNote && !service && topLevel !== "services" && (
          <EditorialInterlude content={pageNote} reverse />
        )}
        {topLevel in textInterludes && (
          <TextInterlude
            content={textInterludes[topLevel as keyof typeof textInterludes]}
            id={`${topLevel}-text-interlude-title`}
          />
        )}
        {topLevel === "work" && (
          <section className="work-transition">
            <div className="work-transition-heading">
              <span className="section-label">{visuals.workTransition.label}</span>
              <h2>{visuals.workTransition.heading}</h2>
              <p>{visuals.workTransition.body}</p>
            </div>
            <div className="work-transition-steps">
              {visuals.workTransition.steps.map((step) => (
                <div key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
