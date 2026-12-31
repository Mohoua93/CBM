import { useEffect, useState } from "react";
import "../styles/IntroAnimation.css";
import logo from "../assets/logo-navbar-transparent.png";

// Stock footage: Pexels 32143669, "Luxury Cars Parked Outside Four Seasons Hotel".
function IntroAnimation({ onFinish }) {
  const [isLeaving, setIsLeaving] = useState(false);
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const exitTimer = window.setTimeout(
      () => setIsLeaving(true),
      prefersReducedMotion ? 250 : 5600,
    );
    const finishTimer = window.setTimeout(
      onFinish,
      prefersReducedMotion ? 700 : 6400,
    );

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onFinish, prefersReducedMotion]);

  const skipIntro = () => {
    setIsLeaving(true);
    window.setTimeout(onFinish, 350);
  };

  return (
    <div
      className={`intro${isLeaving ? " intro--leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Introduction CBM Services & Cars"
    >
      <video
        className="intro__video"
        autoPlay={!prefersReducedMotion}
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source
          src={`${process.env.PUBLIC_URL}/intro-hotel-mercedes.mp4`}
          type="video/mp4"
        />
      </video>
      <div className="intro__overlay" />
      <div className="intro__brand">
        <img src={logo} alt="CBM Services & Cars" />
        <span>EXCELLENCE · CONFORT · PRESTIGE</span>
      </div>
      <div className="intro__bottomline" aria-hidden="true">
        <span>CHAUFFEUR PRIVÉ</span>
        <i />
        <span>SERVICE PREMIUM</span>
      </div>
      <button className="intro__skip" type="button" onClick={skipIntro}>
        Passer l’introduction
      </button>
    </div>
  );
}

export default IntroAnimation;
