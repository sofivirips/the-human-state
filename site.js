const main = document.getElementById('main');
const sections = ['politics', 'history', 'society', 'research'];
const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const paragraphs = items => items.map(item => `<p>${escape(item)}</p>`).join('');
const articleBody = items => items.map(item => typeof item === 'string' ? paragraphs([item]) : `<h2>${escape(item.heading)}</h2>`).join('');
const href = (lang, route = '') => `#/${lang}${route ? `/${route}` : ''}`;

function figure(copy) {
  return `<figure class="figure"><div class="diagram" aria-hidden="true">
    <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="orbit orbit-three"></div>
    <span class="node node-one">${escape(copy.nodes[0])}</span><span class="node node-two">${escape(copy.nodes[1])}</span><span class="node node-three">${escape(copy.nodes[2])}</span>
    </div><figcaption>${escape(copy.caption)}</figcaption></figure>`;
}

function protocolCover(copy) {
  return `<figure class="figure protocol-figure"><div class="protocol-cover" aria-hidden="true">
    <div class="cover-rings"></div><div class="cover-rings cover-rings-offset"></div>
    <div class="cover-terms">${copy.nodes.map(node => `<span>${escape(node)}</span>`).join('')}</div>
    </div><figcaption>${escape(copy.caption)}</figcaption></figure>`;
}

function render() {
  const preferred = navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
  const parts = location.hash.slice(2).split('/');
  const validLanguage = ['en', 'es'].includes(parts[0]);
  const lang = validLanguage ? parts.shift() : preferred;
  const route = validLanguage ? parts.join('/') : '';
  const t = edition[lang];
  const article = articles.find(item => route === `article/${item.id}`);
  const authorId = Object.keys(authors).find(id => route === `author/${id}`);
  const author = authorId ? authors[authorId][lang] : null;
  const activeSection = sections.find(section => route === section);
  const current = path => route === path ? ' aria-current="page"' : '';
  const navLink = path => `<a href="${href(lang, path === 'home' ? '' : path)}"${current(path === 'home' ? '' : path)}>${t[path]}</a>`;
  const authorLink = id => `<a href="${href(lang, `author/${id}`)}">${escape(authors[id][lang].name)}</a>`;
  const archive = (items, heading = 'h2') => items.length ? `<div class="grid">${items.map(item => `<article class="card ${item.section}"><p class="label">${t[item.section]}</p><${heading}><a href="${href(lang, `article/${item.id}`)}">${escape(item[lang].title)}</a></${heading}><p>${escape(item[lang].summary)}</p></article>`).join('')}</div>` : `<p>${t.empty}</p>`;

  document.documentElement.lang = lang;
  document.querySelector('meta[name="description"]').content = article ? article[lang].summary : t.descriptor;
  document.getElementById('skip').textContent = t.skip;
  document.getElementById('header').innerHTML = `<div class="topbar"><span>${t.descriptor}</span><nav class="languages" aria-label="${t.languages}">${['en', 'es'].map(code => `<a href="${href(code, route)}" lang="${code}" hreflang="${code}"${lang === code ? ' aria-current="true"' : ''}>${code.toUpperCase()}</a>`).join('')}</nav></div>
    <div class="masthead"><a class="wordmark" href="${href(lang)}">The Human <em>State.</em></a><p>${t.slogan}</p></div>
    <nav class="sections" aria-label="${t.sections}">${['home', ...sections, 'about'].map(navLink).join('')}</nav>`;
  document.getElementById('footer').innerHTML = `<a href="${href(lang)}" class="footer-name">The Human <em>State.</em></a><span>${t.issue}</span>${navLink('about')}`;

  let title = 'The Human State';
  if (!route) {
    const featured = articles.find(item => item.featured);
    const copy = featured[lang];
    const otherArticles = articles.filter(item => item !== featured);
    main.innerHTML = `<div class="hero hero-cover"><div class="hero-text"><p class="label">${escape(copy.format || t.featured)}</p>
      <h1>${escape(copy.title)}</h1><p class="deck">${escape(copy.summary)}</p><p class="byline">${authorLink(featured.author)}</p>
      <a class="read" href="${href(lang, `article/${featured.id}`)}">${t.read}</a></div>${featured.cover ? protocolCover(copy) : featured.figure ? figure(copy) : ''}</div>
      ${otherArticles.length ? `<section aria-labelledby="latest"><h2 class="section-heading" id="latest">${t.latest}</h2>${archive(otherArticles, 'h3')}</section>` : ''}`;
  } else if (article) {
    const copy = article[lang];
    title = copy.title;
    main.innerHTML = `<article class="reading"><p class="label"><a href="${href(lang, article.section)}">${escape(copy.format || t[article.section])}</a></p>
      <h1>${escape(title)}</h1><p class="deck">${escape(copy.summary)}</p><p class="byline">${authorLink(article.author)}</p>
      ${copy.translation ? `<p class="translation" lang="${lang}">${escape(copy.translation)}</p>` : ''}
      ${article.pdf ? `<p><a class="read pdf-link" href="${escape(article.pdf)}" hreflang="en" type="application/pdf">${escape(copy.pdfLabel)}</a></p>` : ''}
      <div class="prose">${articleBody(copy.body)}${article.sources?.length ? `<h2>${t.sources}</h2><ul>${article.sources.map(([label, url]) => `<li><a href="${escape(url)}">${escape(label)}</a></li>`).join('')}</ul>` : ''}${copy.note ? `<p class="editing-note">${escape(copy.note)}</p>` : ''}</div><a class="read" href="${href(lang)}">${t.back}</a></article>`;
  } else if (activeSection) {
    title = t[activeSection];
    main.innerHTML = `<h1 class="page-title">${title}</h1>${archive(articles.filter(item => item.section === activeSection))}`;
  } else if (route === 'about') {
    title = t.about;
    main.innerHTML = `<div class="reading"><h1>${title}</h1><div class="prose">${paragraphs(t.aboutBody)}</div><h2>${t.contributors}</h2><ul>${Object.keys(authors).map(id => `<li>${authorLink(id)}</li>`).join('')}</ul></div>`;
  } else if (author) {
    title = escape(author.name);
    main.innerHTML = `<div class="reading"><p class="label">${t.contributors}</p><h1>${title}</h1><p class="deck">${escape(author.bio)}</p></div>${archive(articles.filter(item => item.author === authorId))}`;
    title = author.name;
  } else {
    title = t.missing;
    main.innerHTML = `<div class="reading"><h1>${title}</h1><a class="read" href="${href(lang)}">${t.home}</a></div>`;
  }
  document.title = title === 'The Human State' ? title : `${title} | The Human State`;
}

window.addEventListener('hashchange', () => {
  if (location.hash === '#main') {
    main.focus();
    return;
  }
  render();
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
});
document.getElementById('skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
render();
