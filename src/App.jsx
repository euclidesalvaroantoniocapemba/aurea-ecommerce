import React, { useEffect, useState } from "react";
import { CartProvider } from "./context/CartContext.jsx";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import ShopPage from "./pages/ShopPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import AccountPage from "./pages/AccountPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import ConfirmationPage from "./pages/ConfirmationPage.jsx";

// Casca da aplicação: guarda a página atual, autenticação e encomendas,
// e decide que página renderizar (SPA — sem recarregar a página)
function AppShell() {
  const [page, setPage] = useState("home");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [auth, setAuth] = useState({ isLoggedIn: false, user: null });
  const [orders, setOrders] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [page]);

  const handleOrderComplete = (order) => {
    setOrders((prev) => [order, ...prev]);
    setLastOrder(order);
  };

  return (
    <div className="aurea-root">
      <Header page={page} setPage={setPage} />

      {page === "home" && <HomePage setPage={setPage} setCategoryFilter={setCategoryFilter} />}
      {page === "shop" && <ShopPage categoryFilter={categoryFilter} setCategoryFilter={setCategoryFilter} />}
      {page === "cart" && <CartPage setPage={setPage} />}
      {page === "account" && <AccountPage auth={auth} setAuth={setAuth} orders={orders} setPage={setPage} />}
      {page === "checkout" && <CheckoutPage setPage={setPage} auth={auth} onOrderComplete={handleOrderComplete} />}
      {page === "confirmation" && <ConfirmationPage order={lastOrder} setPage={setPage} />}

      <footer className="footer">
        <div className="container footer-inner">
          <span className="logo" style={{ fontSize: 18 }}><span className="facet" />ÁUREA</span>
          <p>© 2026 Todos os direitos reservados a AUREA, desenvolvido por EC Solutions.</p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}
