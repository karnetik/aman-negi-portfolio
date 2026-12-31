import { useSyncExternalStore } from "react";
import { themes, workspaces, type Theme, type WorkspaceId } from "./config";

/* The URL hash is the source of truth for the active workspace,
   so links and the browser's back button keep working. */
function subscribeHash(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function readWorkspace(): WorkspaceId {
  const hash = window.location.hash.slice(1);
  if (hash === "education") return "about";
  return workspaces.find((w) => w.id === hash)?.id ?? "home";
}

export function useWorkspace() {
  return useSyncExternalStore(subscribeHash, readWorkspace, () => "home" as const);
}

export function goTo(id: WorkspaceId) {
  window.location.hash = id;
}

const THEME_KEY = "theme";
const THEME_EVENT = "themechange";
let memoryTheme: Theme = "dusk";

function readTheme(): Theme {
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    return themes.find((t) => t === saved) ?? memoryTheme;
  } catch {
    return memoryTheme;
  }
}

function subscribeTheme(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange);
  return () => window.removeEventListener(THEME_EVENT, onChange);
}

export function useTheme() {
  return useSyncExternalStore(subscribeTheme, readTheme, () => "dusk" as const);
}

export function setTheme(theme: Theme) {
  memoryTheme = theme;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage blocked: the theme still applies for this visit */
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function nextTheme() {
  setTheme(themes[(themes.indexOf(readTheme()) + 1) % themes.length]);
}

function subscribeClock(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000);
  return () => window.clearInterval(timer);
}

const readClock = () =>
  new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

export function useClock() {
  return useSyncExternalStore(subscribeClock, readClock, () => "--:--");
}
