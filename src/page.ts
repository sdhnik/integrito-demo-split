import { createContext, useContext } from "react";

/** Which page is showing: one of the detector landings, or log in / sign up. Hash routes keep it working on GitHub Pages and in the preview shell. */
export type PageKind = "text" | "image" | "login" | "signup";

export const PAGE_HASH: Record<PageKind, string> = {
  text: "#/",
  image: "#/image-detector",
  login: "#/login",
  signup: "#/signup",
};

export const pageFromHash = (hash: string): PageKind => {
  const route = hash.replace(/^#\/?/, "");
  if (route.startsWith("image-detector")) return "image";
  if (route.startsWith("login")) return "login";
  if (route.startsWith("signup")) return "signup";
  return "text";
};

export const PageContext = createContext<PageKind>("text");
export const usePage = () => useContext(PageContext);
