"use client";

import { useSyncExternalStore } from "react";
import { ui } from "@/data/ui";

type Theme = "light" | "dark";
const storageKey = "buniyad-theme";

export function ThemeToggle() {
  const theme = useSyncExternalStore(
    (callback) => {
      const onThemeChange = () => callback();
      const onStorage = (event: StorageEvent) => {
        if (event.key !== storageKey) return;
        document.documentElement.dataset.theme =
          event.newValue === "dark" ? "dark" : "light";
        callback();
      };
      window.addEventListener("buniyad-theme-change", onThemeChange);
      window.addEventListener("storage", onStorage);
      const preference = window.matchMedia("(prefers-color-scheme: dark)");
      const onPreferenceChange = () => {
        if (window.localStorage.getItem(storageKey)) return;
        document.documentElement.dataset.theme = preference.matches
          ? "dark"
          : "light";
        callback();
      };
      preference.addEventListener("change", onPreferenceChange);
      return () => {
        window.removeEventListener("buniyad-theme-change", onThemeChange);
        window.removeEventListener("storage", onStorage);
        preference.removeEventListener("change", onPreferenceChange);
      };
    },
    () =>
      document.documentElement.dataset.theme === "dark" ? "dark" : "light",
    () => "light" as Theme,
  );

  function toggle() {
    const next: Theme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem(storageKey, next);
    window.dispatchEvent(new Event("buniyad-theme-change"));
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={
        theme === "dark" ? ui.theme.switchToLight : ui.theme.switchToDark
      }
      aria-pressed={theme === "dark"}
    >
      <span className="theme-icon" aria-hidden="true">
        {theme === "dark" ? "☀" : "◐"}
      </span>
      <span className="theme-label">
        {theme === "dark" ? ui.theme.light : ui.theme.dark}
      </span>
    </button>
  );
}
