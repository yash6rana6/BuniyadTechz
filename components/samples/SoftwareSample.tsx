"use client";

import { useState } from "react";
import { samples } from "@/data/samples";
import { SampleFrame } from "./SampleFrame";

export default function SoftwareSample() {
  const data = samples.software;
  const [stage, setStage] = useState(0);
  return <SampleFrame title={data.title}><div className="sample-job"><div><span className="sample-overline">{data.stages[stage]}</span><h4>{data.item}</h4></div><button type="button" onClick={() => setStage(current => (current + 1) % data.stages.length)}>{stage === data.stages.length - 1 ? data.reset : data.move}</button></div><div className="sample-progress" aria-label={`Stage: ${data.stages[stage]}`}>{data.stages.map((item, index) => <div className={index <= stage ? "is-active" : ""} key={item}><span>{index + 1}</span>{item}</div>)}</div><div className="sample-history"><span className="sample-overline">{data.history}</span><p>{data.initial}</p>{stage > 0 && <p>{data.moved} {data.stages[1]}</p>}{stage > 1 && <p>{data.moved} {data.stages[2]}</p>}</div></SampleFrame>;
}
