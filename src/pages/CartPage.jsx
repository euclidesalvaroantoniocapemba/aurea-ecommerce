import React from "react";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { formatKz, TAX_RATE } from "../utils/format.js";
import CartItemRow from "../components/CartItemRow.jsx";

// Página "Carrinho": lista de itens, cálculo de subtotal/impostos/total
export default function CartPage({ setPage }) {
  const { cart, subtotal } = useCart();
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  if (cart.length === 0) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="container empty-state">
          <ShoppingCart size={40} strokeWidth={1} />
          <p>O seu carrinho está vazio.</p>
          <button className="btn btn-cta" style={{ marginTop: 18 }} onClick={() => setPage("shop")}>
            Ir para a loja
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">{cart.reduce((s, i) => s + i.qty, 0)} artigo(s)</span>
            <h2 className="display">Carrinho</h2>
          </div>
        </div>

        <div className="cart-layout">
          <div>
            {cart.map((item) => (
              <CartItemRow key={item.id} item={item} />
            ))}
          </div>

          <div className="summary-card">
            <h3>Resumo do pedido</h3>
            <div className="summary-line"><span>Subtotal</span><span>{formatKz(subtotal)}</span></div>
            <div className="summary-line"><span>IVA (14%)</span><span>{formatKz(Math.round(tax))}</span></div>
            <div className="summary-line total"><span>Total</span><span>{formatKz(Math.round(total))}</span></div>
            <button className="btn btn-cta btn-full" style={{ marginTop: 24 }} onClick={() => setPage("checkout")}>
              Finalizar compra <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
