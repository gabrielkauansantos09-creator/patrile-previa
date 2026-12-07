import siteJson from '../../content/site.json';
import vitrineJson from '../../content/vitrine.json';
import historiaJson from '../../content/historia.json';
import faqJson from '../../content/faq.json';
import depoimentosJson from '../../content/depoimentos.json';
import pendenciasJson from '../../content/pendencias.json';

export interface Depoimento {
  texto: string;
  autor: string;
  contexto?: string;
  autorizadoEm: string;
}

export type IconeProduto = 'linha' | 'lapis' | 'pasta';

export interface Categoria {
  id: string;
  titulo: string;
  resumo: string;
  detalhes: string[];
  icone: IconeProduto;
}

export const site = siteJson;
export const vitrine = vitrineJson as { nota: string; itens: Categoria[] };
export const historia = historiaJson;
export const faq = faqJson;
export const pendencias = pendenciasJson;
export const depoimentos = depoimentosJson as {
  habilitado: boolean;
  nota: string;
  itens: Depoimento[];
};

export const isDev = import.meta.env.DEV;

export const telHref = `tel:${site.telefone.e164}`;
export const telefone = site.telefone.exibicao;

export function enderecoLinha(): string {
  return `${site.endereco.rua} – ${site.endereco.bairro}, ${site.endereco.cidade} – ${site.endereco.uf}`;
}

export function enderecoCompleto(): string {
  return `${enderecoLinha()}, CEP ${site.endereco.cep}, Brasil`;
}

const consultaMapa = encodeURIComponent(site.mapa.consulta);
export const mapaBusca = `https://www.google.com/maps/search/?api=1&query=${consultaMapa}`;
export const mapaRota = `https://www.google.com/maps/dir/?api=1&destination=${consultaMapa}`;
export const mapaEmbed = `https://www.google.com/maps?q=${consultaMapa}&output=embed&hl=pt-BR`;

export const notaExibicao = site.google.nota.toLocaleString('pt-BR', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

/** "7 avaliações" ou null quando a contagem não foi confirmada. */
export const avaliacoesTexto: string | null =
  typeof site.google.avaliacoes === 'number'
    ? `${site.google.avaliacoes} ${site.google.avaliacoes === 1 ? 'avaliação' : 'avaliações'}`
    : null;

/** "09:00" → "9h"; "09:30" → "9h30" */
export function horaCurta(hora: string): string {
  const [h, m] = hora.split(':');
  const hh = h.replace(/^0/, '');
  return m === '00' ? `${hh}h` : `${hh}h${m}`;
}

export function faixaHorario(dias: string, abertura: string, fechamento: string): string {
  return `${dias}, ${horaCurta(abertura)} às ${horaCurta(fechamento)}`;
}

export const pendenciasAbertas = pendenciasJson.itens.filter((item) => item.estado !== 'resolvido');
export const pendenciasBloqueantes = pendenciasAbertas.filter((item) => item.bloqueiaPublicacao);
