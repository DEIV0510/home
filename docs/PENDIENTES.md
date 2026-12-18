# Pendientes

## Del cliente

- [x] ~~Fotos de las 16 salas~~ — llegaron el 2026-11-26 (todas con nombre y precio del brief).
- [ ] **Colchón** (cambiado por el cliente el 2026-12-01 a «Colchón Premium Pillow doble», $999.990,
      1.40 × 1.90 m; el mismo día confirmó el alto de 40 cm, la garantía de 5 años y el envío
      gratis): falta confirmar que las 6 fotos son de este colchón.
- [ ] **Bases cama** (agregadas a pedido del cliente el 2026-12-15, 13 modelos del PDF): confirmar
      si el precio incluye el colchón que sale en las fotos (el catálogo no lo dice; en el sitio
      tampoco), y dos precios que se repiten: «Espejo en “M” con piecero» y «Trenzada con piecero»
      cuestan lo mismo en 120 y en 140 cm ($1.050.000). En las fotos de Reina y Triángulo se lee
      otra marca en el colchón («Mundo del Colchón»): pedir otra foto si no quieren que salga.
- [ ] **Confirmar la forma de las salas** (filtro «Salas en L»): se clasificaron mirando las fotos
      (sofá con chaise o esquinero = en L; 18 de 26). Sin etiqueta: Dubai, Roma, Tokio, Miami,
      Múnich, cubo grande, huevo y huevo con carro. «Salas compactas»: solo la cubo pequeña.
- [ ] **«¡Nuevo diseño!» a 1.299.000** (`_material-cliente/extraido/nuevo-diseno-1299000.jpg`):
      sala curva sin nombre. Para publicarla hace falta su nombre (y confirmar el precio).
- [ ] **Muestrarios de telas** (`_material-cliente/extraido/muestrario-telas-*.jpg`): se pueden
      mostrar como «Telas y colores» si el cliente lo quiere.
- [ ] Nombre: la foto dice «Sala Charlestone»; el brief, «Sala Charleston» (se dejó el del brief).
- [ ] **Comedores y tocadores** (agregados el 2026-12-18, sin precio a pedido del cliente: 14 y 17
      modelos de sus PDF). Los PDF son de otra tienda («Muebles El Punto J.A»): no se usaron su
      nombre, direcciones ni las fotos con su letrero. Confirmar que HOME PREMIUM fabrica o vende
      esos modelos, y si hay fotos propias para reemplazar las del PDF. Fuera: el tocador
      «Hollywood Hello Kitty» (personaje con marca registrada) y las páginas sin título.
- [ ] **Promoción «¡Gira y gana!»** (diapositiva 3 del catálogo de salas: descuentos de hasta
      $100.000). No se publicó: la pieza aún dice «AQUÍ VA EL LOGO» y no hay condiciones.
- [ ] **Datos legales** para la política de privacidad: razón social, NIT, correo de contacto.
- [ ] Revisar con un asesor los textos de `/privacidad/` y `/terminos/` (son una base).

## Antes de publicar

- [x] ~~Conectar el repositorio a Vercel~~ — https://home-rho-two-40.vercel.app (cada push a `main`
      publica).
- [ ] Dominio definitivo y variable `SITE_URL` (canonical, Open Graph absoluto, sitemap).
- [ ] Con el dominio estable en HTTPS, considerar `includeSubDomains; preload` en HSTS
      (`scripts/encabezados.mjs`), solo si todos los subdominios tienen HTTPS.
- [ ] Probar en producción: `npm run qa -- https://dominio/` y revisar los encabezados.

## Decisiones

- **Fuera del sitio por decisión del cliente (2026-11-09):** los combos «Sala L baúl y sofá cama»
  y «Sala L baúl especial y sofá cama» (diapositivas 4 y 5 del catálogo de salas). Las bases cama,
  que también se habían quitado, volvieron el 2026-12-15 a pedido suyo.
- Bases cama: sin ancho elegido, el precio es «Desde» y el mensaje también; al elegirlo salen el
  precio exacto y la medida en el WhatsApp.
- «Quiero este» va directo a la Línea 1; «Consultar» y el botón flotante dejan elegir línea
  (`LINEA_PRINCIPAL` en `src/lib/empresa.ts`).
- Portada: Sala Múnich (pedida por el cliente el 2026-12-01) y Sala cubo grande (foto 2), en
  `src/lib/seleccion.ts`. Colecciones: seis mosaicos (salas, sofás cama, colchones, bases cama,
  comedores y tocadores).
- Comedores y tocadores van sin precio (pedido del cliente, 2026-12-18): la tarjeta dice «Precio por
  WhatsApp» y el mensaje no lleva cifra; el detalle (medida o vidrio) distingue modelos de igual
  nombre. Van bajo «Otros muebles» del menú.
