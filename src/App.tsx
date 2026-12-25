import AnalyticsTracker from "./components/AnalyticsTracker";
import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PageSeo from "./components/PageSeo";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import ChristmasPopup from "./components/ChristmasPopup";

import {
  getConsent,
  saveConsent,
  startAnalytics,
  stopAnalytics,
  type ConsentChoice
} from "./lib/analytics";

const RouteProviders = lazy(() => import("./components/RouteProviders"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const LoudUrbanChoir = lazy(() => import("./pages/LoudUrbanChoir"));
const OurWork = lazy(() => import("./pages/OurWork"));
const Contact = lazy(() => import("./pages/Contact"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));
const OurTeam = lazy(() => import("./pages/OurTeam"));
const ServiceDetails = lazy(() => import("./pages/ServiceDetails"));

function AnalyticsConsent() {
  const [choice, setChoice] = useState<ConsentChoice | null>(
    getConsent
  );

  const [open, setOpen] = useState(choice === null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (choice === "accepted") {
      startAnalytics();
      setReady(true);
    } else {
      setReady(false);
    }
  }, [choice]);

  const handleConsent = (value: ConsentChoice) => {
    saveConsent(value);
    setChoice(value);
    setOpen(false);

    if (value === "rejected") {
      stopAnalytics();
    }
  };

  return (
    <>
      {ready && <AnalyticsTracker />}

      {open ? (
        <section
          role="region"
          aria-label="Cookie preferences"
          className="fixed bottom-4 left-4 right-4 z-[100] rounded-xl border border-white/15 bg-neutral-950 p-5 text-white shadow-2xl sm:right-auto sm:max-w-md"
        >
          <h2 className="mb-2 text-lg font-semibold">
            Your privacy matters
          </h2>

          <p className="text-sm leading-relaxed text-neutral-300">
            We use optional analytics cookies to understand
            how visitors use our website and improve your
            experience. You can accept or reject analytics
            cookies and change your preference at any time.{" "}
            <a
              href="/privacy-policy"
              className="underline hover:text-white"
            >
              Privacy Policy
            </a>
            .
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleConsent("rejected")}
              className="rounded-md border border-white/40 px-3 py-2.5 text-sm font-medium transition hover:bg-white/10"
            >
              Reject analytics
            </button>

            <button
              type="button"
              onClick={() => handleConsent("accepted")}
              className="rounded-md border border-white/40 px-3 py-2.5 text-sm font-medium transition hover:bg-white/10"
            >
              Accept analytics
            </button>
          </div>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-4 left-4 z-50 rounded-full border border-white/20 bg-neutral-950 px-4 py-2 text-xs text-white shadow-lg hover:bg-neutral-800"
        >
          Cookie settings
        </button>
      )}
    </>
  );
}

const App = () => (
  <BrowserRouter>
    <PageSeo />
    <AnalyticsConsent />
    <ChristmasPopup />

    <Suspense
      fallback={
        <div
          role="status"
          className="min-h-screen flex items-center justify-center bg-background text-gold"
        >
          Loading...
        </div>
      }
    >
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Index />} />

          <Route
            path="/loud-urban-choir"
            element={<LoudUrbanChoir />}
          />

          <Route element={<RouteProviders />}>
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/our-work" element={<OurWork />} />
            <Route path="/our-team" element={<OurTeam />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />

            <Route
              path="/services/:service"
              element={<ServiceDetails />}
            />
          </Route>
        </Route>

        <Route element={<RouteProviders />}>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;
