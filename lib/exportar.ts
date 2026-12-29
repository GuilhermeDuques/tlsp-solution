// CSV no padrão do Excel em português: separador ";", vírgula decimal e BOM para os acentos.
export function exportarCsv(arquivo: string, linhas: unknown[][]) {
  const celula = (v: unknown) => {
    if (typeof v === "number") return v.toFixed(2).replace(".", ",");
    let s = String(v ?? "");
    if (/^[=+\-@]/.test(s)) s = "'" + s; // evita que o Excel trate texto como fórmula
    return `"${s.replace(/"/g, '""')}"`;
  };
  const csv = "\uFEFF" + linhas.map((l) => l.map(celula).join(";")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${arquivo}.csv`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
