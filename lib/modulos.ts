export type Campo = {
  nome: string; rotulo: string;
  tipo?: "texto" | "longo" | "dinheiro" | "numero" | "opcoes" | "arquivo";
  opcoes?: string[]; obrigatorio?: boolean; calculado?: boolean;
};
export type Modulo = { tabela: string; titulo: string; campos: Campo[] };

export const MODULOS: Record<string, Modulo> = {
  adm: { tabela: "pessoas", titulo: "Administrativo", campos: [
    { nome: "nome", rotulo: "Nome", obrigatorio: true },
    { nome: "cargo", rotulo: "Cargo", tipo: "opcoes", obrigatorio: true, opcoes: ["Diretor", "Gerente administrativo", "Gerente de tecnologia", "Gerente operacional", "Optometrista", "Técnico operacional", "Motorista", "Auxiliar administrativo", "Outro"] },
    { nome: "contato", rotulo: "Contato" },
  ] },
  logistica: { tabela: "logistica", titulo: "Logística", campos: [
    { nome: "categoria", rotulo: "Categoria", tipo: "opcoes", obrigatorio: true, opcoes: ["Veículo", "Hospedagem", "Locação de imóvel", "Mobiliário", "Combustível", "Fornecedor", "Outro"] },
    { nome: "nome", rotulo: "Nome", obrigatorio: true },
    { nome: "contato", rotulo: "Contato" },
    { nome: "valor", rotulo: "Valor", tipo: "dinheiro" },
    { nome: "observacoes", rotulo: "Observações", tipo: "longo" },
  ] },
  patrimonio: { tabela: "patrimonio", titulo: "Patrimônio", campos: [
    { nome: "nome", rotulo: "Item", obrigatorio: true },
    { nome: "tipo", rotulo: "Tipo", tipo: "opcoes", obrigatorio: true, opcoes: ["Equipamento", "Material de consumo", "Veículo"] },
    { nome: "situacao", rotulo: "Situação", tipo: "opcoes", obrigatorio: true, opcoes: ["Já temos", "A adquirir"] },
    { nome: "quantidade", rotulo: "Qtd", tipo: "numero", obrigatorio: true },
    { nome: "valor_total", rotulo: "Valor total", tipo: "dinheiro" },
    { nome: "no_orcamento", rotulo: "No orçamento", tipo: "opcoes", obrigatorio: true, opcoes: ["Sim", "Não"] },
    { nome: "tombamento", rotulo: "Tombamento" },
    { nome: "forma_compra", rotulo: "Forma de compra" },
    { nome: "documentacao", rotulo: "Documentação" },
    { nome: "exames", rotulo: "Exames que faz", tipo: "longo" },
    { nome: "foto", rotulo: "Foto", tipo: "arquivo" },
  ] },
  contratos: { tabela: "contratos", titulo: "Contratos", campos: [
    { nome: "nome", rotulo: "Nome", obrigatorio: true },
    { nome: "pasta", rotulo: "Pasta", tipo: "opcoes", obrigatorio: true, opcoes: ["Fornecedores", "Para executar"] },
    { nome: "arquivo", rotulo: "Arquivo", tipo: "arquivo" },
  ] },
};

export const SERVICOS: Modulo = { tabela: "servicos", titulo: "Serviços", campos: [
  { nome: "categoria", rotulo: "Categoria", tipo: "opcoes", obrigatorio: true, opcoes: ["Oftalmologia", "Mutirão OCI", "Mutirão geral"] },
  { nome: "nome", rotulo: "Serviço ou exame", obrigatorio: true },
  { nome: "descricao", rotulo: "Descrição", tipo: "longo" },
] };

export const RECURSOS: Modulo = { tabela: "recursos", titulo: "Recurso execução", campos: [
  { nome: "recurso_mac", rotulo: "Recurso MAC", tipo: "dinheiro" },
  { nome: "recurso_pap", rotulo: "Recurso PAP", tipo: "dinheiro" },
  { nome: "objeto", rotulo: "Objeto", tipo: "longo" },
  { nome: "tipo_execucao", rotulo: "Tipo de execução", tipo: "opcoes", opcoes: ["OCI", "Livre"] },
  { nome: "contato_responsavel", rotulo: "Contato responsável" },
  { nome: "observacoes", rotulo: "Observações", tipo: "longo" },
] };

export const OPERACIONAL: Modulo = { tabela: "operacional", titulo: "Operacional", campos: [
  { nome: "servico", rotulo: "Serviço / mutirão", obrigatorio: true },
  { nome: "contratacao", rotulo: "Contratação", tipo: "dinheiro" },
  { nome: "executor", rotulo: "Executor parceiro" },
  { nome: "valor_execucao", rotulo: "Valor da execução", tipo: "dinheiro" },
  { nome: "logistica", rotulo: "Logística", tipo: "dinheiro" },
  { nome: "responsavel", rotulo: "Responsável execução" },
  { nome: "custeio_inicial", rotulo: "Custeio inicial", tipo: "dinheiro" },
  { nome: "resultado", rotulo: "Resultado", tipo: "dinheiro", calculado: true },
] };

export const UFS: Record<string, { nome: string; codigo: number }> = {
  ba: { nome: "Bahia", codigo: 29 },
  pe: { nome: "Pernambuco", codigo: 26 },
  al: { nome: "Alagoas", codigo: 27 },
  se: { nome: "Sergipe", codigo: 28 },
};

export const brl = (v: unknown) => Number(v ?? 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
