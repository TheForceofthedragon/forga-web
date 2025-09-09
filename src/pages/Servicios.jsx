import { Building2, ChevronRight, MapPin } from "lucide-react";

export default function Servicios() {
  const items = [
    { title: "Construcción de Obras", desc: "Ejecución integral con control de calidad y seguridad.", icon: <Building2 className="w-5 h-5" /> },
    { title: "Desarrollo Inmobiliario", desc: "Anteproyecto, expediente, ejecución y entrega.", icon: <ChevronRight className="w-5 h-5" /> },
    { title: "Asesoría de Inversión", desc: "Retorno y plusvalía para tu patrimonio.", icon: <MapPin className="w-5 h-5" /> },
    { title: "Remodelaciones Premium", desc: "Interiorismo y revalorización de activos.", icon: <ChevronRight className="w-5 h-5" /> },
  ];
  return (
    <section className="py-20 sm:py-28 bg-neutral-50 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Servicios</h2>
        <p className="mt-3 text-neutral-600 max-w-2xl">Soluciones integrales para vivir, invertir y crecer tu patrimonio.</p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it, i) => (
            <div key={i} className="p-5 rounded-3xl bg-white ring-1 ring-neutral-200 hover:shadow-xl transition">
              <div className="w-10 h-10 rounded-2xl grid place-items-center bg-cyan-50 text-cyan-700">{it.icon}</div>
              <h3 className="mt-4 font-semibold text-lg">{it.title}</h3>
              <p className="mt-1 text-sm text-neutral-600">{it.desc}</p>
              <button className="mt-4 text-sm font-semibold text-cyan-700 inline-flex items-center gap-1">
                Saber más <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
