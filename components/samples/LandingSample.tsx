"use client";

import { useState } from "react";
import { samples } from "@/data/samples";
import { SampleFrame } from "./SampleFrame";

export default function LandingSample() {
  const data = samples.landing;
  const [focused, setFocused] = useState(true);
  const page = focused ? data.focused : data.unclear;
  return <SampleFrame title={data.title}><div className="sample-controls" role="group" aria-label="Compare landing page versions">{data.modes.map((mode, index) => <button key={mode} type="button" aria-pressed={focused === (index === 1)} onClick={() => setFocused(index === 1)}>{mode}</button>)}</div><div className={`landing-preview${focused ? " is-focused" : ""}`}><div className="landing-preview-brand">{data.brand}</div><div><span className="sample-overline">{page.eyebrow}</span><h4>{page.heading}</h4><p>{page.body}</p><span className="sample-faux-button">{page.action}</span></div><div className="landing-preview-shape" aria-hidden="true" /></div><p className="sample-status">{data.note}</p></SampleFrame>;
}
