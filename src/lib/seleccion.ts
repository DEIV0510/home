/**
 * Encuadre de la foto de portada en la tarjeta (object-position), solo donde el recorte 4:3
 * cortaba el nombre y el precio que trae impresos la foto. La foto no se toca: el visor la
 * muestra completa.
 */
export const FOCO: Record<string, string> = {
  'sala-madrid': '100% 50%',
  'sala-ibiza-2-0': '50% 0%',
  'sala-miami': '50% 0%',
  'sala-nube': '50% 0%',
};

// Fotos elegidas a mano para la portada: id del producto (src/data/catalogo.ts), número de
// foto (1 = portada de la tarjeta) y encuadre. Si llega una foto mejor, basta con cambiarla aquí.
export const HEROE = {
  principal: { id: 'sala-l', n: 1, foco: '38% 62%' },
  secundaria: { id: 'sala-cubo-grande', n: 2, foco: '50% 60%' },
};
