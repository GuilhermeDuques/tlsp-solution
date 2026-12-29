"use client";
import { useState } from "react";
import { gravar, ler, type Linha } from "@/lib/banco";
import { exportarCsv } from "@/lib/exportar";
import { brl, type Campo, type Modulo } from "@/lib/modulos";

export default function Crud({ modulo, linhas, fixos = {}, exportar }: { modulo: Modulo; linhas: Linha[]; fixos?: Linha; exportar?: string }) {
  const [editando, setEditando] = useState<Linha | null>(null);
  const [busca, setBusca] = useState("");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  const visiveis = linhas.filter((l) => Object.values(l).join(" ").toLowerCase().includes(busca.toLowerCase()));

  const baixar = () => exportarCsv(exportar!, [
    modulo.campos.map((c) => c.rotulo),
    ...visiveis.map((l) => modulo.campos.map((c) =>
      l[c.nome] != null && c.tipo === "dinheiro" ? Number(l[c.nome]) : l[c.nome])),
  ]);

  async function salvar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSalvando(true); setErro("");
    const form = new FormData(e.currentTarget);
    const dados: Linha = { ...fixos };
    for (const c of modulo.campos.filter((c) => !c.calculado)) {
      if (c.tipo === "arquivo") {
        const file = form.get(c.nome) as File;
        if (!file?.size) continue;
        if (file.size > 1_500_000) { setErro("Na demonstração o arquivo pode ter até 1,5 MB."); setSalvando(false); return; }
        const url = await new Promise<string>((ok) => {
          const leitor = new FileReader();
          leitor.onload = () => ok(String(leitor.result));
          leitor.readAsDataURL(file);
        });
        dados[c.nome] = { arquivo: file.name, url };
      } else {
        const v = String(form.get(c.nome) ?? "").trim();
        dados[c.nome] = v === "" ? null : c.tipo === "dinheiro" || c.tipo === "numero" ? Number(v) : v;
      }
    }
    if (modulo.tabela === "operacional")
      dados.resultado = (dados.contratacao ?? 0) - (dados.valor_execucao ?? 0) - (dados.logistica ?? 0);
    const todas = ler(modulo.tabela);
    const falha = gravar(modulo.tabela, editando!.id
      ? todas.map((l) => (l.id === editando!.id ? { ...l, ...dados } : l))
      : [...todas, { id: crypto.randomUUID(), ...dados }]);
    setSalvando(false);
    if (falha) return setErro(falha);
    setEditando(null);
  }

  function excluir(l: Linha) {
    if (!confirm("Excluir este registro? Não dá pra desfazer.")) return;
    gravar(modulo.tabela, ler(modulo.tabela).filter((x) => x.id !== l.id));
  }

  const celula = (c: Campo, l: Linha) => {
    const v = l[c.nome];
    if (v == null || v === "") return "—";
    if (c.tipo === "arquivo") return <a href={v.url} download={v.arquivo}>Baixar</a>;
    if (c.nome === "situacao") return <span className={v === "Já temos" ? "selo" : "selo alerta"}>{v}</span>;
    if (c.tipo === "dinheiro") return <span className={c.calculado && v < 0 ? "negativo" : ""}>{brl(v)}</span>;
    return v;
  };

  return (
    <section>
      <div className="barra">
        <h2>{modulo.titulo}</h2>
        <input placeholder="Buscar" value={busca} onChange={(e) => setBusca(e.target.value)} />
        {exportar && <button className="secundario" onClick={baixar} disabled={!visiveis.length}>⬇ Exportar</button>}
        <button onClick={() => { setErro(""); setEditando({}); }}>Adicionar</button>
      </div>

      {editando && (
        <form className="card form" onSubmit={salvar} key={editando.id ?? "novo"}>
          {modulo.campos.filter((c) => !c.calculado).map((c) => (
            <label key={c.nome}>
              {c.rotulo}
              {c.tipo === "opcoes" ? (
                <select name={c.nome} defaultValue={editando[c.nome] ?? ""} required={c.obrigatorio}>
                  <option value="">Selecione</option>
                  {c.opcoes!.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : c.tipo === "longo" ? (
                <textarea name={c.nome} defaultValue={editando[c.nome] ?? ""} />
              ) : c.tipo === "arquivo" ? (
                <input type="file" name={c.nome} />
              ) : (
                <input name={c.nome} required={c.obrigatorio}
                  type={c.tipo === "dinheiro" || c.tipo === "numero" ? "number" : "text"}
                  step={c.tipo === "dinheiro" ? "0.01" : "1"}
                  defaultValue={editando[c.nome] ?? (c.nome === "quantidade" ? 1 : "")} />
              )}
            </label>
          ))}
          {erro && <p className="negativo">{erro}</p>}
          <div className="acoes">
            <button disabled={salvando}>{salvando ? "Salvando..." : "Salvar"}</button>
            <button type="button" className="secundario" onClick={() => setEditando(null)}>Cancelar</button>
          </div>
        </form>
      )}

      <div className="card tabela">
        <table>
          <thead><tr>{modulo.campos.map((c) => <th key={c.nome}>{c.rotulo}</th>)}<th /></tr></thead>
          <tbody>
            {visiveis.map((l) => (
              <tr key={l.id}>
                {modulo.campos.map((c) => <td key={c.nome}>{celula(c, l)}</td>)}
                <td className="acoes">
                  <button className="link" onClick={() => { setErro(""); setEditando(l); }}>Editar</button>
                  <button className="link negativo" onClick={() => excluir(l)}>Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!visiveis.length && <p className="vazio">Nada cadastrado ainda.</p>}
      </div>
    </section>
  );
}
