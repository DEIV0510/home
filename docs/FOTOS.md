# Fotos

Todas las fotos son originales del cliente. No se usan imágenes generadas, de stock ni de otras marcas.

## Cómo agregar o cambiar una foto

1. Guardar el archivo en la carpeta de su categoría con el **id del producto** (está en
   `src/data/catalogo.ts`) y un número de orden. La `-1` es la portada de la tarjeta:

   ```
   assets/salas/sala-charleston-1.jpg
   assets/salas/sala-charleston-2.jpg
   assets/colchones/colchon-1.jpg        ← foto promocional del colchón
   assets/logo/emblema-home-premium.png  ← logo (no cambiar)
   ```

2. Correr `npm run fotos`: crea AVIF y WebP en varios anchos (`public/img/`) y actualiza
   `src/data/fotos.json`. Si el nombre no coincide con ningún producto, se detiene y lo dice.
3. `npm run check` y subir.

Las fotos no se recortan, retocan ni cambian de color: solo se reducen y se convierten de formato.
La tarjeta encuadra la foto con CSS; el visor (al tocarla) la muestra completa.

Los productos sin foto van en la **carta de precios** de su colección (nombre ····· precio, con
«Quiero este» y un botón para pedir fotos por WhatsApp). Al llegar la foto, basta con agregarla: el
producto pasa solo de la carta al carrusel de fotos.

## Origen

`scripts/extraer-pptx.py` sacó las fotos de los catálogos en PowerPoint y
`scripts/registrar-whatsapp-2026-11-26.py` ordenó el lote de WhatsApp
(`_material-cliente/`, no se suben al repositorio). La relación diapositiva → producto, con la huella
de cada archivo, está en [assets/ORIGEN.md](../assets/ORIGEN.md). Las de comedores y tocadores salen
de los PDF del 2026-12-18 con `scripts/fotos-pdf-2026-12-18.mjs` (necesita `pdfimages` de poppler):
[assets/ORIGEN-PDF-2026-12-18.md](../assets/ORIGEN-PDF-2026-12-18.md).

## Estado (2026-12-18)

Las **26 salas**, los 2 sofás cama, el colchón y las **13 bases cama** tienen foto. Las 16 salas que faltaban y 6 fotos
de colchón llegaron por WhatsApp el 2026-11-26 ([assets/ORIGEN-WHATSAPP-2026-11-26.md](../assets/ORIGEN-WHATSAPP-2026-11-26.md));
cada foto de sala trae impresos su nombre y precio, y los 16 coinciden con el brief.

Esas fotos traen texto en las esquinas: por eso la consulta de la tarjeta va en el pie y no sobre
la foto, y algunas tienen un encuadre propio en la tarjeta (`FOCO` en `src/lib/seleccion.ts`) para
no cortar el nombre. El visor siempre muestra la foto completa.

Material que llegó y no está en el sitio (en `_material-cliente/`): un diseño nuevo sin nombre
(«¡Nuevo diseño!», 1.299.000) y dos muestrarios de telas.

Los **14 comedores** y los **17 tocadores** tienen foto (48 en total), sacadas de los PDF del cliente.
Los recortes del PDF (mueble sin fondo) van sobre el marfil del sitio; a las fotos de celular se les
quitó la marca de la cámara, y a dos, un letrero con teléfono o un mueble infantil con personajes al
fondo. Se dejaron fuera las fotos con el letrero o el crédito de la otra tienda. Son fotos de baja
resolución (≈600–1200 px): si el cliente manda fotos propias, reemplazarlas con el mismo id.
