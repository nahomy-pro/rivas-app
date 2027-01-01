"use client";

import Link from "next/link";

// Si una pantalla falla (casi siempre por la conexión), se explica y se puede reintentar.
export default function ErrorPantalla({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="flex flex-col gap-3 px-4 py-6">
      <div role="alert" className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-1">
          <h1 className="font-titulo text-xl font-bold">No se pudo abrir esta pantalla</h1>
          <p className="text-sm text-texto-suave">Revisá la conexión a internet y probá de nuevo.</p>
        </div>
        <button type="button" onClick={() => retry()} className="h-12 rounded-xl bg-obra font-semibold text-white">
          Probar de nuevo
        </button>
        <Link href="/" className="flex h-12 items-center justify-center rounded-xl border border-borde font-semibold">
          Ir a Proyectos
        </Link>
      </div>
    </main>
  );
}
