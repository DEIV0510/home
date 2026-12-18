// Catálogo de HOME PREMIUM: la única fuente de productos, categorías y precios del sitio.
//
// Reglas:
// · Nombres y precios EXACTOS del brief del cliente y de sus catálogos en PowerPoint y PDF
//   (_material-cliente/, ver assets/ORIGEN.md). No se inventan productos ni precios.
// · `precio: null` = sin precio publicado (comedores y tocadores, por pedido del cliente el
//   2026-12-18): la tarjeta dice «Precio por WhatsApp» y el mensaje no lleva cifra.
// · Las fotos NO se declaran aquí: `npm run fotos` busca en assets/<categoría>/ los archivos
//   <id>-1.png, <id>-2.jpg… y escribe src/data/fotos.json. Producto sin foto = «foto pendiente».
// · `etiquetas` (en L / compacta) solo donde el nombre o la foto lo muestran claramente: sofá con
//   chaise o esquinero = «en L»; curvas o de sofá + poltronas, sin etiqueta.
// · Este archivo lo leen también los scripts de Node (tipos borrables, sin imports).

export type CategoriaId = 'salas' | 'sofas-cama' | 'colchones' | 'bases-cama' | 'comedores' | 'tocadores';
export type Etiqueta = 'en-l' | 'compacta';

/** Precio por ancho: el catálogo de bases cama dice «MEDIDA: 100, 120, 140» (cm). */
export interface Medida {
  cm: number;
  precio: number;
}

export interface Producto {
  id: string;
  nombre: string;
  categoria: CategoriaId;
  /** Artículo para el mensaje de WhatsApp: «la Sala…», «el Sofá cama…». */
  articulo: 'la' | 'el';
  /** Precio en pesos colombianos. Con `medidas`, el menor («Desde»). `null`: se cotiza por WhatsApp. */
  precio: number | null;
  /** Dato corto bajo el nombre y en el mensaje: «80 × 170 cm», «Vidrio de 8 mm». */
  detalle?: string;
  /** Si el precio cambia con el ancho: la tarjeta muestra los tres y deja elegir. */
  medidas?: Medida[];
  etiquetas?: Etiqueta[];
  /** De dónde salió el dato: el brief escrito o el catálogo en PowerPoint (diapositiva). */
  origen: string;
}

export interface Categoria {
  id: CategoriaId;
  nombre: string;
  /** Producto cuya primera foto ilustra la categoría (si tiene). */
  portada?: string;
}

export const CATEGORIAS: Categoria[] = [
  { id: 'salas', nombre: 'Salas', portada: 'sala-l' },
  { id: 'sofas-cama', nombre: 'Sofás cama', portada: 'sofa-cama-180' },
  { id: 'colchones', nombre: 'Colchones', portada: 'colchon' },
  { id: 'bases-cama', nombre: 'Bases cama', portada: 'base-cama-espejo-m-piecero' },
  { id: 'comedores', nombre: 'Comedores', portada: 'comedor-capitoneado-4-patas' },
  { id: 'tocadores', nombre: 'Tocadores', portada: 'tocador-hollywood-120-bombillo' },
];

const sala = (id: string, nombre: string, precio: number, origen: string, etiquetas?: Etiqueta[]): Producto => ({
  id,
  nombre,
  categoria: 'salas',
  articulo: 'la',
  precio,
  origen,
  ...(etiquetas ? { etiquetas } : {}),
});

const PPT_SALAS = 'Catálogo de salas (PowerPoint), diapositiva';
const PDF_CAMAS = 'Catálogo de bases cama (PDF del cliente, 2026-12-15), página';
const PDF_COMEDORES = 'Catálogo de comedores (PDF del cliente, 2026-12-18), página';
const PDF_TOCADORES = 'Catálogo de belleza (PDF del cliente, 2026-12-18), página';
const WA = 'foto por WhatsApp 2026-11-26 (assets/ORIGEN-WHATSAPP-2026-11-26.md)';

export const PRODUCTOS: Producto[] = [
  // ── Salas: los 26 modelos del brief, en su orden y con sus precios exactos ──
  sala('sala-charleston', 'Sala Charleston', 999999, `brief + ${WA}`, ['en-l']),
  sala('sala-cubo-pequena', 'Sala cubo pequeña', 1049000, `brief + ${PPT_SALAS} 6`, ['en-l', 'compacta']),
  sala('sala-rinonera', 'Sala riñonera', 1099999, `brief + ${PPT_SALAS} 7`, ['en-l']),
  sala('sala-rinonera-rajada', 'Sala riñonera rajada', 1099999, `brief + ${PPT_SALAS} 8`, ['en-l']),
  sala('sala-dubai', 'Sala Dubai', 1099999, `brief + ${WA}`),
  sala('sala-cubo-grande', 'Sala cubo grande', 1199000, `brief + ${PPT_SALAS} 9`),
  sala('sala-l', 'Sala L', 1299999, `brief + ${PPT_SALAS} 12`, ['en-l']),
  sala('sala-barcelona', 'Sala Barcelona', 1299999, `brief + ${WA}`, ['en-l']),
  sala('sala-ibiza-2-0', 'Sala Ibiza 2.0', 1299999, `brief + ${WA}`, ['en-l']),
  sala('sala-paredes', 'Sala Paredes', 1299999, `brief + ${WA}`, ['en-l']),
  sala('sala-roma', 'Sala Roma', 1299999, `brief + ${WA}`),
  sala('sala-madrid', 'Sala Madrid', 1299999, `brief + ${WA}`, ['en-l']),
  sala('sala-suiza-2-0', 'Sala Suiza 2.0', 1299999, `brief + ${WA}`, ['en-l']),
  sala('sala-audi', 'Sala Audi', 1349999, `brief + ${PPT_SALAS} 10`, ['en-l']),
  sala('sala-brazo-en-h', 'Sala brazo en H', 1399999, `brief + ${PPT_SALAS} 11`, ['en-l']),
  sala('sala-tokio', 'Sala Tokio', 1499999, `brief + ${WA}`),
  sala('sala-texas', 'Sala Texas', 1599999, `brief + ${WA}`, ['en-l']),
  sala('sala-miami', 'Sala Miami', 1599999, `brief + ${WA}`),
  sala('sala-nube', 'Sala Nube', 1699999, `brief + ${WA}`, ['en-l']),
  sala('sala-l-baul', 'Sala L Baúl', 1709999, `brief + ${PPT_SALAS} 13`, ['en-l']),
  sala('sala-munich', 'Sala Múnich', 1699999, `brief + ${WA}`),
  sala('sala-huevo', 'Sala huevo', 2129999, `brief + ${PPT_SALAS} 14`),
  sala('sala-milan', 'Sala Milán', 2199999, `brief + ${WA}`, ['en-l']),
  sala('sala-huevo-con-carro', 'Sala huevo con carro', 2299999, `brief + ${PPT_SALAS} 15`),
  sala('sala-milan-2-0', 'Sala Milán 2.0', 2399999, `brief + ${WA}`, ['en-l']),
  sala('sala-oslo', 'Sala Oslo', 1149999, `brief + ${WA}`, ['en-l']),

  // ── Sofás cama ──
  { id: 'sofa-cama-150', nombre: 'Sofá cama de 1.50 m de ancho', categoria: 'sofas-cama', articulo: 'el', precio: 1249999, origen: `brief + ${PPT_SALAS} 16` },
  { id: 'sofa-cama-180', nombre: 'Sofá cama de 1.80 m de ancho', categoria: 'sofas-cama', articulo: 'el', precio: 1299999, origen: `brief + ${PPT_SALAS} 17` },

  // ── Bases cama: los 13 modelos del catálogo, con su precio por ancho (100 / 120 / 140 cm) ──
  ...(
    [
      ['base-cama-capitoneada-luces-led', 'Base cama capitoneada con luces LED', [840000, 850000, 870000], 3],
      ['base-cama-espejo-m-piecero', 'Base cama espejo en “M” con piecero', [980000, 1050000, 1050000], 4],
      ['base-cama-nube-rayada', 'Base cama nube rayada', [950000, 960000, 990000], 5],
      ['base-cama-nube-almeja', 'Base cama nube en almeja', [950000, 960000, 990000], 6],
      ['base-cama-m-espejo', 'Base cama en “M” con espejo', [840000, 850000, 870000], 7],
      ['base-cama-trenzada-led-espejo', 'Base cama trenzada con luces LED y espejo', [1000000, 1050000, 1070000], 8],
      ['base-cama-trenzada-piecero', 'Base cama trenzada con piecero', [980000, 1050000, 1050000], 9],
      ['base-cama-trenzada', 'Base cama trenzada', [770000, 800000, 830000], 10],
      ['base-cama-reina', 'Base cama Reina', [830000, 850000, 870000], 11],
      ['base-cama-triangulo', 'Base cama triángulo', [800000, 820000, 850000], 12],
      ['base-cama-capitoneada-cuadrada', 'Base cama capitoneada cuadrada', [680000, 700000, 750000], 13],
      ['base-cama-rajada-piecero', 'Base cama rajada con piecero', [810000, 830000, 860000], 14],
      ['base-cama-capitoneada-copete', 'Base cama capitoneada con copete', [680000, 700000, 720000], 15],
    ] as const
  ).map(
    ([id, nombre, precios, pagina]): Producto => ({
      id,
      nombre,
      categoria: 'bases-cama',
      articulo: 'la',
      precio: Math.min(...precios),
      medidas: [100, 120, 140].map((cm, i) => ({ cm, precio: precios[i] })),
      origen: `${PDF_CAMAS} ${pagina}`,
    }),
  ),

  // ── Comedores: los 14 modelos del catálogo, sin precio (todos en 4 o 6 puestos) ──
  ...(
    [
    ['comedor-tubular-negro', 'Comedor tubular negro', null, 3],
    ['comedor-tubular-gris', 'Comedor tubular gris', null, 4],
    ['comedor-entamborado', 'Comedor entamborado', 'Vidrio de 8 mm', 5],
    ['comedor-chino-entamborado', 'Comedor chino entamborado', null, 9],
    ['comedor-chino-entamborado-puff', 'Comedor chino entamborado base 7 con dos puff', null, 10],
    ['comedor-macizo', 'Comedor macizo', 'Vidrio de 8 mm', 11],
    ['comedor-capitoneado', 'Comedor capitoneado', null, 14],
    ['comedor-capitoneado-pupitre', 'Comedor capitoneado mesa pupitre', 'Vidrio protector de 4 mm', 16],
    ['comedor-capitoneado-chino-pupitre', 'Comedor capitoneado chino mesa pupitre', null, 17],
    ['comedor-capitoneado-4-patas', 'Comedor capitoneado mesa 4 patas', 'Vidrio de 8 mm', 18],
    ['comedor-cedro-pequeno', 'Comedor cedro pequeño', null, 20],
    ['comedor-cedro-pequeno-4-patas', 'Comedor cedro pequeño base 4 patas', 'Vidrio de 8 mm', 22],
    ['comedor-cedro-grande-4-patas', 'Comedor cedro grande base 4 patas', null, 24],
    ['comedor-cedro-grande-pupitre', 'Comedor cedro grande mesa pupitre', null, 25],
    ] as const
  ).map(
    ([id, nombre, detalle, pagina]): Producto => ({
      id,
      nombre,
      categoria: 'comedores',
      articulo: 'el',
      precio: null,
      ...(detalle ? { detalle } : {}),
      origen: `${PDF_COMEDORES} ${pagina}`,
    }),
  ),

  // ── Tocadores (catálogo de belleza): 17 modelos, sin precio; medida = ancho × alto ──
  ...(
    [
    ['tocador-hollywood-mini', 'Tocador Hollywood mini 4 cajones', '60 × 170 cm', 5, 'el'],
    ['tocador-coqueto', 'Tocador coqueto', '60 × 170 cm', 6, 'el'],
    ['tocador-hollywood-corredizo', 'Tocador Hollywood corredizo', '60 × 170 cm', 16, 'el'],
    ['tocador-hollywood-80', 'Tocador Hollywood', '80 × 170 cm', 8, 'el'],
    ['tocador-hollywood-80-diamante', 'Tocador Hollywood cajón espejo botón diamante', '80 × 170 cm', 10, 'el'],
    ['tocador-hollywood-80-repisa', 'Tocador Hollywood con repisa', '80 × 170 cm', 11, 'el'],
    ['tocador-hollywood-80-sandblasteado', 'Tocador Hollywood sandblasteado', '80 × 170 cm', 18, 'el'],
    ['torre-hollywood', 'Torre Hollywood', '85 × 170 cm', 12, 'la'],
    ['torre-hollywood-sandblasteada', 'Torre Hollywood sandblasteada', null, 21, 'la'],
    ['tocador-hollywood-120', 'Tocador Hollywood', '120 × 170 cm', 14, 'el'],
    ['tocador-hollywood-120-bombillo', 'Tocador Hollywood bombillo externo', '120 × 170 cm', 15, 'el'],
    ['tocador-hollywood-120-sandblasteado', 'Tocador Hollywood sandblasteado', '120 × 170 cm', 22, 'el'],
    ['tocador-hollywood-120-perforado', 'Tocador Hollywood espejo perforado', '120 × 170 cm', 24, 'el'],
    ['tocador-hollywood-120-repisa', 'Tocador Hollywood con repisa', '120 × 170 cm', 25, 'el'],
    ['tocador-hollywood-120-repisa-corredizo', 'Tocador Hollywood con repisa y espejo corredizo', '120 × 170 cm', 26, 'el'],
    // Las repisas van al final: la sección abre con un tocador.
    ['repisa-sin-cajones', 'Repisa sin cajones', '25 × 170 cm', 3, 'la'],
    ['repisa-con-cajones', 'Repisa con cajones', '25 × 170 cm', 4, 'la'],
    ] as const
  ).map(
    ([id, nombre, detalle, pagina, articulo]): Producto => ({
      id,
      nombre,
      categoria: 'tocadores',
      articulo,
      precio: null,
      ...(detalle ? { detalle } : {}),
      origen: `${PDF_TOCADORES} ${pagina}`,
    }),
  ),
];
// Las bases cama se quitaron el 2026-11-09 y el cliente pidió agregarlas el 2026-12-15. Siguen
// fuera los combos «Sala L baúl (especial) y sofá cama»: no agregarlos sin su OK.

/**
 * Colchón destacado. Cambiado por el cliente el 2026-12-01: «Colchón Premium pillow doble, 40 cm,
 * 999.990, 1.40 × 1.90» (antes: «Colchones ortopédicos y semiortopédicos», $799.999, del brief).
 * `alto`: 40 cm (el cliente escribió «de ancho» y confirmó el mismo día que es el alto).
 * Garantía de 5 años y envío gratis: confirmados por el cliente el 2026-12-01.
 */
export const COLCHON = {
  id: 'colchon',
  nombre: 'Colchón Premium Pillow doble',
  medida: '1.40 × 1.90 m',
  alto: '40 cm',
  precio: 999990,
  garantia: '5 años',
  envio: 'Envío totalmente gratis',
  origen: 'cliente (2026-12-01)',
};
