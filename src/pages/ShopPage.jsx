import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/products.js";
import { useCart } from "../context/CartContext.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { Toast } from "../components/Shared.jsx";

// Página "Loja": grid de produtos, pesquisa, filtro por categoria e ordenação
export default function ShopPage({ categoryFilter, setCategoryFilter }) {
  const { dispatch } = useCart();
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("relevancia");
  const [toast, setToast] = useState(false);

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchCat = categoryFilter === "all" || !categoryFilter ? true : p.category === categoryFilter;
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
    if (sort === "menor") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "maior") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [search, sort, categoryFilter]);

  const handleAdd = (product) => {
    dispatch({ type: "ADD", product });
    setToast(true);
    setTimeout(() => setToast(false), 1800);
  };

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Catálogo completo</span>
            <h2 className="display">Loja</h2>
          </div>
        </div>

        <div className="toolbar">
          <div className="search-box">
            <Search size={16} />
            <input
              placeholder="Pesquisar produtos…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Pesquisar produtos"
            />
          </div>
          <select value={categoryFilter || "all"} onChange={(e) => setCategoryFilter(e.target.value)} aria-label="Filtrar por categoria">
            <option value="all">Todas as categorias</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar por preço">
            <option value="relevancia">Relevância</option>
            <option value="menor">Preço: menor para maior</option>
            <option value="maior">Preço: maior para menor</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <Search size={40} strokeWidth={1} />
            <p>Nenhum produto encontrado para esta pesquisa.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={handleAdd} />
            ))}
          </div>
        )}
      </div>
      <Toast message="Produto adicionado ao carrinho" show={toast} />
    </section>
  );
}
