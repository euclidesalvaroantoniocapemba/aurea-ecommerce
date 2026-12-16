import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CATEGORIES } from "../data/products.js";
import { imgUrl, formatKz } from "../utils/format.js";
import { useCart } from "../context/CartContext.jsx";

// Linha de item no carrinho, com quantidade editável e remoção
export default function CartItemRow({ item }) {
  const { dispatch } = useCart();
  return (
    <div className="cart-row">
      <img src={imgUrl(item.seed)} alt={item.name} />
      <div>
        <div className="cart-item-name display">{item.name}</div>
        <div className="cart-item-cat">{CATEGORIES.find((c) => c.id === item.category)?.name}</div>
      </div>
      <div className="qty-cell">
        <div className="qty-control">
          <button onClick={() => dispatch({ type: "SET_QTY", id: item.id, qty: item.qty - 1 })} aria-label="Diminuir quantidade">
            <Minus size={13} />
          </button>
          <input
            value={item.qty}
            onChange={(e) => {
              const v = parseInt(e.target.value.replace(/\D/g, ""), 10);
              dispatch({ type: "SET_QTY", id: item.id, qty: isNaN(v) ? 1 : v });
            }}
            aria-label={`Quantidade de ${item.name}`}
          />
          <button onClick={() => dispatch({ type: "SET_QTY", id: item.id, qty: item.qty + 1 })} aria-label="Aumentar quantidade">
            <Plus size={13} />
          </button>
        </div>
      </div>
      <div className="total-cell" style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div className="cart-item-total display">{formatKz(item.qty * item.price)}</div>
        <button className="remove-btn" onClick={() => dispatch({ type: "REMOVE", id: item.id })} aria-label={`Remover ${item.name}`}>
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
