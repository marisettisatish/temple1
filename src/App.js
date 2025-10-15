import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Landing from "./Landing";
import Home from "./Home";
import Tirumala from "./Tirumala";
import KanakaDurga from "./KanakaDurga";
import Annavaram from "./Annavaram";
import Mangalagiri from "./Mangalagiri";
import Kanipakam from "./Kanipakam";
import Srisailam from "./Srisailam";

import TirumalaBooking from "./TirumalaBooking";
import KanakaDurgaBooking from "./KanakaDurgaBooking";
import AnnavaramBooking from "./AnnavaramBooking";
import MangalagiriBooking from "./MangalagiriBooking";
import KanipakamBooking from "./KanipakamBooking";
import SrisailamBooking from "./SrisailamBooking";

import BookingPage from "./BookingPage";
import PaymentPage from "./PaymentPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/home" element={<Home />} />

        {/* Temple Pages */}
        <Route path="/tirumala" element={<Tirumala />} />
        <Route path="/kanakadurga" element={<KanakaDurga />} />
        <Route path="/annavaram" element={<Annavaram />} />
        <Route path="/mangalagiri" element={<Mangalagiri />} />
        <Route path="/kanipakam" element={<Kanipakam />} />
        <Route path="/srisailam" element={<Srisailam />} />

        {/* Booking Pages */}
        <Route path="/tirumala-booking" element={<TirumalaBooking />} />
        <Route path="/kanakadurga-booking" element={<KanakaDurgaBooking />} />
        <Route path="/annavaram-booking" element={<AnnavaramBooking />} />
        <Route path="/mangalagiri-booking" element={<MangalagiriBooking />} />
        <Route path="/kanipakam-booking" element={<KanipakamBooking />} />
        <Route path="/srisailam-booking" element={<SrisailamBooking />} />
        <Route path="/annavaram-booking" element={<AnnavaramBooking />} />

        {/* Common Booking & Payment */}
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/payment" element={<PaymentPage />} />
      </Routes>
    </Router>
  );
}

export default App;
