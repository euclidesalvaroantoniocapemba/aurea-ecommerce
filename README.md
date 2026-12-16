# ÁUREA — E-commerce Premium
Loja online premium, em preto e dourado, construída como uma **Single Page Application (SPA)** com **React**. Inclui navegação por 4 secções, carrinho com estado global, checkout com validação em tempo real (cartão ou Multicaixa Express) e uma área de conta com histórico de encomendas.
---

## Estrutura do projeto
```
aurea-ecommerce/
├── index.html           # Ponto de entrada HTML
├── package.json         # Dependências e scripts
├── vite.config.js       # Configuração do bundler (Vite)
├── README.md
└── src/
    ├── main.jsx         # Monta o React na DOM
    ├── App.jsx          # Routing da SPA (Início/Loja/Carrinho/Conta/Checkout)
    ├── index.css        # CSS puro — design tokens e todos os estilos
    │
    ├── context/
    │   └── CartContext.jsx      # Estado global do carrinho (Context API + useReducer)
    │
    ├── data/
    │   └── products.js          # Catálogo de produtos e categorias (mock)
    │
    ├── utils/
    │   └── format.js            # Formatação de preços (Kz), imagens, taxa de IVA
    │
    ├── components/               # Componentes reutilizáveis
    │   ├── Header.jsx            # Navegação fixa + contador do carrinho
    │   ├── ProductCard.jsx       # Cartão de produto (imagem, nome, preço, CTA)
    │   ├── CartItemRow.jsx       # Linha de item do carrinho (qtd. editável)
    │   └── Shared.jsx            # FacetDivider, Toast, Stars
    │
    └── pages/                    # Uma página por secção da aplicação
        ├── HomePage.jsx          # Início: hero, categorias, CTA
        ├── ShopPage.jsx          # Loja: pesquisa, filtros, ordenação, grid
        ├── CartPage.jsx          # Carrinho: subtotal, IVA, total
        ├── AccountPage.jsx       # Conta: login/registo, perfil, histórico
        ├── CheckoutPage.jsx      # Checkout: envio + pagamento (cartão/MCX)
        └── ConfirmationPage.jsx  # Confirmação do pedido
```

**HTML** (`index.html`), **CSS** (`src/index.css`) e **React** (`src/**/*.jsx`) estão completamente separados, com cada componente e página no seu próprio ficheiro.
---

## Como executar
Este projeto usa [Vite](https://vitejs.dev) para compilar o JSX — é
necessário porque os browsers não interpretam JSX nativamente.

```bash
# 1. Instalar as dependências
npm install
# 2. Iniciar o servidor de desenvolvimento
npm run dev
abre em http://localhost:5173
# 3. Criar a versão de produção
npm run build
# 4. Pré-visualizar a versão de produção
npm run preview
```
### Requisitos
- Node.js 18+
- npm (ou yarn/pnpm)
---

### Navegação
- Header fixo com **Início | Loja | Carrinho | Conta**
- Contador de itens no ícone do carrinho, atualizado em tempo real
- Navegação sem recarregar a página (routing por estado em `App.jsx`)

### Início
- Hero com produto em destaque/promoção
- Grelha de categorias (Relógios, Joias, Bolsas, Perfumes, Acessórios)
- Banner de chamada visual para a loja

### Loja
- Grid de produtos com imagem, nome, preço e botão "Adicionar ao carrinho"
- Pesquisa por nome em tempo real
- Filtro por categoria e ordenação por preço (crescente/decrescente)

### Carrinho
- Quantidade editável por item (botões +/− ou campo numérico)
- Cálculo automático de **subtotal**, **IVA (14%)** e **total**
- Botão "Finalizar compra" avança para o checkout

### Conta
- Formulário de login/registo com validação
- Perfil com dados de envio guardados
- Histórico de encomendas (populado após cada compra concluída)

### Checkout / Pagamento
- Formulário de dados de envio
- Pagamento por **cartão** (número, validade, CVV) com validação em tempo real, ou **Multicaixa Express** (referência de pagamento gerada)
- Ecrã de confirmação com número da encomenda após o pagamento simulado
------------------------------

## Notas
- O catálogo de produtos e os dados de conta são **mock** — não há backend nem persistência real; tudo vive em estado do React durante a sessão.
- O pagamento é **simulado** (não há integração real com processadores de pagamento ou com o Multicaixa Express).
- As imagens dos produtos são geradas via [picsum.photos](https://picsum.photos) a partir de uma seed — substitua por imagens reais dos produtos em produção.