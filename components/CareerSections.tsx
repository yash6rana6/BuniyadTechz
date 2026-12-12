import { careers } from "@/data/careers";
import { CareerForm } from "./CareerForm";

export function CareerSections() {
  return <>
    <section className="career-opening"><span className="section-label">{careers.opening.label}</span><div><h2>{careers.opening.heading}</h2><p>{careers.opening.body}</p></div></section>
    <section className="career-paths"><div className="career-section-heading"><span className="section-label">{careers.paths.label}</span><h2>{careers.paths.heading}</h2><p>{careers.paths.note}</p></div><div className="career-path-grid">{careers.paths.items.map(item => <article key={item.id}><div className="career-path-top"><span>{item.number} / 02</span><span>{item.eyebrow}</span></div><h3>{item.title}</h3><p>{item.body}</p><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul><a href="#career-application">{careers.heroAction} <span aria-hidden="true">↗</span></a></article>)}</div></section>
    <section className="career-process"><div className="career-section-heading"><span className="section-label">{careers.process.label}</span><h2>{careers.process.heading}</h2></div><div className="career-process-grid">{careers.process.steps.map(step => <article key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.body}</p></article>)}</div></section>
    <section id="career-application" className="career-application"><div className="career-application-copy"><span className="section-label">{careers.form.label}</span><h2>{careers.form.heading}</h2><p>{careers.form.body}</p></div><CareerForm /></section>
  </>;
}
