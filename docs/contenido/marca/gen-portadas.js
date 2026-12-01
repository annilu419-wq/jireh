// Portadas de carrusel con ilustración de un libro (public/portadas).
// Genera <carrusel>-portada.html; la diapositiva 1 se renderiza sobre <carrusel>-1.png.
const fs = require('fs');
const PORTADAS = {
  'carrusel-empezar': 'exodo',
  'carrusel-5-partes': 'lucas',
  'carrusel-sin-culpa': 'salmos',
  'carrusel-genesis': 'genesis',
};
for (const [nombre, libro] of Object.entries(PORTADAS)) {
  const css =
    `.s>.foto{position:absolute;left:0;top:0;width:1080px;height:780px;background:url(../../../public/portadas/portada-${libro}.webp) center/cover;-webkit-mask-image:linear-gradient(#000 72%,transparent)}` +
    '.top{background:rgba(251,246,236,.9);align-self:flex-start;padding:14px 28px 14px 18px;border-radius:999px;margin-top:-24px}' +
    '.main{justify-content:flex-end;padding-bottom:80px}';
  const h = fs
    .readFileSync(nombre + '.html', 'utf8')
    .replace('</style>', css + '</style>')
    .replace('innerHTML=`', 'innerHTML=`<div class="foto"></div>');
  fs.writeFileSync(nombre + '-portada.html', h);
  console.log(nombre, h.includes('class="foto"') ? 'ok' : 'fallo');
}
