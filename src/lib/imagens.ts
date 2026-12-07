import type { ImageMetadata } from 'astro';
import hero from '../assets/imagens/hero-armarinho.jpg';
import aviamentos from '../assets/imagens/aviamentos.jpg';
import papelaria from '../assets/imagens/papelaria.jpg';
import las from '../assets/imagens/las-feltros.jpg';
import interior from '../assets/imagens/interior-loja.jpg';

/**
 * Imagens ILUSTRATIVAS (geradas por IA), não fotos da loja.
 * Precisam ser legendadas como "imagem ilustrativa" e trocadas por fotos reais
 * autorizadas antes da publicação — ver content/pendencias.json → "fotos-reais".
 */
export const imagens: Record<string, ImageMetadata> = {
  hero,
  aviamentos,
  papelaria,
  las,
  interior,
};
