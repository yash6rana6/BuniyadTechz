"use client";

import Link from "next/link";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { errorContent } from "@/data/media";
import { SceneImage } from "./SceneImage";

export function ErrorScreen({
  kind,
  retry,
}: {
  kind: keyof typeof errorContent;
  retry?: () => void;
}) {
  const copy = errorContent[kind];
  return (
    <>
      <Header />
      <main className="error-page">
        <div className="error-copy">
          <span className="section-label">{copy.code}</span>
          <h1>{copy.title}</h1>
          <p>{copy.body}</p>
          <div className="error-actions">
            {retry ? (
              <button className="button button-gold" onClick={retry}>
                {copy.action}
                <span aria-hidden="true">↗</span>
              </button>
            ) : (
              <Link className="button button-gold" href="/">
                {copy.action}
                <span aria-hidden="true">↗</span>
              </Link>
            )}
            <Link
              className="text-link"
              href={kind === "missing" ? "/services" : "/"}
            >
              {copy.secondary}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <SceneImage
          scene={kind === "missing" ? "error-missing" : "error-repair"}
          className="error-image editorial-error-image"
        />
      </main>
      <Footer />
    </>
  );
}
