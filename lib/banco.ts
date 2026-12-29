"use client";
// Versão de demonstração: os dados ficam no navegador (localStorage), não há servidor.
import { useEffect, useState } from "react";

export type Linha = Record<string, any>;
const EVENTO = "tlps:dados";

const item = (nome: string, situacao: string, valor_total: number, quantidade = 1) =>
  ({ id: nome, nome, tipo: "Equipamento", situacao, quantidade, valor_total, no_orcamento: "Sim" });

const INICIAL: Record<string, Linha[]> = {
  patrimonio: [
    item("OCT (médio)", "A adquirir", 300000),
    item("Autorrefrator", "Já temos", 35000),
    item("Paquímetro portátil", "A adquirir", 15000),
    item("Topógrafo", "A adquirir", 60000),
    item("Retinógrafo portátil digital", "A adquirir", 25000),
    item("Lâmpada de fenda com mesa", "A adquirir", 30000),
    item("Greens", "Já temos", 9000),
    item("Coluna portátil", "Já temos", 1800),
    item("Oftalmoscópio", "Já temos", 1500),
    item("Confecção de cases", "A adquirir", 8000, 6),
    ...["Van mista", "Fiorino", "Veículo de passeio"].map((nome) =>
      ({ id: nome, nome, tipo: "Veículo", situacao: "A adquirir", quantidade: 1, no_orcamento: "Não" })),
  ],
};

export function ler(tabela: string): Linha[] {
  try {
    const salvo = localStorage.getItem(`tlps:${tabela}`);
    if (salvo) return JSON.parse(salvo);
  } catch {}
  return INICIAL[tabela] ?? [];
}

export function gravar(tabela: string, linhas: Linha[]): string {
  try {
    localStorage.setItem(`tlps:${tabela}`, JSON.stringify(linhas));
  } catch {
    return "Não foi possível salvar. O navegador ficou sem espaço (arquivo grande demais?).";
  }
  dispatchEvent(new Event(EVENTO));
  return "";
}

export function useTabela(tabela: string) {
  const [linhas, setLinhas] = useState<Linha[]>([]);
  useEffect(() => {
    const atualizar = () => setLinhas(ler(tabela));
    atualizar();
    addEventListener(EVENTO, atualizar);
    return () => removeEventListener(EVENTO, atualizar);
  }, [tabela]);
  return linhas;
}
