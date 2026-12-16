import React from "react";
import { CheckCircle2 } from "lucide-react";

// Ecrã de confirmação exibido após o pagamento simulado
export default function ConfirmationPage({ order, setPage }) {
  if (!order) {
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="container empty-state">
          <p>Nenhum pedido recente encontrado.</p>
          <button className="btn btn-cta" style={{ marginTop: 16 }} onClick={() => setPage("shop")}>Ir para a loja</button>
        </div>
      </section>
    );
  }
  return (
    <section className="confirm-wrap">
      <div className="confirm-icon"><CheckCircle2 size={36} /></div>
      <h1 className="display">Pagamento aprovado</h1>
      <p>O seu pedido foi confirmado e está a ser preparado. Enviámos os detalhes para o seu email.</p>
      <div className="confirm-order-id">Encomenda #{order.id}</div>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <button className="btn btn-cta" onClick={() => setPage("account")}>Ver histórico</button>
        <button className="btn" onClick={() => setPage("shop")}>Continuar a comprar</button>
      </div>
    </section>
  );
}
