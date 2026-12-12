import Link from "next/link";
import { site } from "@/data/site";
import { visuals } from "@/data/visuals";
import { SceneImage } from "./SceneImage";

export function Footer() {
  return (
    <footer className="footer site-footer">
      <div className="footer-invitation">
        <div>
          <span className="section-label">{visuals.footer.eyebrow}</span>
          <h2>{visuals.footer.heading}</h2>
          <p>{visuals.footer.body}</p>
          <Link href="/contact" className="footer-invitation-link">
            {visuals.footer.cta}
            <span aria-hidden="true">&#8599;</span>
          </Link>
        </div>
        <SceneImage scene={visuals.footer.image} className="footer-scene" />
      </div>
      <div className="footer-main">
        <div className="footer-identity">
          <Link href="/" className="footer-brand">
            {site.brandParts.first} <em>{site.brandParts.second}</em>
          </Link>
          <p>{site.footer.tagline}</p>
        </div>
        <nav aria-label="Footer navigation" className="footer-navigation">
          <div>
            <span>{site.header.studioLabel}</span>
            {site.navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
          <div>
            <span>{site.footer.exploreLabel}</span>
            {site.utilityNavigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {site.footer.copyright}
        </span>
        <Link href="#top">{site.footer.backToTop}</Link>
      </div>
    </footer>
  );
}
