"use client";

import dynamic from "next/dynamic";

const WebSample = dynamic(() => import("./WebSample"));
const AiSample = dynamic(() => import("./AiSample"));
const SoftwareSample = dynamic(() => import("./SoftwareSample"));
const LandingSample = dynamic(() => import("./LandingSample"));
const AdminSample = dynamic(() => import("./AdminSample"));
const FullstackSample = dynamic(() => import("./FullstackSample"));

export function SampleSlot({ service }: { service: string }) {
  switch (service) {
    case "web-development": return <WebSample />;
    case "ai-integration": return <AiSample />;
    case "software-development": return <SoftwareSample />;
    case "landing-page-design": return <LandingSample />;
    case "admin-panel-development": return <AdminSample />;
    case "full-stack-web-development": return <FullstackSample />;
    default: return null;
  }
}
