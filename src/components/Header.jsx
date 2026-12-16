import React, { useState } from "react";
import { Home, Store, ShoppingCart, User, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

// Header fixo no topo, com as 4 secções e o contador de itens no carrinho
export default function Header({ page, setPage }) {
  const { count } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { id: "home", label: "Início", icon: Home },
    { id: "shop", label: "Loja", icon: Store },
    { id: "cart", label: "Carrinho", icon: ShoppingCart, badge: count },
    { id: "account", label: "Conta", icon: User },
  ];

  const go = (id) => {
    setPage(id);
    setMobileOpen(false);
  };

  return (
    <header className="aurea-header">
      <div className="container header-inner">
        <button
          className="logo"
          onClick={() => go("home")}
          aria-label="Ir para o início"
          style={{ background: "none", border: "none", cursor: "pointer" }}
        >
          <span className="facet" />
          ÁUREA
        </button>

        <nav className="nav-desktop" aria-label="Navegação principal">
          {links.map((l) => (
            <button
              key={l.id}
              className={`nav-link ${page === l.id ? "active" : ""}`}
              onClick={() => go(l.id)}
              style={{ position: "relative" }}
            >
              <l.icon size={15} />
              {l.label}
              {l.badge > 0 && <span className="cart-badge">{l.badge}</span>}
            </button>
          ))}
        </nav>

        <button className="nav-mobile-toggle" onClick={() => setMobileOpen((v) => !v)} aria-label="Abrir menu">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="nav-mobile-panel">
          {links.map((l) => (
            <button key={l.id} className={`nav-link ${page === l.id ? "active" : ""}`} onClick={() => go(l.id)}>
              <l.icon size={16} />
              {l.label}
              {l.badge > 0 && <span style={{ marginLeft: "auto", color: "var(--gold-bright)" }}>({l.badge})</span>}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
