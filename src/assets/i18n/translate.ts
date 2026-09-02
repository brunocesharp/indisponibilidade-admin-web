import { Excecao } from './common/exececao';
import { Label } from './common/label';
import { Mensagem } from './common/mensagem';
import { Menu } from './common/menu';
import { Tabela } from './common/tabela';

export const Translate = {
  ...Label,
  ...Excecao,
  ...Mensagem,
  ...Menu,
  ...Tabela,
};
