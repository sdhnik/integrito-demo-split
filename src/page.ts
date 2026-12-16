import { createContext, useContext } from "react";

/** Which detector landing is showing. Hash routes keep it working on GitHub Pages and in the preview shell. */
export type PageKind = "text" | "image";

export const PAGE_HASH: Record<PageKind, string> = {
  text: "#/",
  image: "#/image-detector",
};

export const pageFromHash = (hash: string): PageKind =>
  hash.replace(/^#\/?/, "").startsWith("image-detector") ? "image" : "text";

export const PageContext = createContext<PageKind>("text");
export const usePage = () => useContext(PageContext);
