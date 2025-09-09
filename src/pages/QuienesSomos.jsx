export default function QuienesSomos() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Quiénes Somos</h2>
          <p className="mt-4 text-neutral-600">
            Equipo de arquitectos e ingenieros con experiencia en construcción, desarrollo inmobiliario y remodelaciones premium.
          </p>
          <ul className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
            <li className="p-4 rounded-2xl ring-1 ring-neutral-200 bg-white">• Transparencia en cada etapa</li>
            <li className="p-4 rounded-2xl ring-1 ring-neutral-200 bg-white">• Diseño centrado en las personas</li>
            <li className="p-4 rounded-2xl ring-1 ring-neutral-200 bg-white">• Procesos sostenibles</li>
            <li className="p-4 rounded-2xl ring-1 ring-neutral-200 bg-white">• Postventa y garantía real</li>
          </ul>
        </div>
        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
          <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover"/>
        </div>
      </div>
    </section>
  );
}
