import { ChevronRight } from "lucide-react";

export default function Proyectos() {
  const cards = [
    { title: "Residencial Horizonte", city: "Arequipa", img: "ResidencialHorizonte.jpg", tags: ["Residencial","Entrega 2026"] },
    { title: "Parque Central", city: "Lima", img: "ParqueCentral.png", tags: ["Mixto","Pre-venta"] },
    { title: "Costa Azul", city: "Cusco", img: "CostalAzul.jpg", tags: ["Vacacional","Sostenible"] },
  ];
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Proyectos</h2>
            <p className="mt-3 text-neutral-600 max-w-2xl">Conoce algunos desarrollos recientes y en curso.</p>
          </div>
          <a href="/contacto" className="rounded-full px-5 py-3 bg-neutral-900 text-white font-semibold">Solicitar brochure</a>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <article key={i} className="overflow-hidden rounded-3xl ring-1 ring-neutral-200 bg-white hover:shadow-2xl">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={c.img} alt={c.title} className="w-full h-full object-cover hover:scale-105 transition"/>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-cyan-700">
                  {c.tags.map((t, idx) => <span key={idx} className="px-2 py-1 rounded-full bg-cyan-50 ring-1 ring-cyan-100">{t}</span>)}
                </div>
                <h3 className="mt-3 text-xl font-semibold">{c.title}</h3>
                <p className="text-sm text-neutral-500">{c.city}</p>
                <div className="mt-4 flex items-center justify-between">
                  <button className="text-sm font-semibold inline-flex items-center gap-1">Ver detalles <ChevronRight className="w-4 h-4"/></button>
                  <button className="text-sm font-semibold text-cyan-700">Reservar</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
