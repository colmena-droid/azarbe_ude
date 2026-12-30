// Felicitación de Reyes: node scripts/reyes.js → entregas/004-reyes-*.png
const { chromium } = require("playwright");
const path = require("path");
const pub = "file://" + path.resolve(__dirname, "../public");
const out = path.resolve(__dirname, "../entregas");
const marcas = {
  azarbe: { img: "azarbe-madera.jpg", logo: "logo-azarbe.png", sub: "Que nunca nos falten las ganas<br>de jugar, aprender y descubrir." },
  ude: { img: "ude-papel.jpg", logo: "logo-ude.png", sub: "Que la ilusión de hoy llene<br>las aulas todo el año." },
};
// corte: px que se recortan por arriba de la imagen a 1080×1920
const formatos = {
  "azarbe-4x5": { h: 1350, corte: 412, texto: 34, fs: 130, sub: 40, logoY: 1194, logoH: 92 },
  "azarbe-9x16": { h: 1920, corte: 0, texto: 384, fs: 146, sub: 46, logoY: 1640, logoH: 118 },
  "ude-4x5": { h: 1350, corte: 412, texto: 56, fs: 144, sub: 44, logoY: 1140, logoH: 145 },
  "ude-9x16": { h: 1920, corte: 0, texto: 420, fs: 156, sub: 48, logoY: 1560, logoH: 165 },
};
(async () => {
  const b = await chromium.launch();
  for (const [id, f] of Object.entries(formatos)) {
    const m = marcas[id.split("-")[0]];
    const p = await b.newPage({ viewport: { width: 1080, height: f.h } });
    const html = `<style>
@font-face{font-family:I;font-weight:900;src:url(${pub}/fonts/Inter-Black.otf)}
@font-face{font-family:I;font-weight:600;src:url(${pub}/fonts/Inter-SemiBold.otf)}
*{margin:0}body{width:1080px;height:${f.h}px;overflow:hidden;position:relative;font-family:I;color:#10222E;text-align:center}
.bg{position:absolute;left:0;top:${-f.corte}px;width:1080px;height:1920px}
.t{position:absolute;left:0;right:0;top:${f.texto}px}
h1{font-weight:900;font-size:${f.fs}px;line-height:.98;letter-spacing:-.035em}h1 b{color:#E5404B;font-weight:900}
p{font-weight:600;font-size:${f.sub}px;line-height:1.25;margin-top:26px}
.l{position:absolute;left:50%;transform:translateX(-50%);top:${f.logoY}px;background:#fff;border-radius:24px;padding:16px 34px;box-shadow:0 8px 24px rgba(90,60,20,.16)}
.l img{height:${f.logoH}px;display:block}</style>
<img class=bg src="${pub}/reyes/${m.img}"><div class=t><h1>¡Felices<br><b>Reyes!</b></h1><p>${m.sub}</p></div>
<div class=l><img src="${pub}/marca/${m.logo}"></div>`;
    const tmp = path.join(require("os").tmpdir(), `reyes-${id}.html`);
    require("fs").writeFileSync(tmp, "<!doctype html><meta charset=utf-8>" + html);
    await p.goto("file://" + tmp);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: `${out}/004-reyes-${id}.png` });
    await p.close();
  }
  await b.close();
})();
