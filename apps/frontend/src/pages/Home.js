import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import homeCopy from "../data/homeCopy";
import hero from "../assets/home/hero.jpg";
import privateImage from "../assets/home/transport.jpg";
import disposition from "../assets/home/disposition.jpg";
import concierge from "../assets/home/concierge.jpg";
import greeter from "../assets/home/greeter.jpg";
import fleet from "../assets/home/fleet.jpg";
import "../styles/Home.css";

const services = [
  { path: "/transport-prive", image: privateImage },
  { path: "/mise-a-disposition", image: disposition },
  { path: "/conciergerie", image: concierge },
  { path: "/greeter", image: greeter }
];

function Arrow({ down = false }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={down ? "cbm-arrow cbm-arrow--down" : "cbm-arrow"}>
      <path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Home() {
  const { i18n } = useTranslation();
  const copy = homeCopy[(i18n.resolvedLanguage || i18n.language || "fr").split("-")[0]] || homeCopy.fr;

  return (
    <main className="cbm-home">
      <section className="cbm-hero" aria-labelledby="home-title">
        <img className="cbm-hero__image" src={hero} alt="" fetchPriority="high" />
        <div className="cbm-hero__shade" />
        <div className="cbm-hero__inner">
          <div className="cbm-hero__copy">
            <p className="cbm-eyebrow cbm-hero__eyebrow"><span />{copy.eyebrow}</p>
            <h1 id="home-title">{copy.title}<em>{copy.accent}</em></h1>
            <p className="cbm-hero__intro">{copy.intro}</p>
            <div className="cbm-hero__actions">
              <Link className="cbm-button cbm-button--gold" to="/reservation">{copy.book}<Arrow /></Link>
              <a className="cbm-button cbm-button--ghost" href="#home-services">{copy.discover}</a>
            </div>
          </div>
          <div className="cbm-hero__foot">
            <a href="#home-services"><Arrow down />{copy.scroll}</a>
            <span>{copy.region}</span>
          </div>
        </div>
      </section>

      <section id="home-services" className="cbm-services">
        <div className="cbm-wrap">
          <div className="cbm-section-heading">
            <div>
              <p className="cbm-eyebrow">{copy.servicesLabel}</p>
              <h2>{copy.servicesTitle} <em>{copy.servicesAccent}</em></h2>
            </div>
            <p className="cbm-section-heading__intro">{copy.servicesIntro}</p>
          </div>
          <div className="cbm-service-grid">
            {services.map((service, index) => (
              <Link className="cbm-service" key={service.path} to={service.path}>
                <div className="cbm-service__image">
                  <img src={service.image} alt="" loading="lazy" />
                  <span className="cbm-service__number">0{index + 1}</span>
                </div>
                <div className="cbm-service__body">
                  <h3>{copy.services[index][0]}</h3>
                  <p>{copy.services[index][1]}</p>
                  <span className="cbm-service__link">{copy.more}<Arrow /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cbm-fleet">
        <div className="cbm-fleet__visual"><img src={fleet} alt="" loading="lazy" /></div>
        <div className="cbm-fleet__copy">
          <p className="cbm-eyebrow">{copy.fleetLabel}</p>
          <h2>{copy.fleetTitle}</h2>
          <p>{copy.fleetText}</p>
          <Link className="cbm-button cbm-button--gold" to="/flotte">{copy.fleetButton}<Arrow /></Link>
        </div>
      </section>

      <section className="cbm-signature">
        <div className="cbm-wrap">
          <p className="cbm-eyebrow">{copy.signatureLabel}</p>
          <h2>{copy.signatureTitle}</h2>
          <div className="cbm-values">
            {copy.values.map(([title, text], index) => (
              <div className="cbm-value" key={index}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div className="cbm-closing">
            <h2>{copy.closing}</h2>
            <div className="cbm-closing__actions">
              <Link className="cbm-button cbm-button--gold" to="/reservation">{copy.book}<Arrow /></Link>
              <Link className="cbm-button cbm-button--ghost" to="/contact">{copy.contact}</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
