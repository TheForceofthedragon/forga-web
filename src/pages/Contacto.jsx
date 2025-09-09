import { MapPin, Phone, Mail } from "lucide-react";

export default function Contacto() {
  return (
    <section className="py-20 sm:py-28 bg-neutral-50 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Contacto</h2>
          <p className="mt-3 text-neutral-600 max-w-xl">¿Tienes un terreno, buscas tu hogar o deseas invertir? Conversemos.</p>
          <div className="mt-6 space-y-3 text-sm">
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Calle 28 de Julio N° 222, Of. 303, Cercado – Arequipa</p>
            <p className="flex items-center gap-2"><Phone className="w-4 h-4" /> — {/* agrega número cuando lo tengas */}</p>
            <p className="flex items-center gap-2"><Mail className="w-4 h-4" /> contacto@forgaconstructora.pe</p>
          </div>
          <div className="mt-6 rounded-2xl overflow-hidden ring-1 ring-neutral-200">
            <iframe
              src="https://www.google.com/maps?q=Calle%2028%20de%20Julio%20222%20Arequipa&output=embed"
              className="w-full h-56" loading="lazy" title="Mapa FORGA"
            />
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const subject = encodeURIComponent("Consulta desde la web");
            const body = encodeURIComponent(`Nombre: ${f.get("name")}\nEmail: ${f.get("email")}\n\n${f.get("message")}`);
            window.location.href = `mailto:contacto@forgaconstructora.pe?subject=${subject}&body=${body}`;
          }}
          className="p-6 rounded-3xl bg-white ring-1 ring-neutral-200 shadow"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Nombre</label>
              <input name="name" required className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-600"/>
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <input type="email" name="email" required className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-600"/>
            </div>
          </div>
          <div className="mt-4">
            <label className="text-sm font-medium">Mensaje</label>
            <textarea name="message" rows={5} required className="mt-1 w-full rounded-xl border border-neutral-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-600"/>
          </div>
          <button type="submit" className="mt-4 rounded-full px-5 py-3 bg-cyan-700 text-white font-semibold hover:bg-cyan-800">Enviar</button>
        </form>
      </div>
    </section>
  );
}
