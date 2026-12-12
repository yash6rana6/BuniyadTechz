"use client";

import { useState, type FormEvent } from "react";
import { samples } from "@/data/samples";
import { SampleFrame } from "./SampleFrame";

type Booking = { name: string; topic: string };

export default function FullstackSample() {
  const data = samples.fullstack;
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [name, setName] = useState<string>(data.sampleName);
  const [topic, setTopic] = useState<string>(data.sampleTopic);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !topic.trim()) return;
    setBookings(current => [{ name: name.trim(), topic: topic.trim() }, ...current]);
    setName(""); setTopic("");
  }
  return <SampleFrame title={data.title} note={data.note}><div className="sample-booking-grid"><form onSubmit={submit}><h4>{data.formTitle}</h4><label>{data.name}<input required value={name} onChange={event => setName(event.target.value)} /></label><label>{data.topic}<input required value={topic} onChange={event => setTopic(event.target.value)} /></label><button type="submit">{data.submit}</button></form><div className="sample-team-view"><h4>{data.teamTitle}</h4>{bookings.length === 0 ? <p>{data.empty}</p> : <ul aria-live="polite">{bookings.map((booking, index) => <li key={`${booking.name}-${index}`}><strong>{booking.name}</strong><span>{booking.topic}</span></li>)}</ul>}</div></div></SampleFrame>;
}
