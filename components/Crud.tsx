"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { exportarCsv } from "@/lib/exportar";
import { brl, type Campo, type Modulo } from "@/lib/modulos";

type Linha = Record<string, any>;

export default function Crud({ modulo, linhas, fixos = {}, exportar }: { modulo: Modulo; linhas: Linha[]; fixos?: Linha; exportar?: string }) {
  const router = useRouter();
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
    const db = supabaseBrowser();
    const dados: Linha = { ...fixos };
    let enviado = "";
    for (const c of modulo.campos.filter((c) => !c.calculado)) {
      if (c.tipo === "arquivo") {
        const file = form.get(c.nome) as File;
        if (!file?.size) continue;
        const ext = file.name.includes(".") ? "." + file.name.split(".").pop() : "";
        enviado = `${modulo.tabela}/${crypto.randomUUID()}${ext}`;
        const { error } = await db.storage.from("arquivos").upload(enviado, file);
        if (error) { setErro(error.message); setSalvando(false); return; }
        dados[c.nome] = enviado;
      } else {
        const v = String(form.get(c.nome) ?? "").trim();
        dados[c.nome] = v === "" ? null : c.tipo === "dinheiro" || c.tipo === "numero" ? Number(v) : v;
      }
    }
    const { error } = editando!.id
      ? await db.from(modulo.tabela).update(dados).eq("id", editando!.id)
      : await db.from(modulo.tabela).insert(dados);
    setSalvando(false);
    if (error) {
      if (enviado) await db.storage.from("arquivos").remove([enviado]);
      return setErro(error.message);
    }
    const arquivo = modulo.campos.find((c) => c.tipo === "arquivo");
    if (enviado && arquivo && editando![arquivo.nome]) await db.storage.from("arquivos").remove([editando![arquivo.nome]]);
    setEditando(null);
    router.refresh();
  }

  async function excluir(l: Linha) {
    if (!confirm("Excluir este registro? Não dá pra desfazer.")) return;
    const db = supabaseBrowser();
    const { error } = await db.from(modulo.tabela).delete().eq("id", l.id);
    if (error) return alert(error.message);
    const paths = modulo.campos.filter((c) => c.tipo === "arquivo" && l[c.nome]).map((c) => l[c.nome]);
    if (paths.length) await db.storage.from("arquivos").remove(paths);
    router.refresh();
  }

  async function abrir(path: string) {
    const { data, error } = await supabaseBrowser().storage.from("arquivos").createSignedUrl(path, 60);
    if (error) return alert(error.message);
    window.location.assign(data.signedUrl);
  }

  const celula = (c: Campo, l: Linha) => {
    const v = l[c.nome];
    if (v == null || v === "") return "—";
    if (c.tipo === "arquivo") return <button className="link" onClick={() => abrir(v)}>Abrir</button>;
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
