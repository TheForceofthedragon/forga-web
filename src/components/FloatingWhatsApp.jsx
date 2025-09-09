export default function FloatingWhatsApp() {
  // Reemplaza por tu número en formato internacional sin “+”
  const phone = "51937234350"; // <-- EJEMPLO: 51 (Perú) + número
  const msg = encodeURIComponent("Hola, me gustaría recibir información.");

  return (
    <a
      href={`https://wa.me/${+51937234350}?text=${msg}`}
      target="_blank"
      rel="noreferrer"
      aria-label="WhatsApp"
      className="group fixed right-4 bottom-4 z-50"
    >
      {/* halo/pulso */}
      <span className="absolute inset-0 rounded-full bg-[#25D366]/40 blur-md opacity-70 group-hover:opacity-100 transition" />
      {/* icono */}
      <div className="relative rounded-full p-4 bg-[#25D366] text-white shadow-lg hover:scale-105 active:scale-95 transition">
        <svg viewBox="0 0 32 32" width="24" height="24" fill="currentColor" aria-hidden="true">
          <path d="M19.1 17.3c-.3-.2-1.8-.9-2-.9s-.4-.1-.6.2-.7.9-.9 1-.3.2-.6.1a6.9 6.9 0 0 1-2-1.2 7 7 0 0 1-1.3-1.6c-.1-.3 0-.5.1-.6l.5-.6c.1-.1.2-.3.1-.5s-.6-1.6-.9-2.2-.5-.5-.7-.5h-.6c-.2 0-.5.1-.7.3a2.5 2.5 0 0 0-.8 1.9 4.2 4.2 0 0 0 .9 2.3 9.9 9.9 0 0 0 3.9 3.6c2.3 1 2.8 1 3.4.9a2.5 2.5 0 0 0 1.7-1.2c.2-.4.2-.9.1-1.1z"/>
          <path d="M16 4a12 12 0 0 0-10.3 18l-1 3.7 3.8-1A12 12 0 1 0 16 4zm0 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-2.9.8.8-2.8-.2-.4A9.8 9.8 0 1 1 16 25.9z"/>
        </svg>
      </div>
    </a>
  );
}
