// Os três idiomas do site. Usado pela barra de bandeiras (BandeirasIdiomas.astro),
// para servir a qualquer página que ganhe versão em inglês e espanhol.
export const IDIOMAS = {
  pt: { lang: 'pt-BR', ogLocale: 'pt_BR', nome: 'português', leitor: 'site em português' },
  en: { lang: 'en', ogLocale: 'en_US', nome: 'english', leitor: 'site in English' },
  es: { lang: 'es', ogLocale: 'es_ES', nome: 'español', leitor: 'sitio en español' },
} as const;

export type Idioma = keyof typeof IDIOMAS;
