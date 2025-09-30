import { Category } from './category.enum';

export const CategoryLabels: { [key in Category]: string } = {
  [Category.Selecione]: '(Selecione)',
  [Category.Livros]: 'Livros',
  [Category.Eletronicos]: 'Eletrônicos',
  [Category.Informatica]: 'Informática',
  [Category.Moda]: 'Moda',
  [Category.CasaEDecoracao]: 'Casa e Decoração',
  [Category.EsporteELazer]: 'Esporte e Lazer',
  [Category.SaudeEBeleza]: 'Saúde e Beleza',
  [Category.Brinquedos]: 'Brinquedos',
  [Category.Automotivo]: 'Automotivo',
  [Category.AlimentosEBebidas]: 'Alimentos e Bebidas',
  [Category.MusicaEFilmes]: 'Música e Filmes',
  [Category.Games]: 'Games',
  [Category.PetShop]: 'Pet Shop',
  [Category.JoiasERelogios]: 'Joias e Relógios'
};
