import { useEffect, useLayoutEffect, useState } from "react";
import Header from "./components/Header";
import AuthPage from "./pages/AuthPage";
import CheckoutPage from "./pages/CheckoutPage";
import ImagePage from "./pages/ImagePage";
import TextPage from "./pages/TextPage";
import { checkoutFromHash, choiceFromHash, PageContext, pageFromHash, PRICING_HASH, resolveHash } from "./page";
import "./App.css";

const TITLES = {
  text: "Integrito — AI Text Detector",
  image: "Integrito — AI Image Detector",
  login: "Integrito — Log in",
  signup: "Integrito — Sign up",
  checkout: "Integrito — Payment",
};

/** Two landings, AI Text Detector (#/) and AI Image Detector (#/image-detector), plus Log in (#/login), Sign up (#/signup) and paying for a plan (#/checkout). */
function App() {
  const [hash, setHash] = useState(() => resolveHash(window.location.hash));
  const page = pageFromHash(hash);

  useEffect(() => {
    /* Only route hashes ("#/…") switch pages; in-page anchors like "#top" don't */
    const sync = () => {
      const h = window.location.hash;
      if (h === "" || h.startsWith("#/")) setHash(resolveHash(h));
    };
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.title = TITLES[page];
  }, [page]);

  useLayoutEffect(() => {
    if (hash !== PRICING_HASH) return;
    window.history.replaceState(null, "", hash);
    document.querySelector(".pricing")?.scrollIntoView({ behavior: "instant" });
  }, [hash]);

  return (
    <PageContext.Provider value={page}>
      <div className="app" key={page}>
        {page === "login" || page === "signup" ? (
          <AuthPage mode={page} choice={choiceFromHash(hash)} />
        ) : page === "checkout" ? (
          <CheckoutPage {...checkoutFromHash(hash)} />
        ) : (
          <>
            <Header />
            {page === "image" ? <ImagePage /> : <TextPage />}
          </>
        )}
      </div>
    </PageContext.Provider>
  );
}

export default App;
