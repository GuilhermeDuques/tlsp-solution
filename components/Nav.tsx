"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Sair from "./Sair";

const GRUPOS = [
  ["Empresa", [["/empresa/contato", "✉", "Contato"], ["/empresa/adm", "◉", "ADM"], ["/empresa/logistica", "➤", "Logística"], ["/empresa/patrimonio", "◆", "Patrimônio"], ["/empresa/contratos", "▤", "Contratos"]]],
  ["Operação", [["/servicos", "✚", "Serviços"], ["/agenda", "▦", "Agenda"]]],
] as const;

export default function Nav() {
  const rota = usePathname();
  return (
    <nav>
      <Link href="/" className="marca">TLPS</Link>
      <Link href="/" className={rota === "/" ? "atual" : ""}>⌂ Início</Link>
      {GRUPOS.map(([grupo, itens]) => [
        <span key={grupo} className="grupo">{grupo}</span>,
        ...itens.map(([href, icone, nome]) => (
          <Link key={href} href={href} className={rota.startsWith(href) ? "atual" : ""}>{icone} {nome}</Link>
        )),
      ])}
      <Sair />
    </nav>
  );
}
