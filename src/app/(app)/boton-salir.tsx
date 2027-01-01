"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function BotonSalir() {
  const router = useRouter();

  async function salir() {
    // Está al lado de "Respaldo": un toque sin querer obligaba a entrar de nuevo con el código.
    if (!confirm("¿Cerrar la sesión? Para volver a entrar vas a necesitar la contraseña y el código.")) return;
    await createClient().auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  return (
    <button type="button" onClick={salir} className="min-h-11 px-2 text-sm text-stone-300 underline">
      Salir
    </button>
  );
}
