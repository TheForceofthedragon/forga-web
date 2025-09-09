import { Building2, MapPin } from "lucide-react";

export default function Inicio() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="absolute inset-0 -z-10">
        <img src="https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=2069&auto=format&fit=crop"
             className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/70 to-white" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight tracking-tight">
            Construcción e inmobiliaria <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-700 to-sky-500">moderna y confiable</span>
          </h1>
          <p className="mt-4 text-lg text-neutral-600 max-w-xl">
            FORGA Constructora e Inmobiliaria S.A.C. — RUC: 20605371338.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-neutral-500">
            <span className="flex items-center gap-2"><Building2 className="w-4 h-4" /> Experiencia en obras y desarrollo</span>
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Calle 28 de Julio 222 – Arequipa</span>
          </div>
        </div>

        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5 bg-white">
          <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2069&auto=format&fit=crop" className="w-full h-full object-cover"/>
        </div>
      </div>
    </section>
  );
}
