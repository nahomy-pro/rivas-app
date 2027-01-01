// Se muestra mientras llegan los datos: la silueta de la pantalla (franja verde y tarjetas).
export default function Cargando() {
  return (
    <div role="status" className="flex flex-1 flex-col">
      <span className="sr-only">Cargando…</span>
      <div aria-hidden="true" className="franja flex flex-col gap-3 px-5 pt-2 pb-5">
        <div className="h-7 w-44 rounded-lg bg-tinta-suave motion-safe:animate-pulse" />
        <div className="h-4 w-60 rounded-lg bg-tinta-suave motion-safe:animate-pulse" />
      </div>
      <div aria-hidden="true" className="flex flex-col gap-3 px-4 py-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-2.5 rounded-2xl bg-white p-4 shadow-sm">
            <div className="h-4 w-3/5 rounded bg-stone-200 motion-safe:animate-pulse" />
            <div className="h-3.5 w-4/5 rounded bg-stone-100 motion-safe:animate-pulse" />
            <div className="h-3.5 w-2/5 rounded bg-stone-100 motion-safe:animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
