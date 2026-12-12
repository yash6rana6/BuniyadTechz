"use client";

import { useMemo, useState } from "react";
import { samples } from "@/data/samples";
import { SampleFrame } from "./SampleFrame";

export default function AdminSample() {
  const data = samples.admin;
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const rows = useMemo(() => data.rows.filter(row => (!status || row.status === status) && `${row.id} ${row.customer}`.toLowerCase().includes(query.toLowerCase())), [data.rows, query, status]);
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  return <SampleFrame title={data.title}><div className="sample-admin-controls"><label>{data.search}<input value={query} onChange={event => setQuery(event.target.value)} type="search" placeholder={data.search} /></label><label>{data.filter}<select value={status} onChange={event => setStatus(event.target.value)}><option value="">{data.all}</option>{[...new Set(data.rows.map(row => row.status))].map(value => <option key={value} value={value}>{value}</option>)}</select></label></div><div className="sample-metrics"><div><span>{data.count}</span><strong>{rows.length}</strong></div><div><span>{data.total}</span><strong>{data.currency}{total.toLocaleString("en-IN")}</strong></div></div><div className="sample-table-wrap"><table><thead><tr>{data.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row.id}><td>{row.id}</td><td>{row.customer}</td><td><span className="sample-status-chip">{row.status}</span></td><td>{data.currency}{row.value.toLocaleString("en-IN")}</td></tr>)}</tbody></table>{rows.length === 0 && <p className="sample-empty" role="status">{data.empty}</p>}</div></SampleFrame>;
}
