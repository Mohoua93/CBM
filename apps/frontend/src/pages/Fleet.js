import { useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "../styles/Fleet.css";

import fleetHero from "../assets/hero-flotte.png";
import mercedesS from "../assets/ClassS.png";
import mercedesE from "../assets/ClassE.png";
import mercedesV from "../assets/ClassV.png";
import rangeRover from "../assets/RangeRover.png";

const VEHICLES_CATALOG = [
  {
    id: "mercedesSE",
    label: "Classe S",
    img: mercedesS,
    path: "/flotte/mercedes-classe-s",
    passengers: "1 – 3",
    luggage: "2 – 3",
    comfort: "Confort premium",
    fallback: "L’excellence du transport, alliant confort absolu, discrétion et prestations haut de gamme.",
  },
  {
    id: "mercedesE",
    label: "Classe E",
    img: mercedesE,
    path: "/flotte/mercedes-classe-e",
    passengers: "1 – 3",
    luggage: "2 – 3",
    comfort: "Confort élégant",
    fallback: "Une berline élégante et confortable, idéale pour vos déplacements professionnels et privés.",
  },
  {
    id: "mercedesV",
    label: "Classe V",
    img: mercedesV,
    path: "/flotte/mercedes-classe-v",
    passengers: "1 – 7",
    luggage: "5 – 7",
    comfort: "Espace premium",
    fallback: "Un grand espace raffiné pour voyager ensemble avec confort et sérénité.",
  },
  {
    id: "rangeRover",
    label: "Range Rover",
    img: rangeRover,
    path: "/flotte/range-rover",
    passengers: "1 – 3",
    luggage: "3 – 4",
    comfort: "SUV premium",
    fallback: "Le caractère d’un SUV d’exception associé à un confort remarquable.",
  },
];

const Icon = ({ name, className = "" }) => {
  const common = {
    className: `fleet-icon ${className}`,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  const paths = {
    car: <><path d="m5 11 1.4-4.2A2 2 0 0 1 8.3 5.5h7.4a2 2 0 0 1 1.9 1.3L19 11"/><path d="M3.5 11h17v7h-17zM6 18v2m12-2v2M6 14h2m8 0h2"/></>,
    shield: <><path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></>,
    diamond: <><path d="M3 8 7 3h10l4 5-9 13z"/><path d="M3 8h18M7 3l5 18 5-18M7 8l5-5 5 5"/></>,
    wheel: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="m5.6 5.6 4.7 4.7m8.1-4.7-4.7 4.7m-7 6.8 4.5-3.4m7.2 3.4-4.5-3.4"/></>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9z"/>,
    person: <><circle cx="12" cy="7" r="3.5"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></>,
    bag: <><rect x="4" y="7" width="16" height="14" rx="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2m-3 4v5"/></>,
    seat: <><path d="M7 4a2 2 0 0 1 4 0v6l4 2a3 3 0 0 1 1.7 2.7V16H8a3 3 0 0 1-3-3V8"/><path d="M8 16v4m10-4v4M5 20h15"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h3m2 0h3m-8 3h3"/></>,
    arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
    chevronLeft: <path d="m15 18-6-6 6-6"/>,
    chevronRight: <path d="m9 18 6-6-6-6"/>,
  };

  return <svg {...common}>{paths[name]}</svg>;
};

function Fleet() {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const vehicle = VEHICLES_CATALOG[activeIndex];
  const description = t(`fleetPage.vehicles.${vehicle.id}.text`, { defaultValue: vehicle.fallback });
  const vehicleTitle = t(`fleetPage.vehicles.${vehicle.id}.title`, { defaultValue: vehicle.label });

  const selectVehicle = (index) => {
    setActiveIndex((index + VEHICLES_CATALOG.length) % VEHICLES_CATALOG.length);
  };

  return (
    <main className="fleet-page">
      <section className="fleet" aria-label={t("fleetPage.hero.eyebrow", { defaultValue: "Notre flotte" })}>
        <motion.section
          className="fleet-hero"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          style={{ backgroundImage: `url(${fleetHero})` }}
        >
          <div className="fleet-hero__overlay" />
          <div className="fleet-hero__content">
            <motion.p className="fleet-hero__eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <span />{t("fleetPage.hero.eyebrow", { defaultValue: "Notre flotte" })}<span />
            </motion.p>
            <motion.h1 className="fleet-hero__title" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              {t("fleetPage.hero.title", { defaultValue: "Des véhicules d’exception" })}
            </motion.h1>
            <motion.p className="fleet-hero__subtitle" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
              {t("fleetPage.hero.subtitle", { defaultValue: "Confort, élégance et polyvalence pour tous vos besoins de mobilité." })}
            </motion.p>
            <div className="fleet-benefits" aria-label="Nos engagements">
              {[
                ["shield", "Confort"],
                ["diamond", "Discrétion"],
                ["wheel", "Polyvalence"],
                ["star", "Haut de gamme"],
              ].map(([icon, label]) => (
                <div className="fleet-benefit" key={label}><Icon name={icon} /><span>{label}</span></div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section className="fleet-showcase" id="fleet-grid" aria-label="Véhicules de la flotte" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25 }}>
          <nav className="fleet-selector" aria-label="Choisir une catégorie de véhicule">
            {VEHICLES_CATALOG.map((item, index) => (
              <button className={`fleet-selector__item${index === activeIndex ? " is-active" : ""}`} type="button" key={item.id} onClick={() => selectVehicle(index)} aria-pressed={index === activeIndex}>
                <Icon name="car" /><span>{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="fleet-showcase__image-wrap" key={vehicle.id}>
            <motion.img className="fleet-showcase__image" src={vehicle.img} alt={t(`fleetPage.vehicles.${vehicle.id}.alt`, { defaultValue: vehicle.label })} initial={{ opacity: 0, scale: 1.025 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.35 }} />
          </div>

          <div className="fleet-showcase__details" key={`${vehicle.id}-details`}>
            <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35 }}>
              <h2 className="fleet-showcase__title">{vehicleTitle}</h2>
              <p className="fleet-showcase__description">{description}</p>
              <div className="fleet-specs">
                <div className="fleet-spec"><Icon name="person"/><span><strong>{vehicle.passengers}</strong><small>passagers</small></span></div>
                <div className="fleet-spec"><Icon name="bag"/><span><strong>{vehicle.luggage}</strong><small>bagages</small></span></div>
                <div className="fleet-spec"><Icon name="seat"/><span><strong>{vehicle.comfort}</strong></span></div>
              </div>
              <Link to={vehicle.path} className="fleet-showcase__cta">Découvrir ce véhicule<Icon name="arrow" /></Link>
            </motion.div>
            <div className="fleet-showcase__controls">
              <span className="fleet-showcase__count">{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(VEHICLES_CATALOG.length).padStart(2, "0")}</span>
              <button type="button" aria-label="Véhicule précédent" onClick={() => selectVehicle(activeIndex - 1)}><Icon name="chevronLeft" /></button>
              <button type="button" aria-label="Véhicule suivant" onClick={() => selectVehicle(activeIndex + 1)}><Icon name="chevronRight" /></button>
            </div>
          </div>
        </motion.section>
      </section>
    </main>
  );
}

export default Fleet;
