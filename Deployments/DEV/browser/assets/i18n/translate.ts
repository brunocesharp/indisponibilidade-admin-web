import { ExemploI } from "./componentes/exemplo-l";
import { ExemploII } from "./componentes/exemplo-ll";
import { Botao } from "./comum/botao";
import { Calendario } from "./comum/calendario";
import { Excecao } from "./comum/exececao";
import { Formulario } from "./comum/formulario";
import { Mensagem } from "./comum/mensagem";
import { Menu } from "./comum/menu";
import { Tabelas } from "./comum/tabela";


export const Translate = {
  ...Botao,
  ...Calendario,
  ...Excecao,
  ...Mensagem,
  ...Menu,
  ...Tabelas,
  ...ExemploI,
  ...ExemploII,
  ...Formulario,
}