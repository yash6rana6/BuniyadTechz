import Link from "next/link";
import { site } from "@/data/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { articles, projects } from "@/data/editorial";
import { Hero } from "@/components/Hero";
import { StudioStory } from "@/components/StudioStory";
import { BridgeStory } from "@/components/BridgeStory";
import { SceneImage } from "@/components/SceneImage";
import { EditorialInterlude } from "@/components/EditorialInterlude";
import { visuals } from "@/data/visuals";
import type { SceneName } from "@/data/scene-slots";
import { SampleSlot } from "@/components/samples/SampleSlot";
import { samples } from "@/data/samples";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function Home() {
  return (
    <>
      <Header overlay />
      <main>
        <Hero />
        <section id="about" className="section about">
          <div className="section-label">{site.about.label}</div>
          <div className="about-content">
            <h2>{site.about.heading}</h2>
            <div className="about-copy">
              <p>{site.about.body}</p>
              <div className="about-foot">
                <span className="asterisk">✳</span>
                <p>{site.about.note}</p>
              </div>
              <Link className="under-link" href={site.about.cta.href}>
                {site.about.cta.label}
                <span>↗</span>
              </Link>
            </div>
          </div>
        </section>
        <StudioStory />
        <section id="services" className="section services">
          <div className="section-label">{site.servicesIntro.label}</div>
          <div className="section-heading">
            <h2>{site.servicesIntro.heading}</h2>
            <p>{site.servicesIntro.body}</p>
          </div>
          <div className="service-grid">
            {site.services.map((service, index) => (
              <Link
                className="service-card"
                key={service.number}
                href={`/services/${slugify(service.title)}`}
              >
                <SceneImage
                  scene={visuals.serviceScenes[index] as SceneName}
                  className="service-card-image"
                />
                <div className="service-top">
                  <span>
                    {service.number} /{" "}
                    {String(site.services.length).padStart(2, "0")}
                  </span>
                  <span className="service-symbol">{service.symbol}</span>
                </div>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                </div>
                <div className="tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="home-sample-section"><div className="home-sample-intro"><span>{samples.home.label}</span><h2>{samples.home.heading}</h2><p>{samples.home.body}</p><Link href={samples.home.href}>{samples.home.cta} →</Link></div><SampleSlot service="admin-panel-development" /></section>
        <EditorialInterlude content={visuals.home.services} />
        <section className="section stack">
          <div className="stack-intro">
            <span className="section-label">{site.outcomes.label}</span>
            <h2>{site.outcomes.heading}</h2>
            <p>{site.outcomes.body}</p>
          </div>
          <div className="stack-groups">
            {site.outcomes.groups.map((group) => (
              <div key={group.title} className="stack-group">
                <h3>{group.title}</h3>
                <div>
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="statement">
          <div className="section-label">{site.statement.label}</div>
          <div className="statement-content">
            <span className="statement-icon">✳</span>
            <h2>{site.statement.heading}</h2>
            <p>{site.statement.body}</p>
          </div>
        </section>
        <section id="approach" className="section approach">
          <div className="section-label">{site.approach.label}</div>
          <div className="section-heading">
            <h2>{site.approach.heading}</h2>
          </div>
          <div className="step-grid">
            {site.approach.steps.map((step) => (
              <article key={step.number} className="step">
                <span className="step-number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
                <span className="step-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>
        <BridgeStory />
        <section className="section archive-showcase">
          <span className="section-label">{visuals.archiveShowcase.label}</span>
          <div className="section-heading">
            <h2>{visuals.archiveShowcase.heading}</h2>
            <p>{visuals.archiveShowcase.body}</p>
          </div>
          <div className="archive-showcase-grid">
            {visuals.archiveShowcase.items.map((item) => (
              <Link href={item.href} key={item.scene}>
                <SceneImage scene={item.scene} className="archive-showcase-image" />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </section>
        <section className="section projects">
          <div className="section-label">{site.projects.label}</div>
          <div className="section-heading">
            <h2>{site.projects.heading}</h2>
            <p>{site.projects.body}</p>
          </div>
          <div className="project-grid">
            {site.projects.items.map((project, index) => (
              <Link key={project.title} href={`/work/${projects[index].slug}`}>
                <SceneImage
                  scene={visuals.projectScenes[index] as SceneName}
                  className="project-card-image"
                />
                <span>{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.body}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
        <section className="testimonial">
          <div className="section-label">{site.testimonial.label}</div>
          <blockquote>“{site.testimonial.quote}”</blockquote>
          <div className="testimonial-credit">
            <span>{site.testimonial.name}</span>
            <span>{site.testimonial.role}</span>
          </div>
        </section>
        <section className="section faq">
          <div className="section-label">{site.faq.label}</div>
          <div className="section-heading">
            <h2>{site.faq.heading}</h2>
          </div>
          <div className="faq-list">
            {site.faq.items.map((item) => (
              <details key={item.question}>
                <summary>
                  {item.question}
                  <span>+</span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
        <EditorialInterlude content={visuals.home.journal} reverse />
        <section className="section journal-preview">
          <div className="section-label">{site.journal.label}</div>
          <div className="section-heading">
            <h2>{site.journal.heading}</h2>
            <div>
              <p>{site.journal.body}</p>
              <Link className="under-link" href={site.journal.cta.href}>
                {site.journal.cta.label}
                <span>↗</span>
              </Link>
            </div>
          </div>
          <div className="journal-grid">
            {articles.map((article, index) => (
              <Link href={`/article/${article.slug}`} key={article.slug}>
                <SceneImage
                  scene={
                    visuals.articleScenes[
                      index % visuals.articleScenes.length
                    ] as SceneName
                  }
                  className="journal-card-image"
                />
                <span className="journal-index">
                  0{index + 1} / {article.category}
                </span>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <span className="journal-arrow">↗</span>
              </Link>
            ))}
          </div>
        </section>
        <section id="contact" className="section contact">
          <div className="section-label">{site.contact.label}</div>
          <div className="contact-grid">
            <div className="contact-intro">
              <h2>{site.contact.heading}</h2>
              <p>{site.contact.body}</p>
              <a
                href={`mailto:${site.contact.email}`}
                className="contact-email"
              >
                {site.contact.email} <span>↗</span>
              </a>
              <div className="contact-details">
                <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`}>
                  {site.contact.phone}
                </a>
                <span>{site.contact.location}</span>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
