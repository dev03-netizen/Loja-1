/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  ShoppingBag, 
  ShieldCheck, 
  Truck, 
  Star, 
  CreditCard, 
  ArrowRight,
  ExternalLink,
  Zap,
  Menu,
  X,
  Instagram,
  Facebook,
  MessageCircle
} from 'lucide-react';
import { useState } from 'react';

// Configuração da Loja - ALTERE O LINK ABAIXO PARA O DA SUA LOJA
const SHOPEE_STORE_URL = "https://www.youtube.com/"; // Ex: https://shopee.com.br/sua-loja-aqui

// Product Data
const PRODUCTS = [
  {
    id: 1,
    name: "Booster Pack - Scarlet & Violet",
    category: "Decks & Boosters",
    price: "29,90",
    image: "https://images.unsplash.com/photo-1613771418174-b3d97a8863b9?q=80&w=600&auto=format&fit=crop",
    shopeeLink: SHOPEE_STORE_URL,
    featured: true
  },
  {
    id: 2,
    name: "Elite Trainer Box - 151 Collector",
    category: "Sets Especiais",
    price: "450,00",
    image: "https://images.unsplash.com/photo-1544427920-c49ccfb85579?q=80&w=600&auto=format&fit=crop",
    shopeeLink: SHOPEE_STORE_URL,
    featured: true
  },
  {
    id: 3,
    name: "Charizard ex - Ultra Rara",
    category: "Single Cards",
    price: "180,00",
    image: "https://images.unsplash.com/photo-1627315682802-0ca0bb7f9780?q=80&w=600&auto=format&fit=crop",
    shopeeLink: SHOPEE_STORE_URL,
    featured: false
  },
  {
    id: 4,
    name: "Deck de Batalha - Rayquaza ex",
    category: "Decks Prontos",
    price: "120,00",
    image: "https://images.unsplash.com/photo-1541560052-77ec1bbc09f7?q=80&w=600&auto=format&fit=crop",
    shopeeLink: SHOPEE_STORE_URL,
    featured: false
  }
];

const FEATURES = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
    title: "100% Original",
    desc: "Garantia total de autenticidade em todas as cartas e selados."
  },
  {
    icon: <Truck className="w-6 h-6 text-blue-500" />,
    title: "Envio Rápido",
    desc: "Postagem em até 24h úteis após a confirmação do pagamento."
  },
  {
    icon: <CreditCard className="w-6 h-6 text-amber-500" />,
    title: "Compra Segura",
    desc: "Toda a segurança e facilidade de pagamento da Shopee."
  }
];

const TESTIMONIALS = [
  {
    name: "Lucas Silva",
    text: "Chegou super rápido e muito bem embalado! Recomendo dms.",
    stars: 5
  },
  {
    name: "Mariana Costa",
    text: "Puxei um Charizard raro no booster que comprei aqui! Sorte total.",
    stars: 5
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-bg text-gray-100 selection:bg-pokemon-yellow selection:text-black font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-section/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="relative w-8 h-8 bg-gradient-to-tr from-pokemon-yellow to-orange-500 rounded-full flex items-center justify-center overflow-hidden">
              <div className="w-full h-[2px] bg-white absolute rotate-[-45deg]"></div>
              <div className="w-2 h-2 bg-white rounded-full border border-black z-10"></div>
            </div>
            <span className="font-bold text-xl tracking-tight uppercase">PokeStore<span className="text-pokemon-yellow">.</span></span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            <div className="flex gap-8 text-xs font-bold text-gray-400 uppercase tracking-[0.2em]">
              <a href="#produtos" className="hover:text-white transition-colors">Produtos</a>
              <a href="#ofertas" className="hover:text-white transition-colors">Ofertas</a>
              <a href="#contato" className="hover:text-white transition-colors">Contato</a>
            </div>
            <a 
              href={SHOPEE_STORE_URL} 
              className="px-5 py-2 border border-white/20 rounded-md text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
            >
              Comprar na Shopee
            </a>
          </div>

          <button className="md:hidden text-gray-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-dark-section border-b border-white/10 p-6 absolute w-full left-0 z-40"
          >
            <div className="flex flex-col gap-6 text-center">
              <a href="#produtos" onClick={() => setIsMenuOpen(false)} className="text-xs font-bold uppercase tracking-widest text-gray-400">Produtos</a>
              <a href="#ofertas" onClick={() => setIsMenuOpen(false)} className="text-xs font-bold uppercase tracking-widest text-gray-400">Ofertas</a>
              <a href={SHOPEE_STORE_URL} className="bg-shopee text-white py-4 rounded-xl font-bold uppercase tracking-widest text-sm">Shopee</a>
            </div>
          </motion.div>
        )}
      </nav>

      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative min-h-[85vh] flex items-center px-6 lg:px-12 py-20 overflow-hidden">
          {/* Background Decorative Blurs */}
          <div className="absolute top-1/4 right-0 w-[40vw] h-[40vw] bg-pokemon-yellow/5 blur-[120px] rounded-full -z-10"></div>
          <div className="absolute bottom-0 left-1/4 w-[30vw] h-[30vw] bg-orange-500/5 blur-[120px] rounded-full -z-10"></div>
          
          <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-10 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 bg-pokemon-yellow/5 border border-pokemon-yellow/20 px-3 py-1 rounded-full text-[10px] font-bold text-pokemon-yellow uppercase tracking-[0.2em]"
              >
                <span className="w-1.5 h-1.5 bg-pokemon-yellow rounded-full animate-pulse" /> Estoque Renovado
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-6xl lg:text-[7.5rem] font-light leading-[0.9] tracking-tighter"
              >
                Cartas <span className="font-black italic gradient-text">Originais</span><br/>Selecionadas.
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-xl text-gray-400 max-w-lg mx-auto md:mx-0 leading-relaxed font-light"
              >
                Eleve o nível do seu deck com cartas seladas e avulsas em estado Mint. 
                O melhor da TCG com toda a segurança da <span className="text-shopee font-bold">Shopee</span>.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-5 justify-center md:justify-start"
              >
                <a 
                  href={SHOPEE_STORE_URL} 
                  className="bg-shopee text-white px-10 py-5 rounded-xl font-bold hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-shopee/20 text-lg tracking-tight"
                >
                  COMPRAR NA SHOPEE <ShoppingBag className="w-5 h-5" />
                </a>
                <a 
                  href="#produtos" 
                  className="px-10 py-5 rounded-xl font-bold border border-white/10 hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3 text-lg"
                >
                  Ver Coleção
                </a>
              </motion.div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="flex-1 w-full max-w-md aspect-[3/4] relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-[40px] border border-white/10 p-8 flex flex-col justify-between shadow-2xl overflow-hidden">
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-pokemon-yellow/10 blur-[80px] rounded-full"></div>
                
                <div className="flex justify-between items-start z-10">
                  <span className="text-[10px] font-mono text-pokemon-yellow/60 tracking-widest">#S&V-151-MKT</span>
                  <span className="bg-black/40 border border-white/10 px-3 py-1 rounded text-[10px] uppercase font-bold tracking-widest">Edição Especial</span>
                </div>
                
                <div className="flex-1 flex items-center justify-center">
                  <motion.div 
                    whileHover={{ rotateY: 15, rotateX: -5 }}
                    className="w-64 aspect-[5/7] bg-gradient-to-tr from-gray-700 via-gray-800 to-gray-700 rounded-2xl border-[6px] border-pokemon-yellow/30 shadow-inner flex flex-col p-3 gap-3 relative overflow-hidden"
                  >
                    <div className="h-3 bg-pokemon-yellow/20 rounded w-1/2"></div>
                    <div className="flex-1 bg-black/30 rounded-lg flex items-center justify-center">
                       <Zap className="w-12 h-12 text-pokemon-yellow/20" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-5 bg-gray-600/20 rounded"></div>
                      <div className="h-10 bg-gray-600/10 rounded"></div>
                    </div>
                    {/* Holo Overlay effect */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none"></div>
                  </motion.div>
                </div>

                <div className="pt-6 border-t border-white/10 flex flex-col gap-1 z-10">
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-[0.2em]">Destaque da Loja</span>
                  <div className="flex justify-between items-end">
                    <h3 className="text-2xl font-bold tracking-tighter">Charizard Collector</h3>
                    <div className="flex flex-col items-end">
                      <span className="text-3xl font-black text-pokemon-yellow">R$ 299,90</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Row */}
        <section className="bg-dark-section border-y border-white/5 py-16 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-24">
             <div className="text-gray-500 uppercase tracking-[0.4em] text-[10px] font-bold md:w-32 md:border-r border-white/10 md:py-4 leading-loose">
               Nossa<br />Garantia
             </div>
             <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
               {FEATURES.map((feature, idx) => (
                 <div key={idx} className="flex gap-5 items-start">
                   <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-pokemon-yellow">
                     {feature.icon}
                   </div>
                   <div>
                     <h4 className="text-sm font-bold uppercase tracking-widest mb-1">{feature.title}</h4>
                     <p className="text-xs text-gray-500 leading-relaxed max-w-[200px]">{feature.desc}</p>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        </section>

        {/* Catalog Section */}
        <section id="produtos" className="py-32 px-6 lg:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
              <div className="space-y-4">
                <h2 className="text-5xl lg:text-7xl font-light tracking-tighter">Lançamentos <span className="font-bold gradient-text">Premium</span></h2>
                <p className="text-gray-400 font-light text-lg">Curadoria exclusiva das cartas mais desejadas do cenário competitivo.</p>
              </div>
              <a href={SHOPEE_STORE_URL} className="px-6 py-3 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest hover:border-white/40 transition-all flex items-center gap-3">
                Ver Loja Completa <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PRODUCTS.map((prod, idx) => (
                <motion.div 
                  key={prod.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-dark-section rounded-3xl border border-white/5 overflow-hidden flex flex-col group hover:border-white/20 transition-all"
                >
                  <div className="aspect-[4/5] overflow-hidden relative">
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
                      className="w-full h-full object-cover grayscale-[0.3] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                    {prod.featured && (
                      <div className="absolute top-4 right-4 bg-pokemon-yellow text-black text-[9px] font-black px-3 py-1 rounded tracking-tighter uppercase">
                        Trend
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1 space-y-4">
                    <div>
                      <span className="text-[10px] font-bold text-pokemon-yellow/60 uppercase tracking-widest">{prod.category}</span>
                      <h3 className="text-base font-bold text-gray-200 mt-1 line-clamp-1 group-hover:text-white transition-colors">{prod.name}</h3>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-gray-500 uppercase font-black">Preço</span>
                        <span className="text-xl font-bold text-gray-100 italic">R$ {prod.price}</span>
                      </div>
                      <a 
                        href={prod.shopeeLink}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-shopee/10 hover:bg-shopee text-shopee hover:text-white p-3 rounded-xl transition-all"
                      >
                        <ShoppingBag className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-32 px-6 lg:px-12 bg-dark-section/50">
          <div className="max-w-7xl mx-auto">
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
                <div className="space-y-6">
                   <h2 className="text-5xl font-light tracking-tighter">Comunidade <span className="font-bold block">Confiável.</span></h2>
                   <p className="text-gray-400 font-light leading-relaxed">
                     Mais de 10.000 treinadores já elevaram seu deck com nosso catálogo exclusivo.
                   </p>
                   <div className="flex gap-2">
                     <Star className="w-5 h-5 text-pokemon-yellow fill-pokemon-yellow" />
                     <Star className="w-5 h-5 text-pokemon-yellow fill-pokemon-yellow" />
                     <Star className="w-5 h-5 text-pokemon-yellow fill-pokemon-yellow" />
                     <Star className="w-5 h-5 text-pokemon-yellow fill-pokemon-yellow" />
                     <Star className="w-5 h-5 text-pokemon-yellow fill-pokemon-yellow" />
                   </div>
                </div>
                
                <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                  {TESTIMONIALS.map((t, idx) => (
                    <div key={idx} className="bg-white/5 p-8 rounded-3xl border border-white/5 space-y-4">
                      <p className="text-gray-300 font-light italic leading-relaxed">"{t.text}"</p>
                      <div className="text-xs font-bold uppercase tracking-widest text-pokemon-yellow">— {t.name}</div>
                    </div>
                  ))}
                </div>
             </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contato" className="bg-black border-t border-white/5 pt-24 pb-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16 mb-24">
          <div className="max-w-xs space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-tr from-pokemon-yellow to-orange-500 rounded-full" />
              <span className="font-bold text-lg tracking-tight uppercase">PokeStore<span className="text-pokemon-yellow">.</span></span>
            </div>
            <p className="text-gray-500 text-sm font-light leading-relaxed">
              Curadoria especializada em coleções e cartas competitivas Pokémon TCG Original.
            </p>
            <div className="flex gap-4">
               <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-white/10 transition-all border border-white/5 text-gray-400 hover:text-white"><Instagram size={18}/></a>
               <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-white/10 transition-all border border-white/5 text-gray-400 hover:text-white"><Facebook size={18}/></a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-16">
            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Navegação</h4>
              <ul className="space-y-4 text-xs font-bold text-gray-500 uppercase tracking-widest">
                <li><a href="#" className="hover:text-white transition-colors">Produtos</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Ofertas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shopee</a></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Suporte</h4>
              <ul className="space-y-4 text-xs font-bold text-gray-500 uppercase tracking-widest">
                <li><a href="#" className="hover:text-white transition-colors">Envios</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Trocas</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5 text-[10px] font-bold text-gray-600 uppercase tracking-[0.3em]">
           <div>© 2026 POKESTORE BRASIL</div>
           <div className="flex gap-10">
              <a href="#" className="hover:text-gray-300 transition-colors">Privacidade</a>
              <a href="#" className="hover:text-gray-300 transition-colors">Termos</a>
           </div>
        </div>
      </footer>
    </div>
  );
}
