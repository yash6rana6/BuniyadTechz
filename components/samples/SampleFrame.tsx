import { samples } from "@/data/samples";

export function SampleFrame({ title, children, note }: { title: string; children: React.ReactNode; note?: string }) {
  return <div className="sample-frame"><div className="sample-frame-head"><div className="sample-frame-identity"><span className="sample-frame-mark" aria-hidden="true">B</span><div><span className="sample-frame-kicker">{samples.workspace}</span><h3>{title}</h3></div></div><span className="sample-frame-live"><i aria-hidden="true" />{samples.label}</span></div><div className="sample-frame-body">{children}</div><p className="sample-frame-note"><span aria-hidden="true">✳</span>{note ?? samples.note}</p></div>;
}
