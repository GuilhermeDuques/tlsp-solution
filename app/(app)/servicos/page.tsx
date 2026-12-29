"use client";
import Crud from "@/components/Crud";
import { useTabela } from "@/lib/banco";
import { SERVICOS } from "@/lib/modulos";

export default function Servicos() {
  return <Crud modulo={SERVICOS} linhas={useTabela("servicos")} />;
}
