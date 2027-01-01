"use client";

import { createContext, useContext, useState } from "react";

const Avisar = createContext<(texto: string) => void>(() => {});
export const useAvisar = () => useContext(Avisar);

// Al anotar un pago, la tarjeta del sub desaparece: este aviso queda arriba para confirmar que se guardó.
export function AvisosDePago({ children }: { children: React.ReactNode }) {
  const [texto, setTexto] = useState<string | null>(null);
  return (
    <Avisar value={setTexto}>
      <div role="status" className={texto ? "sticky top-3 z-10" : "sr-only"}>
        {texto && (
          <p className="rounded-xl border border-green-200 bg-green-50 px-3.5 py-3 text-sm font-semibold text-green-800 shadow-sm">
            {texto}
          </p>
        )}
      </div>
      {children}
    </Avisar>
  );
}
