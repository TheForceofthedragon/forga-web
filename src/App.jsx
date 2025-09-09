import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import FloatingWhatsApp from "./components/FloatingWhatsApp.jsx";

// Páginas
import Inicio from "./pages/Inicio.jsx";
import QuienesSomos from "./pages/QuienesSomos.jsx";
import Servicios from "./pages/Servicios.jsx";
import Proyectos from "./pages/Proyectos.jsx";
import Contacto from "./pages/Contacto.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <Navbar />

      {/* Contenido principal */}
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/quienes-somos" element={<QuienesSomos />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<Inicio />} /> {/* ruta por defecto */}
        </Routes>
      </main>

      {/* Botón flotante de WhatsApp */}
      <FloatingWhatsApp />

      {/* Footer */}
      <Footer />
    </div>
  );
}
