// Monta o site (pasta docs/, que o GitHub Pages publica) nos três idiomas: node site/gerar.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { T, LINKS, VIDEOS, LANCAMENTO, MODOS } from './textos.mjs';
const aqui = path.dirname(fileURLToPath(import.meta.url)); const docs = path.join(aqui, '..', 'docs');
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tam = JSON.parse(fs.readFileSync(path.join(aqui, 'tamanhos.json'), 'utf8'));

function pagina(id) {
  const t = T[id]; const r = t.pasta ? '../' : '';
  const img = (n, alt, extra = 'loading="lazy"') => `<img src="${r}img/${n}.webp" width="${tam[n][0]}" height="${tam[n][1]}" alt="${e(alt)}" ${extra}>`;
  const baixar = (cls = '') => `<div class="acao ${cls}"><a class="botao so-depois" data-link="baixar"><b>${e(t.baixar)}</b><small>${e(t.tamanho)}</small></a>`
    + `<div class="lancamento so-antes"><b>${e(t.data)}</b><small data-falta></small></div>`;
  const video = (qual, texto) => `<a class="ver" href="https://www.youtube.com/watch?v=${VIDEOS[qual]}" data-video="${VIDEOS[qual]}" data-titulo="${e(texto)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>${e(texto)}</a>`;
  const idiomas = Object.entries(T).map(([k, o]) => `<a href="${r}${o.pasta || './'}" lang="${o.lang}" hreflang="${o.lang}" data-idioma="${k}"${k === id ? ' aria-current="page"' : ''} title="${o.nome}">${k.toUpperCase()}</a>`).join('');
  const url = LINKS.site + t.pasta;
  return `<!doctype html>
<html lang="${t.lang}" class="antes">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.titulo)}</title>
<meta name="description" content="${e(t.descricao)}">
<meta name="theme-color" content="#08060a">
<link rel="canonical" href="${url}">
${Object.values(T).map((o) => `<link rel="alternate" hreflang="${o.lang}" href="${LINKS.site}${o.pasta}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${LINKS.site}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Duel Center">
<meta property="og:title" content="${e(t.titulo)}"><meta property="og:description" content="${e(t.descricao)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${LINKS.site}img/capa.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="${r}img/icone.png">
<link rel="preload" as="font" type="font/woff2" href="${r}fontes/orbitron-latin-900-normal.woff2" crossorigin>
<link rel="stylesheet" href="${r}site.css">
<script>
(function (d) {
  try { var g = localStorage.getItem('idioma'); } catch (x) {}
${id === 'en' ? "  if (!g) { var n = (navigator.language || '').slice(0, 2); if (n === 'pt' || n === 'es') { location.replace(n + '/' + location.hash); } }\n" : ''}  if (Date.now() >= Date.parse('${LANCAMENTO}')) d.className = '';
})(document.documentElement);
</script>
</head>
<body>
<a class="pular" href="#conteudo">${e(t.pular)}</a>
<header class="topo">
  <a class="marca" href="./"><img src="${r}img/icone.png" width="34" height="34" alt="">Duel Center</a>
  <nav class="secoes">${Object.entries(t.menu).map(([k, v]) => `<a href="#${k}">${e(v)}</a>`).join('')}</nav>
  <nav class="idiomas" aria-label="${e(t.idiomas)}">${idiomas}</nav>
</header>
<main id="conteudo">

<section class="abertura">
  ${img('heroi', '', 'fetchpriority="high"')}
  <div class="dentro">
    <h1>Duel <br>Center</h1>
    <p class="frase">${e(t.frase)}</p>
    ${baixar()}${video('trailer', t.trailer)}</div>
    <p class="nota">${e(t.precisa)}</p>
  </div>
</section>

<section class="modos" id="modos">
  <div class="titulo"><h2>${e(t.modosTitulo)}</h2><p>${e(t.modosTexto)}</p></div>
  <div class="palco">
    <div class="nomes" role="tablist" aria-orientation="vertical" aria-label="${e(t.menu.modos)}">${MODOS.map(([m, cor], i) => `<button type="button" role="tab" id="aba-${m}" aria-controls="modo-${m}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''} style="--cor:${cor}">${e(t.modos[m][0])}</button>`).join('')}</div>
    <div class="quadros">${MODOS.map(([m, cor], i) => `
      <article id="modo-${m}" class="modo${i ? '' : ' ativo'}" style="--cor:${cor}">
        ${img(m, t.modos[m][0])}
        <div><h3>${e(t.modos[m][0])}</h3><p>${e(t.modos[m][1])}</p><p class="quantos">${e(t.modos[m][2])}</p></div>
      </article>`).join('')}
    </div>
  </div>
</section>

<section class="boss" id="boss">
  <div class="chefe">${img('boss', t.bossTitulo)}
    <div class="dentro"><p class="placa">BOSS Duel</p><h2>${e(t.bossTitulo)}</h2><p>${e(t.bossTexto)}</p>${video('teaser', t.teaser)}</div>
  </div>
  <div class="lutas">${t.bossFotos.map(([a, b], i) => `<figure>${img(['boss-1', 'boss-3', 'boss-raide'][i], a)}<figcaption><b>${e(a)}</b> ${e(b)}</figcaption></figure>`).join('')}</div>
</section>

<section class="online" id="online">
  <div class="titulo"><h2>${e(t.onlineTitulo)}</h2><p>${e(t.onlineTexto)}</p></div>
  <div class="tela">${img(`online-${id}`, t.onlineAlt)}</div>
  <dl>${t.online.map(([a, b]) => `<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}</dl>
</section>

<section class="extras">
  <div class="titulo"><h2>${e(t.extrasTitulo)}</h2><p>${e(t.extrasTexto)}</p></div>
  <ul class="skins">${Object.entries(t.skins).map(([k, n]) => `<li>${img(`skin-${k}`, '')}<span>${e(n)}</span></li>`).join('')}</ul>
  <div class="cartao">${img(`cartao-${id}`, t.cartaoAlt)}
    <dl>${t.extras.map(([a, b]) => `<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}</dl></div>
</section>

<section class="instalar" id="instalar">
  <div><h2>${e(t.instalarTitulo)}</h2>
  <ol>${t.passos.map(([a, b, l]) => `<li><h3>${e(a)}</h3><p>${e(b)}</p>${l ? `<a href="${LINKS.edopro}">${e(l)}</a>` : ''}</li>`).join('')}</ol></div>
  <div class="duvidas"><h2>${e(t.duvidasTitulo)}</h2>${t.duvidas.map(([a, b]) => `<details><summary>${e(a)}</summary><p>${e(b)}</p></details>`).join('')}</div>
</section>

<section class="medidor" id="medidor">
  <div><h2>${e(t.medidorTitulo)}</h2><p>${e(t.medidorTexto)}</p>
  <dl>${t.medidor.map(([a, b]) => `<div><dt>${e(a)}</dt><dd>${e(b)}</dd></div>`).join('')}</dl>
  <a class="botao so-depois" data-link="medidor"><b>${e(t.medidorBaixar)}</b><small>${e(t.medidorTamanho)}</small></a><p class="chega so-antes">${e(t.medidorAntes)}</p></div>
  <div class="tela">${img('medidor', t.medidorAlt)}</div>
</section>

<section class="fim">
  ${img('portal', '')}
  <div class="dentro"><h2><span class="so-depois">${e(t.fimTitulo)}</span><span class="so-antes">${e(t.fimAntes)}</span></h2>
  ${baixar()}<a class="ver" href="${LINKS.canal}">${e(t.canal)}</a></div></div>
</section>
</main>
<footer>
  <p><b>${e(t.rodape)}</b> <a href="${LINKS.canal}">YouTube</a><span class="so-depois"> · <a data-link="repo">GitHub</a></span></p>
  <p>${e(t.aviso)}</p>
  <p class="so-depois">${e(t.ia)} <a data-link="versoes">${e(t.fonte)}</a>.</p>
</footer>
<dialog id="cinema" aria-label="${e(t.trailer)}"><form method="dialog"><button aria-label="×">×</button></form><div></div></dialog>
<script>window.FALTA = ${JSON.stringify(t.falta)}; window.LANCAMENTO = ${JSON.stringify(LANCAMENTO)};</script>
<script src="${r}site.js"></script>
</body>
</html>
`;
}
for (const id of Object.keys(T)) { const d = path.join(docs, T[id].pasta); fs.mkdirSync(d, { recursive: true }); fs.writeFileSync(path.join(d, 'index.html'), pagina(id)); }
fs.copyFileSync(path.join(aqui, 'site.css'), path.join(docs, 'site.css')); fs.writeFileSync(path.join(docs, 'site.js'), fs.readFileSync(path.join(aqui, 'site.js'), 'utf8').replace('__LINKS__', JSON.stringify({ baixar: LINKS.baixar, repo: LINKS.repo, versoes: LINKS.versoes, medidor: LINKS.medidor }))); fs.writeFileSync(path.join(docs, '.nojekyll'), '');
console.log('site montado em docs/');
