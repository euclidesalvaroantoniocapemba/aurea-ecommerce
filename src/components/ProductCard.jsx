import React from "react";
import { Plus } from "lucide-react";
import { CATEGORIES } from "../data/products.js";
import { imgUrl, formatKz } from "../utils/format.js";
import { Stars } from "./Shared.jsx";

// Cartão de produto: imagem, nome, preço e botão "Adicionar ao carrinho"
export default function ProductCard({ product, onAdd }) {
  const outOfStock = product.stock === 0;
  return (
    <div className="product-card">
      <div className="product-media">
        <img src={imgUrl(product.seed)} alt={product.name} />
        {outOfStock ? (
          <span className="stock-tag">Esgotado</span>
        ) : product.promo ? (
          <span className="promo-tag">Promoção</span>
        ) : null}
      </div>
      <div className="product-info">
        <span className="product-cat">{CATEGORIES.find((c) => c.id === product.category)?.name}</span>
        <div className="product-name display">{product.name}</div>
        <Stars rating={product.rating} />
        <div className="product-price-row">
          {product.oldPrice && <span className="product-price-old">{formatKz(product.oldPrice)}</span>}
          <span className="product-price display">{formatKz(product.price)}</span>
        </div>
        <button
          className="btn btn-cta btn-full product-add"
          disabled={outOfStock}
          onClick={() => onAdd(product)}
        >
          {outOfStock ? "Indisponível" : (<><Plus size={14} /> Adicionar ao carrinho</>)}
        </button>
      </div>
    </div>
  );
}
