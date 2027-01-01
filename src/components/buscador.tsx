import Form from "next/form";
import Link from "next/link";

// Buscador de las listas. Usa next/form para no recargar toda la app al buscar.
export function Buscador({
  ruta,
  busqueda,
  etiqueta,
  ejemplo,
  sinBusqueda = ruta,
  children,
}: {
  ruta: string;
  busqueda: string;
  etiqueta: string;
  ejemplo: string;
  /** Adónde va la × (la misma lista, sin la búsqueda). */
  sinBusqueda?: string;
  children?: React.ReactNode;
}) {
  return (
    <Form role="search" action={ruta} className="relative">
      {children}
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-texto-suave">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        name="q"
        defaultValue={busqueda}
        key={busqueda}
        enterKeyHint="search"
        autoComplete="off"
        aria-label={etiqueta}
        placeholder={ejemplo}
        className="h-11 w-full rounded-xl bg-white pr-11 pl-10 text-base text-tinta outline-none focus:ring-2 focus:ring-marca [&::-webkit-search-cancel-button]:hidden"
      />
      {busqueda && (
        <Link
          href={sinBusqueda}
          aria-label="Borrar la búsqueda"
          className="absolute top-0 right-0 flex size-11 items-center justify-center text-xl text-texto-suave"
        >
          ×
        </Link>
      )}
    </Form>
  );
}
