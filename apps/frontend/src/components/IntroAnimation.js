import { useEffect, useRef } from "react";
import logo from "../assets/logo-navbar-transparent.png";
import "../styles/IntroAnimation.css";

const STORAGE_KEY = "cbm-logo-intro-v1";
const DURATION_MS = 2600;

export function shouldPlayIntro() {
  if (window.location.pathname !== "/") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return !sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return true;
  }
}

function IntroAnimation({ onFinish }) {
  const finished = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (finished.current) return;
      finished.current = true;
      try { sessionStorage.setItem(STORAGE_KEY, "1"); } catch { /* stockage indisponible */ }
      onFinish?.();
    };
    const timer = window.setTimeout(finish, DURATION_MS);
    const onKeyDown = (event) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") finish();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onFinish]);

  return (
    <div className="intro" role="presentation">
      <div className="intro__glow" />
      <div className="intro__content">
        <img className="intro__logo" src={logo} alt="CBM Services & Cars" />
        <span className="intro__rule" />
        <p className="intro__tagline">L’élégance de vos déplacements</p>
      </div>
      <button
        className="intro__skip"
        type="button"
        onClick={() => {
          finished.current = true;
          try { sessionStorage.setItem(STORAGE_KEY, "1"); } catch { /* stockage indisponible */ }
          onFinish?.();
        }}
        aria-label="Passer l’introduction"
      >
        Passer <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}

export default IntroAnimation;
