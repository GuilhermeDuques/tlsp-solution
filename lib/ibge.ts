import dados from "./municipios.json";

export function municipios(uf: string) {
  return ((dados as Record<string, (string | number)[][]>)[uf] ?? []).map(([id, nome]) => ({ id: Number(id), nome: String(nome) }));
}
