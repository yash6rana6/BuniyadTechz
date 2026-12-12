"use client";

import { ErrorScreen } from "@/components/ErrorScreen";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <ErrorScreen kind="failed" retry={reset} />;
}
