export const workspaces = [
  { id: "home", label: "home" },
  { id: "about", label: "about" },
  { id: "projects", label: "projects" },
  { id: "skills", label: "skills" },
  { id: "records", label: "records" },
  { id: "contact", label: "contact" },
] as const;

export type WorkspaceId = (typeof workspaces)[number]["id"];

export const themes = ["dusk", "pine", "ember"] as const;
export type Theme = (typeof themes)[number];
