import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import App from "./app/App.tsx";
import BrochureDigital from "./app/pages/BrochureDigital.tsx";
import BrochureDigitalMobile from "./app/pages/BrochureDigitalMobile.tsx";
import BienvenidosOliv from "./app/pages/BienvenidosOliv.tsx";
import Home from "./app/pages/Home.tsx";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/politica-de-tratamiento-de-datos" element={<App />} />
      <Route path="/brochure-digital" element={<BrochureDigital />} />
      <Route path="/brochure-digital-mobile" element={<BrochureDigitalMobile />} />
      <Route path="/bienvenidos-oliv-cartagena" element={<BienvenidosOliv />} />
    </Routes>
  </BrowserRouter>
);
