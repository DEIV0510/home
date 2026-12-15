/**
 * Encuadre de la foto de portada en la tarjeta (object-position), solo donde el recorte
 * cortaba el nombre y el precio que trae impresos la foto, o parte del mueble. La foto no se
 * toca: el visor la muestra completa.
 */
export const FOCO: Record<string, string> = {
  'sala-madrid': '100% 50%',
  'sala-ibiza-2-0': '50% 0%',
  'sala-miami': '50% 0%',
  'sala-nube': '50% 0%',
  'base-cama-m-espejo': '50% 92%',
  'base-cama-nube-almeja': '50% 78%',
};

// Fotos elegidas a mano para la portada: id del producto (src/data/catalogo.ts), número de
// foto (1 = portada de la tarjeta) y encuadre. `origen`: punto fijo del zoom del parallax (donde la
// foto trae texto impreso, para no cortarlo). `rotulo: false` cuando la foto ya trae impresos el
// nombre y el precio (el rótulo de la portada los repetiría encima de su logo).
// Principal: Sala Múnich, elegida por el cliente (2026-12-01).
export const HEROE = {
  principal: { id: 'sala-munich', n: 1, foco: '100% 0%', origen: '100% 0%', rotulo: false },
  secundaria: { id: 'sala-cubo-grande', n: 2, foco: '50% 60%', origen: undefined },
};
