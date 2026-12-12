import type { CSSProperties } from "react";
import { resolveScene, type SceneName } from "@/data/scene-slots";

type SceneStyle = CSSProperties & { "--scene-day": string; "--scene-night": string; "--scene-focal": string };

export function SceneImage({ scene, className = "" }: { scene: SceneName; className?: string; priority?: boolean }) {
  const image = resolveScene(scene);
  const style: SceneStyle = {
    "--scene-day": `url('${image.day}')`,
    "--scene-night": `url('${image.night}')`,
    "--scene-focal": image.focal,
  };
  return <div className={`scene-image ${className}`} role="img" aria-label={image.alt} style={style} data-imported={image.ready ? "true" : "false"} />;
}
