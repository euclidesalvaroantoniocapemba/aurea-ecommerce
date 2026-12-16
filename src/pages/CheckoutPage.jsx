import React, { useState } from "react";
import { MapPin, CreditCard, Smartphone, AlertCircle, Check } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { formatKz, imgUrl, TAX_RATE } from "../utils/format.js";

// --- Validadores e formatadores do formulário de cartão ---
function validateCardNumber(v) {
  const digits = v.replace(/\D/g, "");
  return digits.length === 16;
}
function validateExpiry(v) {
  const m = v.match(/^(\d{2})\/(\d{2})$/);
  if (!m) return false;
  const month = parseInt(m[1], 10);
  const year = 2000 + parseInt(m[2], 10);
  if (month < 1 || month > 12) return false;
  const now = new Date(2026, 7); // Agosto 2026
  const expiryDate = new Date(year, month - 1);
  return expiryDate >= now;
}
function formatCardNumber(v) {
  return v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}
function formatExpiry(v) {
  const digits = v.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return digits.slice(0, 2) + "/" + digits.slice(2);
}

// Página de checkout: dados de envio + pagamento (cartão ou Multicaixa Express)
export default function CheckoutPage({ setPage, auth, onOrderComplete }) {
  const { cart, subtotal, dispatch } = useCart();
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  const [method, setMethod] = useState("card");
  const [shipping, setShipping] = useState({
    name: auth.user?.name || "",
    address: auth.user?.address || "",
    city: "Luanda",
    phone: auth.user?.phone || "",
  });
  const [card, setCard] = useState({ holder: "", number: "", expiry: "", cvv: "" });
  const [touched, setTouched] = useState({});
  const [processing, setProcessing] = useState(false);

  const shippingErrors = {
    name: shipping.name.trim().length < 2 ? "Indique o nome completo." : "",
    address: shipping.address.trim().length < 5 ? "Indique um endereço válido." : "",
    phone: shipping.phone.trim().length < 9 ? "Indique um telefone válido." : "",
  };
  const cardErrors = {
    holder: card.holder.trim().length < 2 ? "Nome no cartão obrigatório." : "",
    number: !validateCardNumber(card.number) ? "Número de cartão inválido (16 dígitos)." : "",
    expiry: !validateExpiry(card.expiry) ? "Validade inválida ou expirada (MM/AA)." : "",
    cvv: !/^\d{3,4}$/.test(card.cvv) ? "CVV inválido." : "",
  };

  const shippingValid = Object.values(shippingErrors).every((e) => !e);
  const cardValid = Object.values(cardErrors).every((e) => !e);
  const canSubmit = shippingValid && (method === "mcx" || cardValid);

  const mark = (field) => setTouched((t) => ({ ...t, [field]: true }));

  const handleConfirm = () => {
    if (!canSubmit) {
      setTouched({ name: true, address: true, phone: true, holder: true, number: true, expiry: true, cvv: true });
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      onOrderComplete({
        id: Math.floor(100000 + Math.random() * 900000),
        date: new Date().toLocaleDateString("pt-PT"),
        items: cart.reduce((s, i) => s + i.qty, 0),
        total: Math.round(total),
        method,
      });
      dispatch({ type: "CLEAR" });
      setProcessing(false);
      setPage("confirmation");
    }, 1200);
  };

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Passo final</span>
            <h2 className="display">Checkout</h2>
          </div>
        </div>

        <div className="checkout-layout">
          <div>
            <div className="checkout-section">
              <h3><MapPin size={17} color="var(--gold)" /> Dados de envio</h3>
              <div className="form-grid">
                <div className={`field ${touched.name && shippingErrors.name ? "invalid" : ""}`}>
                  <label>Nome completo</label>
                  <input value={shipping.name} onBlur={() => mark("name")}
                    onChange={(e) => setShipping({ ...shipping, name: e.target.value })} />
                  {touched.name && shippingErrors.name && <span className="field-error"><AlertCircle size={12} />{shippingErrors.name}</span>}
                </div>
                <div className={`field ${touched.phone && shippingErrors.phone ? "invalid" : ""}`}>
                  <label>Telefone</label>
                  <input value={shipping.phone} onBlur={() => mark("phone")}
                    onChange={(e) => setShipping({ ...shipping, phone: e.target.value })} placeholder="+244 9xx xxx xxx" />
                  {touched.phone && shippingErrors.phone && <span className="field-error"><AlertCircle size={12} />{shippingErrors.phone}</span>}
                </div>
                <div className={`field ${touched.address && shippingErrors.address ? "invalid" : ""}`} style={{ gridColumn: "1 / -1" }}>
                  <label>Endereço</label>
                  <input value={shipping.address} onBlur={() => mark("address")}
                    onChange={(e) => setShipping({ ...shipping, address: e.target.value })} placeholder="Rua, número, bairro" />
                  {touched.address && shippingErrors.address && <span className="field-error"><AlertCircle size={12} />{shippingErrors.address}</span>}
                </div>
                <div className="field">
                  <label>Cidade</label>
                  <input value={shipping.city} onChange={(e) => setShipping({ ...shipping, city: e.target.value })} />
                </div>
              </div>
            </div>

            <div className="checkout-section">
              <h3><CreditCard size={17} color="var(--gold)" /> Método de pagamento</h3>
              <div className="pay-methods">
                <button type="button" className={`pay-method ${method === "card" ? "active" : ""}`} onClick={() => setMethod("card")}>
                  <CreditCard size={18} /> Cartão de crédito/débito
                </button>
                <button type="button" className={`pay-method ${method === "mcx" ? "active" : ""}`} onClick={() => setMethod("mcx")}>
                  <Smartphone size={18} /> Multicaixa Express
                </button>
              </div>

              {method === "card" ? (
                <div className="form-grid">
                  <div className={`field ${touched.holder && cardErrors.holder ? "invalid" : ""}`} style={{ gridColumn: "1 / -1" }}>
                    <label>Nome no cartão</label>
                    <input value={card.holder} onBlur={() => mark("holder")}
                      onChange={(e) => setCard({ ...card, holder: e.target.value })} placeholder="Como está impresso no cartão" />
                    {touched.holder && cardErrors.holder && <span className="field-error"><AlertCircle size={12} />{cardErrors.holder}</span>}
                  </div>
                  <div className={`field ${touched.number && cardErrors.number ? "invalid" : ""}`} style={{ gridColumn: "1 / -1" }}>
                    <label>Número do cartão</label>
                    <input value={card.number} onBlur={() => mark("number")}
                      onChange={(e) => setCard({ ...card, number: formatCardNumber(e.target.value) })}
                      placeholder="0000 0000 0000 0000" inputMode="numeric" />
                    {touched.number && cardErrors.number && <span className="field-error"><AlertCircle size={12} />{cardErrors.number}</span>}
                    {touched.number && !cardErrors.number && <span className="field-ok"><Check size={12} />Número válido</span>}
                  </div>
                  <div className={`field ${touched.expiry && cardErrors.expiry ? "invalid" : ""}`}>
                    <label>Validade (MM/AA)</label>
                    <input value={card.expiry} onBlur={() => mark("expiry")}
                      onChange={(e) => setCard({ ...card, expiry: formatExpiry(e.target.value) })}
                      placeholder="MM/AA" inputMode="numeric" />
                    {touched.expiry && cardErrors.expiry && <span className="field-error"><AlertCircle size={12} />{cardErrors.expiry}</span>}
                  </div>
                  <div className={`field ${touched.cvv && cardErrors.cvv ? "invalid" : ""}`}>
                    <label>CVV</label>
                    <input value={card.cvv} onBlur={() => mark("cvv")}
                      onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                      placeholder="123" inputMode="numeric" />
                    {touched.cvv && cardErrors.cvv && <span className="field-error"><AlertCircle size={12} />{cardErrors.cvv}</span>}
                  </div>
                </div>
              ) : (
                <div className="mcx-box">
                  <span className="eyebrow">Pagamento por Multicaixa Express</span>
                  <div className="ref">Entidade 00512 · Ref. {String(Math.floor(100000000 + Math.random() * 89999999))}</div>
                  <p style={{ color: "var(--muted)", fontSize: 13 }}>
                    Confirme o pagamento na aplicação Multicaixa Express até 30 minutos após finalizar o pedido.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="order-summary-mini">
            <h3 className="display" style={{ fontSize: 20, marginBottom: 16 }}>O seu pedido</h3>
            {cart.map((i) => (
              <div className="mini-row" key={i.id}>
                <img src={imgUrl(i.seed)} alt={i.name} />
                <div className="mn">
                  <div className="t display">{i.name}</div>
                  <div className="q">Qtd: {i.qty}</div>
                </div>
                <div>{formatKz(i.qty * i.price)}</div>
              </div>
            ))}
            <div className="summary-line"><span>Subtotal</span><span>{formatKz(subtotal)}</span></div>
            <div className="summary-line"><span>IVA (14%)</span><span>{formatKz(Math.round(tax))}</span></div>
            <div className="summary-line total"><span>Total</span><span>{formatKz(Math.round(total))}</span></div>
            <button className="btn btn-cta btn-full" style={{ marginTop: 20 }} disabled={processing} onClick={handleConfirm}>
              {processing ? "A processar…" : `Pagar ${formatKz(Math.round(total))}`}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
