// Add article records here. The launch article is editable in first-post.js.
const authors = {
  sofia: {
    en: { name: 'Sofía C. Ortega Juárez', bio: 'Author of the inaugural research article on affective governance and political inclusion.' },
    es: { name: 'Sofía C. Ortega Juárez', bio: 'Autora del artículo inaugural sobre gobernanza afectiva e inclusión política.' },
  },
};

const articles = [researchProtocol, {
  id: 'affective-governance', section: 'research', author: 'sofia', figure: true,
  sources: firstPostSources,
  en: { ...firstPostEnglish, caption: 'Editorial illustration of affect, belonging and protection.', nodes: ['Affect', 'Belonging', 'Protection'] },
  es: { ...firstPostSpanish, caption: 'Ilustración editorial sobre el afecto, la pertenencia y la protección.', nodes: ['Afecto', 'Pertenencia', 'Protección'] },
}];

const edition = {
  en: {
    descriptor: 'Independent journal of international affairs', slogan: 'Politics through the human condition.',
    home: 'Home', politics: 'Politics', history: 'History', society: 'Society', research: 'Research', about: 'About',
    featured: 'Featured research', latest: 'From the issue', read: 'Read the article', issue: 'Inaugural edition',
    sources: 'Sources linked in the original', empty: 'There are no articles in this section yet.', sections: 'Sections', languages: 'Language', skip: 'Skip to content', back: 'All articles',
    missing: 'This page could not be found.', contributors: 'Contributors',
    aboutBody: [
      'The Human State is an independent, bilingual publication dedicated to exploring international affairs through their political, historical and human dimensions.',
      'Political realities are made through institutions, ideas, relationships and historical processes. We examine how those realities take shape and how people change them.',
      'We aim to connect academic research with public understanding through rigorous inquiry, accessible analysis and questions worth discussing.',
    ],
  },
  es: {
    descriptor: 'Revista independiente de asuntos internacionales', slogan: 'La política desde la condición humana.',
    home: 'Portada', politics: 'Política', history: 'Historia', society: 'Sociedad', research: 'Investigación', about: 'Acerca de',
    featured: 'Investigación destacada', latest: 'En esta edición', read: 'Leer el artículo', issue: 'Edición inaugural',
    sources: 'Fuentes enlazadas en el original', empty: 'Aún no hay artículos en esta sección.', sections: 'Secciones', languages: 'Idioma', skip: 'Saltar al contenido', back: 'Todos los artículos',
    missing: 'No encontramos esta página.', contributors: 'Colaboraciones',
    aboutBody: [
      'The Human State es una publicación independiente y bilingüe que explora los asuntos internacionales desde sus dimensiones políticas, históricas y humanas.',
      'Las realidades políticas se construyen a través de instituciones, ideas, relaciones y procesos históricos. Examinamos cómo toman forma y cómo las transforman las personas.',
      'Buscamos acercar la investigación académica al público mediante la indagación rigurosa, el análisis accesible y preguntas que merecen discutirse.',
    ],
  },
};
