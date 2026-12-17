import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { capabilities, demos, questions, services, steps } from './business-data.mjs';

const home = readFileSync('index.html', 'utf8').replaceAll('\r\n', '\n');
const site = 'https://www.deepak-ck.in/';
const url = site + 'services/';
const title = 'Freelance App and Web Developer in Kerala | Deepak C K';
const description = 'Hire Deepak C K in Kerala to build a mobile app, website or custom business software. Try a digital restaurant menu or explore a travel website demo.';
const escape = text => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
const list = items => items.map(item => `<li>${escape(item)}</li>`).join('\n');
const head = (index, label) => `<header class="section-head">
        <span class="section-head__index">${index}</span>
        <p class="eyebrow">${label}</p>
      </header>`;

function screenshot(demo, key, eager = false) {
  const dimensions = key === 'mobile' ? 'width="390" height="844"' : 'width="1920" height="1080"';
  return `<img src="images/showcases/${demo.id}/${key}.webp" alt="${escape(demo.images[key])}"
          ${dimensions} ${eager ? 'loading="eager"' : 'loading="lazy"'} decoding="async">`;
}

function preview(demo) {
  return `<span class="device-pair">
        <span class="browser-frame">${screenshot(demo, 'homepage')}</span>
        ${screenshot(demo, 'mobile')}
      </span>`;
}

function heroPreview(demo) {
  const screen = (key, label) => `<button class="hero-screen hero-screen--${key}"
      aria-label="View ${demo.name} on ${label}" aria-haspopup="dialog" aria-controls="${demo.id}"
      data-slide="${Object.keys(demo.images).indexOf(key)}">
      ${screenshot(demo, key, true)}
    </button>`;
  return `<div class="hero-pair">
    ${screen('homepage', 'desktop')}
    ${screen('mobile', 'mobile')}
  </div>`;
}

function showcase(demo, standalone) {
  const { id, name, category, images } = demo;
  const live = `<a class="btn btn--primary" href="${demo.url}" aria-label="View Live Demo of ${name}" target="_blank" rel="noopener">View Live Demo <span aria-hidden="true">↗</span></a>`;
  return `<article class="demo" id="${id}-demo">
      <button class="demo-preview" aria-label="View ${name} screenshots" aria-haspopup="dialog" aria-controls="${id}">
        ${preview(demo)}
      </button>
      <div class="demo-copy">
        <p class="eyebrow">${escape(category)} · Interactive Business Demo</p>
        <h3>${name} <span>— ${escape(demo.title)}</span></h3>
        <p>${demo.description}</p>
        <ul class="highlights">${list(demo.highlights)}</ul>
        <ul class="tags" aria-label="Technologies">${list(demo.stack)}</ul>
        <p class="demo-note">${demo.note}</p>
        ${standalone ? `<p><strong>Designed for</strong> ${demo.audience}</p>` : ''}
        <div class="business-actions">
          ${live}
          <button class="btn btn--ghost" aria-haspopup="dialog" aria-controls="${id}">Explore Features</button>
        </div>
      </div>
      <dialog class="gallery" id="${id}" aria-labelledby="${id}-title" data-lenis-prevent>
        <header>
          <h3 id="${id}-title">${name}</h3>
          <button class="gallery-close" aria-label="Close gallery" autofocus>×</button>
        </header>
        <figure>
          <img alt="" width="1920" height="1080">
          <div class="gallery-controls">
            <button aria-label="Previous screenshot">←</button>
            <span aria-live="polite"></span>
            <button aria-label="Next screenshot">→</button>
          </div>
          <figcaption></figcaption>
        </figure>
        <div class="gallery-details">
          <p>${demo.note}</p>
          <ul>${list(demo.features)}</ul>
          <p><strong>Designed for</strong> ${demo.audience}</p>
          ${live}
        </div>
        <template>${Object.keys(images).map(key => screenshot(demo, key)).join('\n')}</template>
      </dialog>
    </article>`;
}

function showcases(standalone) {
  return `<section class="section business" id="showcases">
    <div class="container">
      ${head(standalone ? '02' : '05', 'Interactive concepts')}
      <h2 class="section-title">Business Website <em>Showcases</em></h2>
      <p class="business-intro">Explore interactive website concepts designed to help businesses establish a professional digital presence and deliver better customer experiences.</p>
      <div class="demo-grid">
        ${demos.map(demo => showcase(demo, standalone)).join('\n')}
      </div>
    </div>
  </section>`;
}

function serviceIcon(service) {
  return `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${service.icon}</svg>`;
}

function serviceStrip() {
  const row = (style, items) => `<div class="band__row band__row--${style}">
        <div class="band__track"><ul class="band__list">${list(items)}</ul></div>
      </div>`;
  return `<div class="band service-strip" aria-label="Services and features" role="group">
      ${row('tech', services.map(service => service.label))}
      ${row('work', capabilities)}
    </div>`;
}

function freelance(standalone) {
  const heading = standalone ? 'h1' : 'h2';
  return `<section class="section business" id="${standalone ? 'home' : 'services'}">
    <div class="container">
      <div class="business-lead">
        <div>
          ${head(standalone ? '01' : '06', 'AVAILABLE FOR FREELANCE PROJECTS')}
          <${heading} class="section-title">Freelance app and web developer <em>in Kerala</em></${heading}>
          <p class="business-intro">I’m Deepak C K, based in Alappuzha. I build mobile apps and websites for businesses. Try the demos to see how your customers could browse a menu or enquire about a trip.</p>
          <div class="business-actions">
            <a class="btn btn--primary" href="#contact">Discuss Your Project</a>
            ${standalone ? '<a class="btn btn--ghost" href="#showcases">Explore Business Demos</a>' : '<a class="btn btn--ghost" href="services/">View Services <span aria-hidden="true">↗</span></a>'}
          </div>
        </div>
        ${standalone ? `<div class="hero-previews">${demos.map(heroPreview).join('\n')}</div>` : ''}
      </div>
      ${standalone ? `</div>
    ${serviceStrip()}
    <div class="container">` : ''}
      <div class="service-list"${standalone ? ' id="services"' : ''}>
        ${standalone ? '<h2>Freelance services</h2><p>Choose the part of your project you need help with, from a customer-facing app to the dashboard your team uses every day.</p>' : ''}
        <div class="service-grid">
          ${services.map(service => `<article class="service spotlight">
            ${serviceIcon(service)}
            <h3>${escape(service.name)}</h3>
            <p>${service.text}</p>
            ${service.id === 'flutter' ? `<p><a href="${standalone ? '../' : ''}sanchara/"><u>See how I built Sanchara from idea to launch</u> →</a></p>` : ''}
          </article>`).join('\n')}
        </div>
      </div>
    </div>
  </section>`;
}

const processSection = `<section class="section business" id="process">
    <div class="container">
      ${head('03', 'Development process')}
      <h2 class="section-title">How we’ll <em>work together</em></h2>
      <ol class="process">${list(steps)}</ol>
      <div class="service-list" id="questions">
        <h2>Common questions</h2>
        ${questions.map(({ question, answer }) => `<details>
          <summary>${escape(question)}</summary>
          <p>${escape(answer)}</p>
        </details>`).join('\n')}
        <div class="business-actions">
          <a class="btn btn--primary" href="#contact">Discuss Your Project</a>
          <a class="btn btn--ghost" href="../#work">See my software projects</a>
        </div>
      </div>
    </div>
  </section>`;

const schema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage', '@id': url + '#page', name: title, url, description,
  inLanguage: 'en-IN',
  isPartOf: { '@type': 'WebSite', '@id': site + '#website', url: site, name: 'Deepak C K' },
  author: { '@type': 'Person', '@id': site + '#person', name: 'Deepak C K', url: site },
  primaryImageOfPage: { '@type': 'ImageObject', url: site + 'images/og-services.jpg', width: 1200, height: 630 },
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: services.map(({ id, name, text }, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: {
        '@type': 'Service', ...(id && { '@id': url + '#' + id }), name, description: text,
        provider: { '@id': site + '#person' },
      },
    })),
  },
  hasPart: demos.map(demo => ({
    '@type': 'CreativeWork', name: demo.name, url: demo.url, genre: 'Interactive Business Demo',
    creator: { '@id': site + '#person' },
    mainEntityOfPage: url + '#' + demo.id + '-demo',
    image: site + 'images/showcases/' + demo.id + '/homepage.webp',
    description: demo.description + ' ' + demo.note,
  })),
};

// Reuse the site's head, navigation controls, contact form and footer.
function segment(start, end) {
  const from = home.indexOf(start);
  const to = end ? home.indexOf(end, from) : home.length;
  if (from < 0 || to < 0) throw new Error('Missing template marker near ' + start);
  return home.slice(from, to);
}

const header = segment('<!doctype', '  <!-- Preloader -->')
  .replace(/<title>.*<\/title>/, `<title>${title}</title>`)
  .replace(/((?:name|property)="(?:og:|twitter:)?description" content=")[^"]+/g, '$1' + description)
  .replace(/((?:og|twitter):title" content=")[^"]+/g, '$1' + title)
  .replaceAll('images/og-image.png', 'images/og-services.jpg')
  .replaceAll('Deepak C K, full-stack developer', 'Deepak C K freelance services with Malabar Table and Roamwild previews')
  .replace(`rel="canonical" href="${site}"`, `rel="canonical" href="${url}"`)
  .replace(`property="og:url" content="${site}"`, `property="og:url" content="${url}"`)
  .replace('content="profile"', 'content="website"')
  .replace(/.*property="profile:.*\n/g, '')
  .replace(segment('  <!-- Structured data', '  <script>'),
    `  <script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n  </script>\n`)
  .replace(/      else if .*is-loading.*\n.*safety net.*\n/, '');

const links = [
  ['#services', 'Services'], ['#showcases', 'Showcases'],
  ['#process', 'Process'], ['#contact', 'Contact'],
];
const navigation = segment('  <!-- Cursor -->', '  <main')
  .replace('href="#home"', 'href="../"')
  .replace('href="services/"', 'href="../"')
  .replace('View </span>Services', 'View </span>Portfolio')
  .replace(segment('        <a href="#about"', '        <span class="nav__pill"'),
    links.map(([href, label]) => `        <a href="${href}">${label}</a>\n`).join(''))
  .replace(segment('      <a href="#about"><span>', '    </nav>'),
    links.map(([href, label], i) => `      <a href="${href}"><span>0${i+1}</span>${label}</a>\n`).join(''));

const footer = segment('    <!-- ============ CONTACT')
  .replace('<div class="contact__grid">', '<p class="business-intro">For an estimate, tell me who will use the product, what they need to do and which platforms you need. Include any existing designs, integrations and launch date. A rough idea is enough to start.</p><div class="contact__grid">')
  .replace('data-source="portfolio"', 'data-source="services"')
  .replace('index">07', 'index">04')
  .replace("Let's build something <em>great</em> together.", 'Discuss <em>your project</em>');

const page = `${header}${navigation}  <main id="main">
    ${freelance(true)}
    ${showcases(true)}
    ${processSection}
${footer}`.replace(/(["'])(images\/|js\/|css\/|fonts\/|site\.webmanifest)/g, '$1../$2');

mkdirSync('services', { recursive: true });
const clean = html => html.replace(/^[ \t]+$/gm, '');
writeFileSync('services/index.html', clean(page));
writeFileSync('index.html', clean(home.replace(segment('    <!-- business:start', '    <!-- business:end'),
  `    <!-- business:start · generated by scripts/business.mjs -->
    ${showcases(false)}
    ${freelance(false)}
`)));
