/** $1.299.999 — formato colombiano, sin decimales. */
/** Texto en lugar del precio de los modelos que se cotizan por WhatsApp. */
export const SIN_PRECIO = 'Precio por WhatsApp';
export const precio = (valor: number) => `$${new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(valor).replace(/\s/g, '')}`;

/** Quita tildes y pasa a minúsculas: «Múnich» y «munich» se encuentran igual. */
export const normalizar = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
