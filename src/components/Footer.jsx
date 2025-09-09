import { MapPin, Mail, Facebook, Instagram } from "lucide-react";
const logoSrc = "/logo-forga.png";

export default function Footer() {
  return (
    <footer className="relative mt-16">
      {/* Separador ondulado para distinguir el footer */}
      <div className="absolute -top-8 left-0 right-0">
        <svg viewBox="0 0 1440 80" className="w-full h-20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,64 C240,0 480,0 720,64 C960,128 1200,128 1440,64 L1440,80 L0,80 Z" fill="rgb(17 24 39)" />
        </svg>
      </div>

      <div className="bg-neutral-900 text-neutral-300 pt-14 pb-10 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3">
                <img src={logoSrc} alt="FORGA" className="w-9 h-9 rounded-xl object-contain ring-1 ring-white/10 bg-white" />
                <span className="font-semibold text-white">FORGA</span>
              </div>
              <p className="mt-3 text-sm">RUC: 20605371338</p>
              <p className="mt-1 text-sm">Calle 28 de Julio N° 222, Of. 303 – Arequipa</p>
            </div>

            <div>
              <h4 className="font-semibold text-white">Navegación</h4>
              <ul className="mt-3 space-y-2 text-sm">
                <li><a className="hover:text-white/90" href="/">Inicio</a></li>
                <li><a className="hover:text-white/90" href="/quienes-somos">Quiénes Somos</a></li>
                <li><a className="hover:text-white/90" href="/servicios">Servicios</a></li>
                <li><a className="hover:text-white/90" href="/proyectos">Proyectos</a></li>
                <li><a className="hover:text-white/90" href="/contacto">Contacto</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white">Contacto</h4>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Arequipa – Perú</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> contacto@forgaconstructora.pe</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white">Síguenos</h4>
              <div className="mt-3 flex items-center gap-3">
                <a aria-label="Facebook" href="https://www.facebook.com/profile.php?id=61579298645579" target="_blank" rel="noreferrer"
                   className="p-2 rounded-xl ring-1 ring-white/15 hover:bg-white/10 text-white">
                  <Facebook className="w-5 h-5" />
                </a>
                <a aria-label="Instagram" href="https://www.instagram.com/forgaconstructora" target="_blank" rel="noreferrer"
                   className="p-2 rounded-xl ring-1 ring-white/15 hover:bg-white/10 text-white">
                  <Instagram className="w-5 h-5" />
                </a>
                <a aria-label="TikTok" href="https://www.tiktok.com/@forga.constructora?_t=ZS-8ysgWGKifMv&_r=1" target="_blank" rel="noreferrer"
                   className="p-2 rounded-xl ring-1 ring-white/15 hover:bg-white/10 text-white">
                  <svg viewBox="0 0 48 48" className="w-5 h-5" fill="currentColor"><path d="M41 19.6a13.6 13.6 0 0 1-8.6-3v13.3A9.1 9.1 0 1 1 23.9 21v5.7a3.8 3.8 0 1 0 2.8 3.7V4h5.7a8 8 0 0 0 8 7.9V19.6z"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 text-xs flex flex-col sm:flex-row items-center justify-between gap-3">
            <p>© {new Date().getFullYear()} FORGA. Todos los derechos reservados.</p>
            <p className="text-white/70">Sitio informativo y estático (sin base de datos).</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
