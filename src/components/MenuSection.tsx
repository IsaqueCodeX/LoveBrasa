import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Flame } from "lucide-react";

// Entradas
import bruschettaImg from "@/assets/menu/bruschetta.jpg";
import bolinhoImg from "@/assets/menu/bolinho-costela.jpg";
import nachosImg from "@/assets/menu/nachos.jpg";
import provoloneImg from "@/assets/menu/provolone.jpg";
// Cortes
import anchoImg from "@/assets/ancho-steak.jpg";
import tomahawkImg from "@/assets/tomahawk-seasoning.jpg";
import picanhaImg from "@/assets/menu/picanha.jpg";
import denverImg from "@/assets/menu/denver.jpg";
import costelaImg from "@/assets/smoked-ribs.jpg";
// Burgers
import brasaBurgerImg from "@/assets/brasa-burger.jpg";
import smashImg from "@/assets/menu/smash-burger.jpg";
import angusBbqImg from "@/assets/menu/angus-bbq.jpg";
import veggieImg from "@/assets/menu/veggie.jpg";
// Drinks
import oldFashionedImg from "@/assets/menu/old-fashioned.jpg";
import negroniImg from "@/assets/menu/negroni.jpg";
import caipirinhaImg from "@/assets/menu/caipirinha.jpg";
import choppImg from "@/assets/menu/chopp.jpg";
import limonadaImg from "@/assets/menu/limonada.jpg";

const categories = [
  {
    name: "Entradas",
    items: [
      { name: "Bruschetta de Brisket Defumado", desc: "Pão rústico, brisket desfiado, cebola caramelizada e chimichurri", price: "R$ 38", image: bruschettaImg },
      { name: "Bolinho de Costela", desc: "Costela desfiada com queijo coalho, molho BBQ da casa", price: "R$ 32", image: bolinhoImg },
      { name: "Nachos Love Brasa", desc: "Tortilhas crocantes, cheddar, jalapeño, guacamole e sour cream", price: "R$ 42", image: nachosImg },
      { name: "Provolone na Brasa", desc: "Fatia grossa de provolone grelhado com orégano e tomate seco", price: "R$ 36", image: provoloneImg },
    ],
  },
  {
    name: "Cortes",
    items: [
      { name: "Ancho Parrillero 450g", desc: "Marmoreio intenso, finalizado na parrilla com flor de sal", price: "R$ 98", image: anchoImg },
      { name: "Tomahawk 800g", desc: "O corte mais imponente. Osso longo, crosta perfeita, centro rosa", price: "R$ 189", image: tomahawkImg },
      { name: "Picanha Prime 350g", desc: "Angus selecionado, ponto perfeito na brasa com sal grosso", price: "R$ 79", image: picanhaImg },
      { name: "Denver Steak 300g", desc: "Corte macio da paleta com marmoreio surpreendente", price: "R$ 72", image: denverImg },
      { name: "Costela Defumada 12h", desc: "Desmanchando do osso. Defumação lenta em lenha frutífera", price: "R$ 85", image: costelaImg },
    ],
  },
  {
    name: "Burgers",
    items: [
      { name: "O Brasa Burger", desc: "Blend 200g, cheddar inglês, bacon artesanal, maionese defumada", price: "R$ 48", image: brasaBurgerImg },
      { name: "Smash Duplo", desc: "Dois smash patties 100g, queijo americano, pickles, molho especial", price: "R$ 44", image: smashImg },
      { name: "Burger Angus BBQ", desc: "Blend Angus 200g, onion rings, bacon, molho BBQ bourbon", price: "R$ 52", image: angusBbqImg },
      { name: "Veggie Grill", desc: "Hambúrguer de grão-de-bico grelhado, queijo brie, rúcula e aioli", price: "R$ 42", image: veggieImg },
    ],
  },
  {
    name: "Drinks",
    items: [
      { name: "Old Fashioned Defumado", desc: "Bourbon, bitters, xarope de açúcar demerara, defumação na hora", price: "R$ 38", image: oldFashionedImg },
      { name: "Negroni da Casa", desc: "Gin, Campari, vermute rosso artesanal com casca de laranja", price: "R$ 34", image: negroniImg },
      { name: "Caipirinha de Carvão", desc: "Cachaça premium, limão, açúcar mascavo e carvão ativado", price: "R$ 28", image: caipirinhaImg },
      { name: "Chopp Artesanal IPA", desc: "Produção local, notas cítricas e amargor equilibrado", price: "R$ 22", image: choppImg },
      { name: "Limonada com Alecrim", desc: "Limão siciliano, alecrim fresco e água com gás", price: "R$ 18", image: limonadaImg },
    ],
  },
];

const MenuSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState("Cortes");

  return (
    <section id="cardapio-completo" ref={ref} className="py-24 md:py-32 px-6 md:px-12 bg-gradient-charcoal bg-noise">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        <h2 className="font-display text-5xl md:text-7xl font-bold text-foreground mb-4">
          O <span className="text-primary">Cardápio</span>
        </h2>
        <p className="font-body text-muted-foreground text-lg mb-12 max-w-xl">
          Cada prato é uma celebração do fogo. Escolha sua categoria e descubra.
        </p>

        {/* Category Tabs */}
        <div className="flex gap-2 md:gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActive(cat.name)}
              className={`font-display text-sm md:text-base tracking-widest px-5 py-2.5 transition-all duration-300 border ${
                active === cat.name
                  ? "bg-primary text-primary-foreground border-primary border-ember-glow"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Items with Images */}
        <div className="space-y-3">
          {categories
            .find((c) => c.name === active)
            ?.items.map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative flex items-center gap-5 md:gap-8 py-4 md:py-5 border-b border-border/30 hover:border-primary/40 transition-all duration-500"
              >
                {/* Image with cinematic hover */}
                <div className="relative w-20 h-20 md:w-24 md:h-24 flex-shrink-0 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-125"
                  />
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-all duration-500" />
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shadow-[inset_0_0_20px_rgba(255,69,0,0.3)]" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Flame className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <h3 className="font-display text-lg md:text-2xl text-foreground group-hover:text-primary transition-colors duration-300 truncate">
                      {item.name}
                    </h3>
                  </div>
                  <p className="font-body text-sm text-muted-foreground pl-6 line-clamp-2">
                    {item.desc}
                  </p>
                </div>

                {/* Price */}
                <span className="font-display text-xl md:text-2xl text-primary whitespace-nowrap">
                  {item.price}
                </span>
              </motion.div>
            ))}
        </div>
      </motion.div>
    </section>
  );
};

export default MenuSection;
