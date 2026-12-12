"use client";

import { useState } from "react";
import { samples } from "@/data/samples";
import { SampleFrame } from "./SampleFrame";

export default function WebSample() {
  const data = samples.web;
  const [size, setSize] = useState<(typeof data.sizes)[number]>(data.sizes[0]);
  return <SampleFrame title={data.title}><div className="sample-controls" role="group" aria-label="Preview size">{data.sizes.map(option => <button key={option} type="button" aria-pressed={size === option} onClick={() => setSize(option)}>{option}</button>)}</div><div className={`web-preview web-preview-${size.toLowerCase()}`}><div className="web-preview-nav"><strong>{data.brand}</strong><span>{data.sections[0]} &nbsp; {data.sections[1]}</span></div><div className="web-preview-hero"><small>{data.eyebrow}</small><h4>{data.heading}</h4><p>{data.body}</p><span className="sample-faux-button">{data.action}</span></div><div className="web-preview-grid">{data.sections.map((section, index) => <div key={section}><span>0{index + 1}</span><strong>{section}</strong></div>)}</div></div></SampleFrame>;
}
