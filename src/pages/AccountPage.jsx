import React, { useState } from "react";
import { User, LogIn, UserPlus, MapPin, Phone, Mail, Package, AlertCircle } from "lucide-react";
import { formatKz } from "../utils/format.js";

// Página "Conta": login/registo (não autenticado) ou perfil + histórico (autenticado)
export default function AccountPage({ auth, setAuth, orders, setPage }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (tab === "register" && form.name.trim().length < 2) e.name = "Indique o seu nome completo.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Introduza um email válido.";
    if (form.password.length < 6) e.password = "A palavra-passe deve ter pelo menos 6 caracteres.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setAuth({
      isLoggedIn: true,
      user: {
        name: form.name || form.email.split("@")[0],
        email: form.email,
        address: "Rua das Acácias, 42, Luanda",
        phone: "+244 923 000 000",
      },
    });
  };

  if (auth.isLoggedIn) {
    const user = auth.user;
    return (
      <section className="section" style={{ paddingTop: 140 }}>
        <div className="container">
          <div className="profile-header">
            <div className="profile-avatar"><User size={28} color="var(--gold)" /></div>
            <div>
              <div className="profile-name display">{user.name}</div>
              <div style={{ color: "var(--muted)", fontSize: 13 }}>{user.email}</div>
            </div>
            <button className="btn btn-ghost" style={{ marginLeft: "auto" }} onClick={() => setAuth({ isLoggedIn: false, user: null })}>
              Terminar sessão
            </button>
          </div>

          <div className="info-grid">
            <div className="info-box">
              <span className="eyebrow">Dados de envio guardados</span>
              <p><MapPin size={13} style={{ marginRight: 6, verticalAlign: "-2px" }} />{user.address}</p>
              <p><Phone size={13} style={{ marginRight: 6, verticalAlign: "-2px" }} />{user.phone}</p>
            </div>
            <div className="info-box">
              <span className="eyebrow">Contacto</span>
              <p><Mail size={13} style={{ marginRight: 6, verticalAlign: "-2px" }} />{user.email}</p>
            </div>
          </div>

          <span className="eyebrow" style={{ display: "block", marginBottom: 16 }}>Histórico de encomendas</span>
          {orders.length === 0 ? (
            <div className="empty-state" style={{ padding: "50px 20px" }}>
              <Package size={34} strokeWidth={1} />
              <p>Ainda não tem encomendas. Explore a loja para começar.</p>
              <button className="btn btn-cta" style={{ marginTop: 16 }} onClick={() => setPage("shop")}>Ir para a loja</button>
            </div>
          ) : (
            orders.map((o) => (
              <div className="order-row" key={o.id}>
                <div>
                  <div className="oid display">Encomenda #{o.id}</div>
                  <div className="odate">{o.date} · {o.items} artigo(s) · {formatKz(o.total)}</div>
                </div>
                <span className="order-status">Confirmada</span>
              </div>
            ))
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="section" style={{ paddingTop: 140 }}>
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Área reservada</span>
            <h2 className="display">A minha conta</h2>
          </div>
        </div>

        <div className="account-tabs">
          <button className={`account-tab ${tab === "login" ? "active" : ""}`} onClick={() => setTab("login")}>
            <LogIn size={13} style={{ marginRight: 6, verticalAlign: "-2px" }} />Entrar
          </button>
          <button className={`account-tab ${tab === "register" ? "active" : ""}`} onClick={() => setTab("register")}>
            <UserPlus size={13} style={{ marginRight: 6, verticalAlign: "-2px" }} />Criar conta
          </button>
        </div>

        <form className="auth-form" onSubmit={submit} noValidate>
          {tab === "register" && (
            <div className={`field ${errors.name ? "invalid" : ""}`}>
              <label>Nome completo</label>
              <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="O seu nome" />
              {errors.name && <span className="field-error"><AlertCircle size={12} />{errors.name}</span>}
            </div>
          )}
          <div className={`field ${errors.email ? "invalid" : ""}`}>
            <label>Email</label>
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="nome@email.com" />
            {errors.email && <span className="field-error"><AlertCircle size={12} />{errors.email}</span>}
          </div>
          <div className={`field ${errors.password ? "invalid" : ""}`}>
            <label>Palavra-passe</label>
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
            {errors.password && <span className="field-error"><AlertCircle size={12} />{errors.password}</span>}
          </div>
          <button className="btn btn-cta btn-full" type="submit">
            {tab === "login" ? "Entrar" : "Criar conta"}
          </button>
          <p style={{ fontSize: 12, color: "var(--muted)", textAlign: "center" }}>
            Esta é uma área de demonstração — nenhum dado é enviado para um servidor.
          </p>
        </form>
      </div>
    </section>
  );
}
