# Pendientes

## Del cliente

- [x] ~~Fotos de las 16 salas~~ — llegaron el 2026-11-26 (todas con nombre y precio del brief).
- [ ] **Confirmar las fotos del colchón**: llegaron 6 fotos de colchones (sin nombre ni precio) y
      se pusieron en la promoción de 1.40 × 1.90 m; confirmar que son de ese colchón. La pieza
      promocional original del brief sigue sin llegar.
- [ ] **Confirmar la forma de las salas** (filtro «Salas en L»): se clasificaron mirando las fotos
      (sofá con chaise o esquinero = en L; 18 de 26). Sin etiqueta: Dubai, Roma, Tokio, Miami,
      Múnich, cubo grande, huevo y huevo con carro. «Salas compactas»: solo la cubo pequeña.
- [ ] **«¡Nuevo diseño!» a 1.299.000** (`_material-cliente/extraido/nuevo-diseno-1299000.jpg`):
      sala curva sin nombre. Para publicarla hace falta su nombre (y confirmar el precio).
- [ ] **Muestrarios de telas** (`_material-cliente/extraido/muestrario-telas-*.jpg`): se pueden
      mostrar como «Telas y colores» si el cliente lo quiere.
- [ ] Nombre: la foto dice «Sala Charlestone»; el brief, «Sala Charleston» (se dejó el del brief).
- [ ] **Comedores y tocadores**: modelos, fotos y precios.
- [ ] **Promoción «¡Gira y gana!»** (diapositiva 3 del catálogo de salas: descuentos de hasta
      $100.000). No se publicó: la pieza aún dice «AQUÍ VA EL LOGO» y no hay condiciones.
- [ ] **Datos legales** para la política de privacidad: razón social, NIT, correo de contacto.
- [ ] Revisar con un asesor los textos de `/privacidad/` y `/terminos/` (son una base).

## Antes de publicar

- [ ] Conectar el repositorio a Vercel (o el hosting elegido). Con Vercel, cada push a `main`
      publica.
- [ ] Dominio definitivo y variable `SITE_URL` (canonical, Open Graph absoluto, sitemap).
- [ ] Con el dominio estable en HTTPS, considerar `includeSubDomains; preload` en HSTS
      (`scripts/encabezados.mjs`), solo si todos los subdominios tienen HTTPS.
- [ ] Probar en producción: `npm run qa -- https://dominio/` y revisar los encabezados.

## Decisiones

- **Fuera del sitio por decisión del cliente (2026-11-09):** las 13 bases cama del PowerPoint
  «CATALOGO BASE CAMAS» y los combos «Sala L baúl y sofá cama» y «Sala L baúl especial y sofá
  cama» (diapositivas 4 y 5 del catálogo de salas). El material sigue en `_material-cliente/`
  (el 2026-11-26 llegó también la versión en PDF de las bases cama; no se agregó).
- «Quiero este» va directo a la Línea 1; «Consultar» y el botón flotante dejan elegir línea
  (`LINEA_PRINCIPAL` en `src/lib/empresa.ts`).
- Portada: Sala L (foto 1) y Sala cubo grande (foto 2), elegidas en `src/lib/seleccion.ts`.
