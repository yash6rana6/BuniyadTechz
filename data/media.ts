export const media = {
  generated: {
    hero: {
      day: "/images/generated/hero-day.webp",
      night: "/images/generated/hero-night.webp",
      alt: "Illustrated modern city technology studio with worktable and design studies",
    },
    studio: {
      day: "/images/generated/studio-day.webp",
      night: "/images/generated/studio-night.webp",
      alt: "Illustrated worktable with architectural sketches, materials, a lamp and an olive branch",
      eyebrow: "DESIGN / CODE / STRATEGY",
    },
    bridge: {
      day: "/images/generated/bridge-day.webp",
      night: "/images/generated/bridge-night.webp",
      alt: "Illustrated stone footbridge beside a workshop and a woodland stream",
      eyebrow: "CONNECTED FROM THE GROUND UP",
    },
  },
} as const;

export const errorContent = {
  missing: {
    code: "404 / PAGE NOT FOUND",
    title: "This page took a different route.",
    body: "The link may have moved, or the page may no longer be here. Letâ€™s get you back to familiar ground.",
    action: "Back to home",
    secondary: "Explore services",
  },
  failed: {
    code: "SOMETHING WENT WRONG",
    title: "We hit a small snag.",
    body: "The page couldnâ€™t load this time. Give it another try, or head back to the studio.",
    action: "Try again",
    secondary: "Back to home",
  },
} as const;
