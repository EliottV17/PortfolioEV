export const defaultLang = 'en';

export const ui = {
  en: {
    'page.title': 'Eliott Velarde — Software Engineer',
    'page.description':
      "Eliott Velarde's Portfolio. Full Stack Software Engineer building fast, reliable REST APIs with Go and Fiber and modern interfaces with React.",

    'tree.aria': 'File explorer',
    'tree.resume.aria': 'Download résumé (PDF)',
    'tree.hint.move': 'move',
    'tree.hint.open': 'open',
    'tree.hint.search': 'search projects',

    'dash.featured': 'featured work',
    'dash.contact': 'Contact',
    'dash.resume': 'Résumé',
    'dash.resumeMeta': 'PDF, English',
    'dash.experience': 'Experience',

    'view.experience.title': 'experience',
    'view.skills.title': 'skills',
    'view.skills.listing.aria': 'Skills directory listing',
    'view.contact.title': 'contact',

    'project.highlights': 'highlights',
    'project.stack': 'stack',
    'project.link.web': 'Web',
    'project.link.video': 'Video',
    'project.link.github': 'GitHub',
    'project.web.aria': '{name} live demo',
    'project.video.aria': '{name} demo video',
    'project.github.aria': '{name} source code on GitHub',

    'contact.cvTitle': 'Download English Resume',
    'contact.cvDownload': 'download ↓',

    'status.lang.aria': 'Language selector',

    'telescope.modal.aria': 'Telescope Projects Picker',
    'telescope.close.aria': 'Close modal',
    'telescope.projects.title': 'projects',
    'telescope.search.placeholder': 'search projects...',
    'telescope.search.aria': 'Filter projects',
    'telescope.web.link': '[ Web ↗ ]',
    'telescope.video.link': '[▶ Video]',
    'telescope.github.link': '[ GitHub ↗ ]',
    'telescope.diagram.aria': 'Architecture diagram',
    'telescope.diagram.project.aria': '{name} architecture diagram',
  },
  es: {
    'page.title': 'Eliott Velarde — Software Engineer',
    'page.description':
      'Portafolio de Eliott Velarde. Software Engineer full stack que construye APIs REST rápidas y confiables con Go y Fiber e interfaces modernas con React.',

    'tree.aria': 'Explorador de archivos',
    'tree.resume.aria': 'Descargar CV (PDF)',
    'tree.hint.move': 'mover',
    'tree.hint.open': 'abrir',
    'tree.hint.search': 'buscar proyectos',

    'dash.featured': 'proyectos destacados',
    'dash.contact': 'Contacto',
    'dash.resume': 'CV',
    'dash.resumeMeta': 'PDF, español',
    'dash.experience': 'Experiencia',

    'view.experience.title': 'experiencia',
    'view.skills.title': 'habilidades',
    'view.skills.listing.aria': 'Listado del directorio de habilidades',
    'view.contact.title': 'contacto',

    'project.highlights': 'destacados',
    'project.stack': 'stack',
    'project.link.web': 'Web',
    'project.link.video': 'Video',
    'project.link.github': 'GitHub',
    'project.web.aria': 'Sitio web de {name}',
    'project.video.aria': 'Video de demostración de {name}',
    'project.github.aria': 'Código fuente de {name} en GitHub',

    'contact.cvTitle': 'Descargar CV en español',
    'contact.cvDownload': 'descargar ↓',

    'status.lang.aria': 'Selector de idioma',

    'telescope.modal.aria': 'Selector de proyectos de Telescope',
    'telescope.close.aria': 'Cerrar modal',
    'telescope.projects.title': 'proyectos',
    'telescope.search.placeholder': 'buscar proyecto...',
    'telescope.search.aria': 'Filtrar proyectos',
    'telescope.web.link': '[ Web ↗ ]',
    'telescope.video.link': '[▶ Video]',
    'telescope.github.link': '[ GitHub ↗ ]',
    'telescope.diagram.aria': 'Diagrama de arquitectura',
    'telescope.diagram.project.aria': 'Diagrama de arquitectura de {name}',
  },
} as const;

export type Lang = keyof typeof ui;

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}
