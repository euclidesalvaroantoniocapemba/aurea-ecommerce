import { Watch, Gem, ShoppingBag, Droplet, Sparkles } from "lucide-react";

export const CATEGORIES = [
  { id: "relogios", name: "Relógios", icon: Watch },
  { id: "joias", name: "Joias", icon: Gem },
  { id: "bolsas", name: "Bolsas", icon: ShoppingBag },
  { id: "perfumes", name: "Perfumes", icon: Droplet },
  { id: "acessorios", name: "Acessórios", icon: Sparkles },
];

// Catálogo mock (linha premium: relógios, joias, bolsas, perfumes, acessórios)
export const PRODUCTS = [
  { id: 1, name: "Relógio Meridian Automático", category: "relogios", price: 285000, oldPrice: 340000, promo: true, rating: 4.9, stock: 6, seed: "meridian1" },
  { id: 2, name: "Relógio Solstice Couro", category: "relogios", price: 198000, rating: 4.7, stock: 12, seed: "solstice2" },
  { id: 3, name: "Relógio Obsidian Aço", category: "relogios", price: 312000, rating: 4.8, stock: 0, seed: "obsidian3" },
  { id: 4, name: "Colar Filamento de Ouro", category: "joias", price: 96000, rating: 4.9, stock: 14, seed: "colar4" },
  { id: 5, name: "Anel Solitário Âmbar", category: "joias", price: 154000, oldPrice: 179000, promo: true, rating: 5.0, stock: 4, seed: "anel5" },
  { id: 6, name: "Brincos Linha Fina", category: "joias", price: 68000, rating: 4.6, stock: 20, seed: "brincos6" },
  { id: 7, name: "Bolsa Atelier Couro Preto", category: "bolsas", price: 176000, rating: 4.8, stock: 8, seed: "bolsa7" },
  { id: 8, name: "Bolsa Tote Minimal", category: "bolsas", price: 132000, oldPrice: 155000, promo: true, rating: 4.7, stock: 10, seed: "bolsa8" },
  { id: 9, name: "Clutch Noite Dourada", category: "bolsas", price: 89000, rating: 4.5, stock: 15, seed: "clutch9" },
  { id: 10, name: "Perfume Noir Absolu 100ml", category: "perfumes", price: 74000, rating: 4.9, stock: 22, seed: "perfume10" },
  { id: 11, name: "Perfume Ambre Doré 50ml", category: "perfumes", price: 52000, rating: 4.6, stock: 18, seed: "perfume11" },
  { id: 12, name: "Cinto Reversível Couro", category: "acessorios", price: 47000, rating: 4.4, stock: 25, seed: "cinto12" },
  { id: 13, name: "Óculos de Sol Édition", category: "acessorios", price: 61000, oldPrice: 72000, promo: true, rating: 4.8, stock: 9, seed: "oculos13" },
  { id: 14, name: "Lenço de Seda Assinatura", category: "acessorios", price: 39000, rating: 4.5, stock: 30, seed: "lenco14" },
];
