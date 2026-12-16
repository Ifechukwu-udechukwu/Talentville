import AnalyticsTracker from "./components/AnalyticsTracker";
import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PageSeo from "./components/PageSeo";
import Layout from "./components/Layout";
import Index from "./pages/Index";

const RouteProviders = lazy(() => import("./components/RouteProviders"));
const About = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const LoudUrbanChoir = lazy(() => import("./pages/LoudUrbanChoir"));
const OurWork = lazy(() => import("./pages/OurWork"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));
const OurTeam = lazy(() => import("./pages/OurTeam"));
const ServiceDetails = lazy(() => import("./pages/ServiceDetails"));

const App = () => (
  <BrowserRouter>
    <PageSeo />
    <AnalyticsTracker />
    <Suspense fallback={<div role="status" className="min-h-screen flex items-center justify-center bg-background text-gold">Loading...</div>}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Index />} />
          <Route element={<RouteProviders />}>
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/loud-urban-choir" element={<LoudUrbanChoir />} />
            <Route path="/our-work" element={<OurWork />} />
            <Route path="/our-team" element={<OurTeam />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/services/:service" element={<ServiceDetails />} />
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
