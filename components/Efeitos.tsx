"use client";
import { useEffect, useState } from "react";
import { brl } from "@/lib/modulos";

export function Luz() {
  useEffect(() => {
    const mover = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>("a.card, .kpi");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    addEventListener("pointermove", mover);
    return () => removeEventListener("pointermove", mover);
  }, []);
  return null;
}

export function Contador({ valor }: { valor: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let quadro = 0;
    const inicio = performance.now();
    const passo = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - inicio) / 1200));
      setV(valor * (1 - (1 - p) ** 3));
      if (p < 1) quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [valor]);
  return <>{brl(v)}</>;
}
