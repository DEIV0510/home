// Fotos de comedores y tocadores desde los catálogos en PDF que mandó el cliente el 2026-12-18
// (_material-cliente/, no se suben). Uso: node scripts/fotos-pdf-2026-12-18.mjs
//
// · Saca las imágenes internas de cada página con `pdfimages -all -p` (poppler).
// · Recortes de producto (imagen + máscara): se unen, se recortan al mueble y se ponen sobre el
//   fondo claro del sitio, en 4:3 con margen, para que la tarjeta no corte nada.
// · Capturas de pantalla del celular: se deja solo la foto (sin barras negras).
// · `abajo`/`arriba`/`izquierda`/`derecha`: recorte en % para quitar la marca de la cámara, un letrero
//   con el teléfono de otra tienda o un mueble infantil con personajes de marca al fondo.
// · Fuera, a propósito: fotos con letrero, teléfono o crédito de otra tienda («Muebles El Punto
//   J.A», «Crédito personal Addi»), las páginas sin título (no se sabe de qué modelo son) y el
//   «Hollywood Hello Kitty» (personaje con marca registrada).
// Escribe assets/<categoría>/<id>-<n>.jpg y assets/ORIGEN-PDF-2026-12-18.md.
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const MATERIAL = '_material-cliente';
const PDF = { comedores: 'CATALOGO COMEDORES.pdf', tocadores: 'CATALOGO BELLEZA MUEBLES PRECIO.pdf' };
// Páginas que se extraen (la numeración de las imágenes empieza en la primera).
const PAGINAS = { comedores: ['-f', '1', '-l', '25'], tocadores: ['-f', '3', '-l', '26'] };
const FONDO = '#ebe4d6'; // --marfil-2
const TMP = '.cache/pdf-2026-12-18';

// [id, [[página-imagen, opciones]…]]   opciones: máscara (n.º de la imagen de máscara),
// captura (foto dentro de una captura de pantalla), abajo / arriba (% a recortar).
const FOTOS = {
  comedores: [
    ['comedor-tubular-negro', [['003-006', { captura: true }]]],
    ['comedor-tubular-gris', [['004-010', { abajo: 5 }], ['004-011']]],
    ['comedor-entamborado', [['008-030'], ['006-020', { mascara: '006-021' }], ['005-015', { mascara: '005-016' }], ['008-029', { captura: true }]]],
    ['comedor-chino-entamborado', [['009-034', { mascara: '009-035' }]]],
    ['comedor-chino-entamborado-puff', [['010-039', { mascara: '010-040' }]]],
    ['comedor-macizo', [['011-044', { mascara: '011-045' }], ['012-049', { mascara: '012-050' }]]],
    ['comedor-capitoneado', [['015-067'], ['014-061', { mascara: '014-062' }]]],
    ['comedor-capitoneado-pupitre', [['016-071', { mascara: '016-072' }]]],
    ['comedor-capitoneado-chino-pupitre', [['017-076', { mascara: '017-077' }]]],
    ['comedor-capitoneado-4-patas', [['019-086'], ['018-081', { mascara: '018-082' }]]],
    ['comedor-cedro-pequeno', [['020-090', { mascara: '020-091' }], ['021-095', { mascara: '021-096' }]]],
    ['comedor-cedro-pequeno-4-patas', [['023-105', { mascara: '023-106' }], ['022-100', { mascara: '022-101' }]]],
    ['comedor-cedro-grande-4-patas', [['024-110', { mascara: '024-111' }]]],
    ['comedor-cedro-grande-pupitre', [['025-115']]],
  ],
  tocadores: [
    ['repisa-sin-cajones', [['003-002'], ['003-001', { izquierda: 27 }]]],
    ['repisa-con-cajones', [['004-004', { derecha: 26 }]]],
    ['tocador-hollywood-mini', [['005-008', { abajo: 5 }]]],
    ['tocador-coqueto', [['006-011', { abajo: 5 }], ['006-010', { abajo: 4 }]]],
    ['tocador-hollywood-corredizo', [['016-045', { abajo: 5 }]]],
    ['tocador-hollywood-80', [['008-018'], ['008-017']]],
    ['tocador-hollywood-80-diamante', [['010-026', { abajo: 5 }]]],
    ['tocador-hollywood-80-repisa', [['011-028', { abajo: 5 }]]],
    ['tocador-hollywood-80-sandblasteado', [['018-052', { arriba: 17 }]]],
    ['torre-hollywood', [['012-032'], ['012-031']]],
    ['torre-hollywood-sandblasteada', [['021-060']]],
    ['tocador-hollywood-120', [['014-039'], ['014-040']]],
    ['tocador-hollywood-120-bombillo', [['015-042'], ['015-043']]],
    ['tocador-hollywood-120-sandblasteado', [['022-062'], ['022-063', { abajo: 13 }]]],
    ['tocador-hollywood-120-perforado', [['024-069', { abajo: 12 }]]],
    ['tocador-hollywood-120-repisa', [['025-072', { abajo: 5 }]]],
    ['tocador-hollywood-120-repisa-corredizo', [['026-075'], ['026-074']]],
  ],
};

const archivo = (dir, clave) => {
  const f = fs.readdirSync(dir).find((x) => x.startsWith(`img-${clave}.`));
  if (!f) throw new Error(`${dir}: no está la imagen ${clave}`);
  return path.join(dir, f);
};

/** Filas/columnas donde hay foto en una captura de pantalla (lo demás es negro o la interfaz). */
async function soloFoto(entrada) {
  const { data, info } = await sharp(entrada).greyscale().raw().toBuffer({ resolveWithObject: true });
  const filaViva = (y) => {
    let suma = 0;
    let vivos = 0;
    for (let x = 0; x < info.width; x++) {
      const v = data[y * info.width + x];
      suma += v;
      if (v > 40) vivos++;
    }
    return vivos / info.width > 0.6 && suma / info.width > 45;
  };
  // El tramo más largo de filas «con foto».
  let mejor = [0, 0];
  let ini = -1;
  for (let y = 0; y <= info.height; y++) {
    const viva = y < info.height && filaViva(y);
    if (viva && ini < 0) ini = y;
    if (!viva && ini >= 0) {
      if (y - ini > mejor[1] - mejor[0]) mejor = [ini, y];
      ini = -1;
    }
  }
  return sharp(entrada).extract({ left: 0, top: mejor[0] + 2, width: info.width, height: mejor[1] - mejor[0] - 4 });
}

/** Mueble recortado (máscara) sobre el fondo del sitio, en 4:3 y con margen. */
async function sobreFondo(entrada, mascara) {
  const rgb = sharp(entrada).removeAlpha();
  const { width, height } = await rgb.metadata();
  const alfa = await sharp(mascara).greyscale().resize(width, height).raw().toBuffer();
  let [x0, y0, x1, y1] = [width, height, 0, 0];
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++)
      if (alfa[y * width + x] > 24) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  const bw = x1 - x0 + 1;
  const bh = y1 - y0 + 1;
  // En dos pasos: sharp recorta antes de unir canales si va todo en la misma cadena.
  const rgba = await sharp(await rgb.toBuffer())
    .joinChannel(await sharp(alfa, { raw: { width, height, channels: 1 } }).png().toBuffer())
    .png()
    .toBuffer();
  const recorte = await sharp(rgba).extract({ left: x0, top: y0, width: bw, height: bh }).png().toBuffer();
  const cw = Math.round(Math.max(bw / 0.84, ((bh / 0.84) * 4) / 3));
  const ch = Math.round((cw * 3) / 4);
  return sharp({ create: { width: cw, height: ch, channels: 3, background: FONDO } }).composite([
    { input: recorte, left: Math.round((cw - bw) / 2), top: Math.round((ch - bh) / 2 + bh * 0.02) },
  ]);
}

const filas = ['# Fotos de comedores y tocadores (catálogos en PDF del 2026-12-18)', '', 'Generado por `scripts/fotos-pdf-2026-12-18.mjs`.', '', '| Foto | Catálogo | Imagen (página-n.º) | Tratamiento | MD5 |', '|---|---|---|---|---|'];
for (const [cat, lista] of Object.entries(FOTOS)) {
  const pdf = path.join(MATERIAL, PDF[cat]);
  const dir = path.join(TMP, cat);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    execFileSync('pdfimages', ['-all', '-p', ...PAGINAS[cat], pdf, path.join(dir, 'img')]);
  }
  const destino = path.join('assets', cat);
  for (const f of fs.readdirSync(destino)) if (/\.(png|jpe?g|webp)$/i.test(f)) fs.rmSync(path.join(destino, f));
  for (const [id, fotos] of lista) {
    for (const [n, [clave, op = {}]] of fotos.entries()) {
      const entrada = archivo(dir, clave);
      let img;
      let trato = 'tal cual';
      if (op.mascara) {
        img = await sobreFondo(entrada, archivo(dir, op.mascara));
        trato = 'recorte sobre fondo claro';
      } else if (op.captura) {
        img = await soloFoto(entrada);
        trato = 'foto dentro de una captura';
      } else {
        img = sharp(entrada);
        const { width, height } = await img.metadata();
        const arriba = Math.round((height * (op.arriba ?? 0)) / 100);
        const abajo = Math.round((height * (op.abajo ?? 0)) / 100);
        const izquierda = Math.round((width * (op.izquierda ?? 0)) / 100);
        const derecha = Math.round((width * (op.derecha ?? 0)) / 100);
        if (arriba || abajo || izquierda || derecha) {
          img = img.extract({ left: izquierda, top: arriba, width: width - izquierda - derecha, height: height - arriba - abajo });
          trato = [
            arriba && `sin ${op.arriba}% de arriba (letrero)`,
            abajo && `sin ${op.abajo}% de abajo (marca de la cámara)`,
            izquierda && `sin ${op.izquierda}% de la izquierda (mueble con personajes al fondo)`,
            derecha && `sin ${op.derecha}% de la derecha (mueble con personajes al fondo)`,
          ].filter(Boolean).join(', ');
        }
      }
      const salida = path.join(destino, `${id}-${n + 1}.jpg`);
      await img.jpeg({ quality: 92, mozjpeg: true }).toFile(salida);
      const md5 = crypto.createHash('md5').update(fs.readFileSync(salida)).digest('hex');
      filas.push(`| \`${cat}/${id}-${n + 1}.jpg\` | ${PDF[cat]} | ${clave} | ${trato} | \`${md5}\` |`);
    }
  }
}
fs.writeFileSync('assets/ORIGEN-PDF-2026-12-18.md', filas.join('\n') + '\n');
console.log(`${filas.length - 6} fotos → assets/comedores, assets/tocadores`);
