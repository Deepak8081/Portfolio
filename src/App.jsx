import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import BackgroundAtmosphere from "./components/BackgroundAtmosphere";
import ScrollToTop from "./components/ScrollToTop";
import { ToastProvider } from "./components/Toast";

function NotFoundPage() {
  return (
    <div className="bg-base min-h-screen text-ink flex flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-signal mb-3">
        404 — Page Not Found
      </p>
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
        This page doesn&apos;t exist.
      </h1>
      <p className="text-slate-300 text-sm max-w-md mb-8">
        The URL you requested could not be found. Return to the portfolio home page to view projects, experience, and contact details.
      </p>
      <a
        href="/"
        className="inline-flex items-center gap-2 bg-signal text-slate-950 font-mono text-xs uppercase tracking-widest font-semibold px-6 py-3 rounded-full hover:bg-signal-light transition-all"
      >
        Back to Home
      </a>
    </div>
  );
}

export default function App({ isNotFound = false }) {
  const unknownPath =
    isNotFound ||
    (typeof window !== "undefined" &&
      window.location.pathname !== "/" &&
      window.location.pathname !== "/index.html");

  if (unknownPath) {
    return <NotFoundPage />;
  }

  return (
    <ToastProvider>
      <div className="bg-base min-h-screen text-ink selection:bg-signal selection:text-base relative selection:font-semibold">
        <BackgroundAtmosphere />
        <CursorGlow />
        <ScrollProgress />
        <ScrollToTop />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Education />
          <Projects />
        </main>
        <Footer />
      </div>
    </ToastProvider>
  );
}
