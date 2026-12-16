import React from "react";
import { ArrowRight, ChevronRight } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/products.js";
import { imgUrl, formatKz } from "../utils/format.js";
import { FacetDivider } from "../components/Shared.jsx";

// Página "Início": hero de destaque, categorias e chamada visual para a loja
export default function HomePage({ setPage, setCategoryFilter }) {
  const promo = PRODUCTS.find((p) => p.promo) || PRODUCTS[0];

  const openShop = (categoryId) => {
    setCategoryFilter(categoryId || "all");
    setPage("shop");
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">Coleção Atual — Edição Limitada</span>
            <h1 className="display">
              Peças que se guardam, <em>não se substituem.</em>
            </h1>
            <p>
              Uma seleção curada de relógios, joias e acessórios em edição reduzida.
              Materiais nobres, acabamento artesanal e uma identidade que não se confunde
              com nenhuma outra.
            </p>
            <div className="hero-actions">
              <button className="btn btn-cta" onClick={() => openShop("all")}>
                Explorar a loja <ArrowRight size={15} />
              </button>
              <button className="btn" onClick={() => openShop("relogios")}>Ver relógios</button>
            </div>
          </div>
          <div className="hero-visual">
            <img src={imgUrl(promo.seed)} alt={promo.name} />
            <div className="hero-visual-tag">
              <span className="eyebrow">Em destaque</span>
              <div className="price">
                {promo.oldPrice && <span className="old">{formatKz(promo.oldPrice)}</span>}
                {formatKz(promo.price)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container"><FacetDivider /></div>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Navegue por categoria</span>
              <h2 className="display">Categorias em destaque</h2>
            </div>
          </div>
          <div className="cat-grid">
            {CATEGORIES.map((c) => {
              const total = PRODUCTS.filter((p) => p.category === c.id).length;
              return (
                <button key={c.id} className="cat-card" onClick={() => openShop(c.id)}>
                  <c.icon size={26} strokeWidth={1.4} />
                  <div>
                    <div className="name display">{c.name}</div>
                    <div className="count">{total} peças</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-banner">
            <span className="eyebrow">Stock limitado</span>
            <h3 className="display">Cada peça é produzida em pequenas quantidades. Quando esgota, não volta.</h3>
            <button className="btn btn-cta" onClick={() => openShop("all")}>
              Ver toda a coleção <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
