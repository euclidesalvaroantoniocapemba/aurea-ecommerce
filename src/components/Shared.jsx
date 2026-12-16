import React from "react";
import { Check, Star } from "lucide-react";

// Elemento de assinatura visual: losango dourado (faceta de gema) usado
// como separador de secções
export function FacetDivider() {
  return (
    <div className="facet-row">
      <span className="facet" />
      <div className="rule" />
      <span className="facet" />
    </div>
  );
}

// Notificação flutuante (ex: "produto adicionado ao carrinho")
export function Toast({ message, show }) {
  if (!show) return null;
  return (
    <div className="toast">
      <Check size={16} />
      <span>{message}</span>
    </div>
  );
}

// Classificação por estrelas de um produto
export function Stars({ rating }) {
  return (
    <span className="product-rating">
      <Star size={12} fill="currentColor" /> {rating.toFixed(1)}
    </span>
  );
}
