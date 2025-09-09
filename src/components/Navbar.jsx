import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X, ChevronRight } from "lucide-react";

const logoSrc = "/logo-forga.png"; // en /public

const link = ({ isActive }) =>
  "text-sm font-medium px-2 py-1 rounded-md " +
  (isActive ? "text-cyan-700" : "hover:text-cyan-700");

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const go = useNavigate();
  return (
    <div className="fixed top-0 inset-x-0 z-40 bg-white/80 backdrop-blur border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <button onClick={() => go("/")} className="flex items-center gap-3">
            <img src={logoSrc} className="w-9 h-9 rounded-xl object-contain ring-1 ring-black/5 bg-white" />
            <span className="font-semibold tracking-tight">FORGA</span>
          </button>

          <div className="hidden md:flex items-center gap-6">
            <NavLink to="/" className={link}>Inicio</NavLink>
            <NavLink to="/quienes-somos" className={link}>Quiénes Somos</NavLink>
            <NavLink to="/servicios" className={link}>Servicios</NavLink>
            <NavLink to="/proyectos" className={link}>Proyectos</NavLink>
            <NavLink to="/contacto" className={link}>Contacto</NavLink>
            <NavLink to="/contacto" className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-semibold bg-cyan-700 text-white hover:bg-cyan-800 shadow">
              ¡Cotiza ahora! <ChevronRight className="w-4 h-4" />
            </NavLink>
          </div>

          <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="md:hidden pb-4 flex flex-col gap-2">
            <NavLink to="/" onClick={()=>setOpen(false)} className={link}>Inicio</NavLink>
            <NavLink to="/quienes-somos" onClick={()=>setOpen(false)} className={link}>Quiénes Somos</NavLink>
            <NavLink to="/servicios" onClick={()=>setOpen(false)} className={link}>Servicios</NavLink>
            <NavLink to="/proyectos" onClick={()=>setOpen(false)} className={link}>Proyectos</NavLink>
            <NavLink to="/contacto" onClick={()=>setOpen(false)} className={link}>Contacto</NavLink>
          </div>
        )}
      </div>
    </div>
  );
}
