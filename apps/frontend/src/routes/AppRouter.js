import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Fleet from "../pages/Fleet";
import Booking from "../pages/Booking";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";
import Availability from "../pages/Availability";
import Greeter from "../pages/Greeter";
import Concierge from "../pages/Concierge";
import PrivateTransport from "../pages/PrivateTransport";

// 🔽 IMPORT DES PAGES VÉHICULES
import MercedesClasseS from "../pages/MercedesClasseS";
import MercedesClasseE from "../pages/MercedesClasseE";
import MercedesClasseV from "../pages/MercedesClasseV";
import RangeRover from "../pages/RangeRover";

import ScrollToTop from "../components/ScrollToTop";

function AppRouter() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        {/* ROUTES PRINCIPALES */}
        <Route path="/" element={<Home />} />
        <Route path="/a-propos" element={<About />} />
        <Route path="/flotte" element={<Fleet />} />
        <Route path="/reservation" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/mise-a-disposition" element={<Availability />} />
        <Route path="/greeter" element={<Greeter />} />
        <Route path="/conciergerie" element={<Concierge />} />
        <Route path="/transport-prive" element={<PrivateTransport />} />

        {/* 🔽 ROUTES VÉHICULES */}
        <Route path="/flotte/mercedes-classe-s" element={<MercedesClasseS />} />
        <Route path="/flotte/mercedes-classe-e" element={<MercedesClasseE />} />
        <Route path="/flotte/mercedes-classe-v" element={<MercedesClasseV />} />
        <Route path="/flotte/range-rover" element={<RangeRover />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default AppRouter;
