// Lo que más se usa parado en la obra, a un toque desde arriba de la ficha.
export function Accesos({ telefono, direccion, conGastos, id }: { telefono: string | null; direccion: string | null; conGastos: boolean; id: string }) {
  const accesos = [
    telefono && { href: `tel:${telefono}`, nombre: "Llamar", dibujo: "M5 4h4l1.5 5-2.5 1.5a11 11 0 0 0 5.5 5.5L15 13.5l5 1.5v4a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z" },
    direccion && {
      href: `https://maps.apple.com/?q=${encodeURIComponent(direccion)}`,
      nombre: "Cómo llegar",
      dibujo: "M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    },
    { href: "#fotos", nombre: "Fotos", dibujo: "M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" },
    conGastos && { href: `/proyectos/${id}/gastos`, nombre: "Gastos", dibujo: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" },
  ].filter((a) => a !== false && a !== null && a !== "") as { href: string; nombre: string; dibujo: string }[];

  return (
    <nav aria-label="Accesos rápidos" className="flex gap-2">
      {accesos.map((a) => (
        <a
          key={a.nombre}
          href={a.href}
          className="flex min-h-16 min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl bg-white px-1 text-center text-xs font-semibold shadow-sm"
        >
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-obra">
            <path d={a.dibujo} />
          </svg>
          {a.nombre}
        </a>
      ))}
    </nav>
  );
}
