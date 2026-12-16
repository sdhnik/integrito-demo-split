import { useEffect, useLayoutEffect, useState } from "react";
import Header from "./components/Header";
import ImagePage from "./pages/ImagePage";
import TextPage from "./pages/TextPage";
import { PageContext, pageFromHash } from "./page";
import "./App.css";

const TITLES = {
  text: "Integrito — AI Text Detector",
  image: "Integrito — AI Image Detector",
};

/** Two landings: AI Text Detector (#/) and AI Image Detector (#/image-detector). */
function App() {
  const [page, setPage] = useState(() => pageFromHash(window.location.hash));

  useEffect(() => {
    /* Only route hashes ("#/…") switch pages; in-page anchors like "#top" don't */
    const sync = () => {
      const h = window.location.hash;
      if (h === "" || h.startsWith("#/")) setPage(pageFromHash(h));
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.title = TITLES[page];
  }, [page]);

  return (
    <PageContext.Provider value={page}>
      <div className="app" key={page}>
        <Header />
        {page === "image" ? <ImagePage /> : <TextPage />}
      </div>
    </PageContext.Provider>
  );
}

export default App;
