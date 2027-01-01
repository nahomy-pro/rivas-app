import Link from "next/link";

// La obra, el sub o el pago ya no existe (por ejemplo, lo borró otra persona).
export default function NoEncontrado() {
  return (
    <main className="flex flex-col gap-3 px-4 py-6">
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-1">
          <h1 className="font-titulo text-xl font-bold">Esto ya no está</h1>
          <p className="text-sm text-texto-suave">Puede que alguien lo haya borrado o que el enlace sea viejo.</p>
        </div>
        <Link href="/" className="flex h-12 items-center justify-center rounded-xl bg-obra font-semibold text-white">
          Ir a Proyectos
        </Link>
      </div>
    </main>
  );
}
