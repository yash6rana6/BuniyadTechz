export const verification = {
  origin: "https://buniyadtechz.co.in",
  path: "/verify",
} as const;

export function verificationUrl(token: string) {
  return `${verification.origin}${verification.path}/${encodeURIComponent(token)}`;
}

