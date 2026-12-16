// Devolve a URL da imagem de um produto a partir de uma seed determinística
export function imgUrl(seed) {
  return `https://picsum.photos/seed/${seed}/700/700`;
}

// Formata um valor numérico como Kwanza (Kz)
export function formatKz(value) {
  return value.toLocaleString("pt-PT", { minimumFractionDigits: 0 }) + " Kz";
}

// Taxa de IVA aplicada no carrinho e checkout (Angola)
export const TAX_RATE = 0.14;
