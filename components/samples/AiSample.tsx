"use client";

import { useState } from "react";
import { samples } from "@/data/samples";
import { SampleFrame } from "./SampleFrame";

export default function AiSample() {
  const data = samples.ai;
  const [choice, setChoice] = useState<"draft" | "approved" | "edited">("draft");
  return <SampleFrame title={data.title} note={data.scripted}><div className="sample-ai-grid"><div className="sample-message"><span className="sample-overline">{data.incomingLabel}</span><p>{data.incoming}</p></div><div className="sample-message sample-message-draft"><span className="sample-overline">{data.draftLabel}</span><p>{choice === "edited" ? data.edited : data.draft}</p></div></div><div className="sample-actions"><button type="button" onClick={() => setChoice("approved")}>{data.approve}</button><button type="button" className="sample-secondary" onClick={() => setChoice("edited")}>{data.edit}</button>{choice !== "draft" && <button type="button" className="sample-text-button" onClick={() => setChoice("draft")}>{data.reset}</button>}</div><p className="sample-status" aria-live="polite">{choice === "approved" ? data.approvedStatus : choice === "edited" ? data.editedStatus : data.scripted}</p></SampleFrame>;
}
