"""Ordena el lote de fotos que el cliente mandó por WhatsApp el 2026-11-26 (y el PDF de bases cama).

- Originales (bytes tal cual, nombre original) → _material-cliente/whatsapp-2026-11-26/  (no se suben).
- Fotos de producto → assets/<categoría>/<id>-<n>.jpg  (copias exactas, sin recomprimir).
- Piezas que no son de ningún producto del catálogo → _material-cliente/extraido/ (sí se suben,
  como referencia): el diseño nuevo sin nombre y los muestrarios de telas.
- Escribe assets/ORIGEN-WHATSAPP-2026-11-26.md con la huella MD5 de cada foto.

La asignación se hizo mirando cada foto: las de salas traen el nombre y el precio impresos (los 16
coinciden con el brief). Uso: python -I scripts/registrar-whatsapp-2026-11-26.py  (una sola vez).
"""
import hashlib
import os
import shutil

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOTE = os.path.join(RAIZ, '_material-cliente', 'whatsapp-2026-11-26')
PREF = 'WhatsApp Image 2026-11-26 at '

# (sufijo del nombre original, destino relativo a assets/ o a _material-cliente/, qué es)
MAPA = [
    ('12.04.42 PM (1)', 'salas/sala-nube-1.jpg', 'Sala Nube · 1.699.999'),
    ('12.04.43 PM (1)', 'salas/sala-oslo-1.jpg', 'Sala Oslo · 1.149.999'),
    ('12.04.43 PM (2)', 'salas/sala-madrid-1.jpg', 'Sala Madrid · 1.299.999'),
    ('12.04.43 PM (3)', 'salas/sala-milan-2-0-1.jpg', 'Sala Milán 2.0 · 2.399.999'),
    ('12.04.43 PM (4)', 'salas/sala-dubai-1.jpg', 'Sala Dubai · 1.099.999'),
    ('12.04.43 PM (5)', 'salas/sala-milan-1.jpg', 'Sala Milán · 2.199.999 (collage de 3)'),
    ('12.04.43 PM', 'salas/sala-roma-1.jpg', 'Sala Roma · 1.299.999'),
    ('12.04.44 PM (1)', 'salas/sala-suiza-2-0-1.jpg', 'Sala Suiza 2.0 · 1.299.999'),
    ('12.04.44 PM (2)', 'salas/sala-charleston-1.jpg', 'Sala Charleston · $999.999 (la foto dice «Charlestone»)'),
    ('12.04.44 PM (3)', 'salas/sala-munich-1.jpg', 'Sala Múnich · 1.699.999'),
    ('12.04.44 PM (4)', 'salas/sala-miami-1.jpg', 'Sala Miami · 1.599.999'),
    ('12.04.44 PM', 'salas/sala-tokio-1.jpg', 'Sala Tokio · 1.499.999'),
    ('12.04.45 PM (1)', 'salas/sala-paredes-1.jpg', 'Sala Paredes · 1.299.999'),
    ('12.04.45 PM (2)', 'salas/sala-barcelona-1.jpg', 'Sala Barcelona · 1.299.999'),
    ('12.04.45 PM (3)', 'salas/sala-texas-1.jpg', 'Sala Texas · 1.599.999'),
    ('12.04.45 PM', 'salas/sala-ibiza-2-0-1.jpg', 'Sala Ibiza 2.0 · 1.299.999'),
    # Colchones (sin nombre ni precio impresos; el único colchón del catálogo es la promoción).
    ('12.05.15 PM (2)', 'colchones/colchon-1.jpg', 'Colchón: costado con franjas'),
    ('12.05.14 PM (1)', 'colchones/colchon-2.jpg', 'Colchón: cubierta estampada'),
    ('12.05.15 PM', 'colchones/colchon-3.jpg', 'Colchón: con plástico de fábrica'),
    ('12.05.15 PM (1)', 'colchones/colchon-4.jpg', 'Colchón: midiendo el alto'),
    ('12.05.16 PM', 'colchones/colchon-5.jpg', 'Colchón: midiendo el ancho'),
    ('12.05.14 PM', 'colchones/colchon-6.jpg', 'Colchones apilados en el taller'),
    # No son de ningún producto del catálogo: quedan como referencia.
    ('12.04.42 PM', '../_material-cliente/extraido/nuevo-diseno-1299000.jpg', '«¡Nuevo diseño!» · 1.299.000, sin nombre'),
    ('12.45.12 PM', '../_material-cliente/extraido/muestrario-telas-1.jpg', 'Muestrario de telas'),
    ('12.45.13 PM', '../_material-cliente/extraido/muestrario-telas-2.jpg', 'Muestrario de telas'),
]

os.makedirs(LOTE, exist_ok=True)
filas = []
for sufijo, destino, que in MAPA:
    nombre = f'{PREF}{sufijo}.jpeg'
    suelto = os.path.join(RAIZ, nombre)
    guardado = os.path.join(LOTE, nombre)
    if os.path.exists(suelto):
        shutil.move(suelto, guardado)
    with open(guardado, 'rb') as fh:
        datos = fh.read()
    ruta = os.path.normpath(os.path.join(RAIZ, 'assets', destino))
    os.makedirs(os.path.dirname(ruta), exist_ok=True)
    with open(ruta, 'wb') as fh:
        fh.write(datos)
    filas.append(f'| `{destino.replace("../", "")}` | {que} | `{nombre}` | `{hashlib.md5(datos).hexdigest()}` |')
    print(f'{sufijo:16} -> {destino}')

pdf = 'CATALOGO BASE CAMAS.pdf'
if os.path.exists(os.path.join(RAIZ, pdf)):
    shutil.move(os.path.join(RAIZ, pdf), os.path.join(RAIZ, '_material-cliente', pdf))
    print(f'{pdf} -> _material-cliente/')

texto = [
    '# Fotos recibidas por WhatsApp el 2026-11-26',
    '',
    'Generado por `scripts/registrar-whatsapp-2026-11-26.py`. Bytes copiados tal cual; los originales',
    'con su nombre de WhatsApp están en `_material-cliente/whatsapp-2026-11-26/` (no se suben). Con el',
    'lote llegó también `CATALOGO BASE CAMAS.pdf` (`_material-cliente/`): las bases cama siguen fuera',
    'del sitio por decisión del cliente.',
    '',
    '| Archivo | Qué es | Original | MD5 |',
    '|---|---|---|---|',
    *filas,
    '',
]
with open(os.path.join(RAIZ, 'assets', 'ORIGEN-WHATSAPP-2026-11-26.md'), 'w', encoding='utf-8', newline='\n') as fh:
    fh.write('\n'.join(texto))
print('-> assets/ORIGEN-WHATSAPP-2026-11-26.md')
