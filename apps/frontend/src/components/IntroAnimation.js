import { useEffect, useState } from "react";
import "../styles/IntroAnimation.css";
import logo from "../assets/logo-navbar-transparent.png";

const vehicles = [
  { make: "Mercedes-Benz", model: "Classe S", kind: "sedan" },
  { make: "Mercedes-Benz", model: "Classe V", kind: "van" },
  { make: "Mercedes-Benz", model: "Classe E", kind: "sedan" },
  { make: "Range Rover", model: "Autobiography", kind: "suv" },
];

function Vehicle({ make, model, kind }) {
  const body = {
    sedan: "M20 72 38 67 56 46Q66 34 85 33H157Q174 35 187 49L207 66 234 72 239 86Q237 94 225 95H34Q21 94 19 86Z",
    van: "M20 54 34 48 43 29Q47 21 59 21H173Q184 22 190 34L207 61 235 68 240 86Q238 94 225 95H34Q21 94 19 86Z",
    suv: "M20 63 39 58 51 39Q58 29 73 28H166Q181 30 190 43L208 62 235 69 240 86Q238 94 225 95H34Q21 94 19 86Z",
  }[kind];
  const windows = {
    sedan: "M60 62 74 43Q79 39 89 39H119V62ZM125 39H154Q166 41 176 54L183 62H125Z",
    van: "M47 58 57 34Q59 30 65 30H103V58ZM109 30H169Q177 31 182 41L193 58H109Z",
    suv: "M54 57 66 39Q70 34 78 34H112V57ZM118 34H163Q174 35 181 46L188 57H118Z",
  }[kind];

  return (
    <div className={`intro__vehicle intro__vehicle--${kind}`}>
      <svg viewBox="0 0 260 112" role="img" aria-label={`${make} ${model}`}>
        <defs>
          <linearGradient id={`paint-${kind}-${model.replace(/\W/g, "")}`} x1="0" x2="0.2" y1="0" y2="1">
            <stop offset="0" stopColor="#45515d" />
            <stop offset="0.42" stopColor="#1a2530" />
            <stop offset="1" stopColor="#080e15" />
          </linearGradient>
          <linearGradient id="glass" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#9db2bd" stopOpacity=".72" />
            <stop offset="1" stopColor="#14212d" stopOpacity=".94" />
          </linearGradient>
        </defs>
        <ellipse cx="130" cy="96" rx="115" ry="8" fill="#02060a" opacity=".72" />
        <path d={body} fill={`url(#paint-${kind}-${model.replace(/\W/g, "")})`} stroke="#83909a" strokeWidth="1.5" />
        <path d={windows} fill="url(#glass)" stroke="#8d9ba4" strokeWidth="1" />
        <path d="M109 31V66M187 51 190 67M45 68H206" fill="none" stroke="#a8b2b8" strokeOpacity=".64" strokeWidth="1.3" />
        <path d="M23 77 36 75M222 76 235 78" stroke="#e9d8ae" strokeWidth="3" strokeLinecap="round" />
        <path d="M25 86H37M222 87H236" stroke="#a63d3b" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="65" cy="88" r="14" fill="#090e14" stroke="#6f7a82" strokeWidth="2" />
        <circle cx="65" cy="88" r="5" fill="#9da6ac" />
        <circle cx="198" cy="88" r="14" fill="#090e14" stroke="#6f7a82" strokeWidth="2" />
        <circle cx="198" cy="88" r="5" fill="#9da6ac" />
      </svg>
      <div className="intro__vehicle-name">
        <span>{make}</span>
        <strong>{model}</strong>
      </div>
    </div>
  );
}

function ParisNight() {
  return (
    <svg className="intro__landscape" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="night-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050b16" />
          <stop offset=".58" stopColor="#101d30" />
          <stop offset="1" stopColor="#29384b" />
        </linearGradient>
        <linearGradient id="seine" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#334354" />
          <stop offset="1" stopColor="#08111d" />
        </linearGradient>
        <linearGradient id="tower-light" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#f2d89e" stopOpacity=".95" />
          <stop offset="1" stopColor="#c5944b" stopOpacity=".18" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#night-sky)" />
      <circle cx="1270" cy="145" r="76" fill="#f2d9a1" opacity=".07" />
      <g fill="#d9e4ed" opacity=".58">
        <circle cx="168" cy="103" r="1.6" /><circle cx="329" cy="182" r="1.2" />
        <circle cx="531" cy="92" r="1.5" /><circle cx="760" cy="168" r="1.2" />
        <circle cx="1045" cy="96" r="1.5" /><circle cx="1428" cy="231" r="1.2" />
        <circle cx="92" cy="264" r="1" /><circle cx="904" cy="220" r="1" />
      </g>
      <path d="M0 502H1600V660H0Z" fill="#101b2a" />
      <g fill="#172536" stroke="#334354" strokeWidth="2">
        <path d="M0 442H134V637H0ZM146 467H274V637H146ZM1290 450H1435V637H1290ZM1448 420H1600V637H1448Z" />
      </g>
      <g fill="#d0ac68" opacity=".42">
        <path d="M24 475h8v13h-8zm28 0h8v13h-8zm28 0h8v13h-8zm28 0h8v13h-8zM1320 481h8v13h-8zm28 0h8v13h-8zm28 0h8v13h-8zm28 0h8v13h-8zm64-45h8v14h-8zm28 0h8v14h-8zm28 0h8v14h-8z" />
      </g>
      <g className="intro__eiffel" transform="translate(875 105)">
        <path d="M125 0 114 54 103 77 75 110 93 118 45 191 70 197 8 345H242L180 197 205 191 157 118 175 110 147 77 136 54Z" fill="#101a27" stroke="#c69a55" strokeWidth="3" />
        <path d="M125 0 119 55 88 111 164 111 131 55M75 110 175 110M93 118 157 118M45 191H205M70 197H180M8 345H242M58 197 188 345M192 197 62 345M28 296H222M18 322H232M46 191 205 345M204 191 45 345" fill="none" stroke="url(#tower-light)" strokeWidth="2" />
        <path d="M86 345 102 279H148L164 345M112 279 119 197H131L138 279" fill="none" stroke="#e4c281" strokeOpacity=".7" strokeWidth="2" />
        <g fill="#f6d79a">
          <circle cx="125" cy="0" r="4"/><circle cx="75" cy="110" r="3"/><circle cx="175" cy="110" r="3"/>
          <circle cx="45" cy="191" r="3"/><circle cx="205" cy="191" r="3"/><circle cx="8" cy="345" r="3"/><circle cx="242" cy="345" r="3"/>
        </g>
      </g>
      <rect y="637" width="1600" height="263" fill="url(#seine)" />
      <path d="M0 670Q400 650 800 671T1600 667" fill="none" stroke="#9eb2c4" strokeOpacity=".28" strokeWidth="3" />
      <g opacity=".36" stroke="#d5b06d" strokeWidth="2">
        <path d="M1015 480 996 730M1030 480 1024 790M1050 480 1062 740M1085 480 1112 800M1115 480 1146 731" />
      </g>
      <path d="M0 606H1600V626H0Z" fill="#111a23" stroke="#9a8055" strokeWidth="2" />
      <path d="M0 580H1600" stroke="#a88b5d" strokeWidth="7" opacity=".8" />
      <g stroke="#6e604a" strokeWidth="5" opacity=".86">
        <path d="M0 588V638M130 588V638M260 588V638M390 588V638M520 588V638M650 588V638M780 588V638M910 588V638M1040 588V638M1170 588V638M1300 588V638M1430 588V638M1560 588V638" />
      </g>
      <path d="M0 780Q800 730 1600 780V900H0Z" fill="#070c13" opacity=".7" />
    </svg>
  );
}

function IntroAnimation({ onFinish }) {
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const exitTimer = window.setTimeout(() => setIsLeaving(true), reducedMotion ? 500 : 5800);
    const finishTimer = window.setTimeout(onFinish, reducedMotion ? 900 : 6600);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
    };
  }, [onFinish]);

  const skipIntro = () => {
    setIsLeaving(true);
    window.setTimeout(onFinish, 300);
  };

  return (
    <div className={`intro${isLeaving ? " intro--leaving" : ""}`} role="dialog" aria-modal="true" aria-label="Convoi CBM sur un pont à Paris">
      <div className="intro__scene"><ParisNight /></div>
      <div className="intro__vignette" />
      <div className="intro__brand">
        <img src={logo} alt="CBM Services & Cars" />
        <span>EXCELLENCE · CONFORT · PRESTIGE</span>
      </div>
      <div className="intro__bridge-glow" />
      <div className="intro__convoy" aria-label="Convoi Mercedes Classe S, Classe V, Classe E et Range Rover Autobiography">
        {vehicles.map((vehicle) => <Vehicle key={vehicle.model} {...vehicle} />)}
      </div>
      <div className="intro__bottomline"><span>PARIS</span><i /> <span>DEPUIS 2015</span></div>
      <button className="intro__skip" type="button" onClick={skipIntro}>Passer l’introduction</button>
    </div>
  );
}

export default IntroAnimation;
