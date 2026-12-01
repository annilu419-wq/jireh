// Muestra: portada de carrusel con la ilustración del libro (public/portadas).
const fs = require('fs');
let h = fs.readFileSync('carrusel-genesis.html', 'utf8');
const css =
  '.s>.foto{position:absolute;left:0;top:0;width:1080px;height:780px;background:url(../../../public/portadas/portada-genesis.webp) center/cover;-webkit-mask-image:linear-gradient(#000 72%,transparent)}' +
  '.top{background:rgba(251,246,236,.9);align-self:flex-start;padding:14px 28px 14px 18px;border-radius:999px;margin-top:-24px}' +
  '.main{justify-content:flex-end;padding-bottom:80px}';
h = h.replace('</style>', css + '</style>').replace('innerHTML=`', 'innerHTML=`<div class="foto"></div>');
fs.writeFileSync('muestra-portada-imagen.html', h);
console.log(h.includes('class="foto"') ? 'ok' : 'fallo');
