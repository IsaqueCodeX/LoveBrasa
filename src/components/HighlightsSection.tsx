import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import burgerImg from "@/assets/brasa-burger.jpg";
import anchoImg from "@/assets/ancho-steak.jpg";
import ribsImg from "@/assets/smoked-ribs.jpg";

const highlights = [
  {
    image: burgerImg,
    title: "O Brasa Burger",
    desc: "Blend da casa 200g, queijo cheddar inglês, bacon artesanal e maionese defumada no pão brioche.",
    alt: "Double burger com cheddar derretendo e bacon",
  },
  {
    image: anchoImg,
    title: "Ancho Parrillero",
    desc: "O corte mais suculento. Marmoreio intenso, finalizado na parrilla com flor de sal.",
    alt: "Ancho fatiado mal passado com chimichurri",
  },
  {
    image: ribsImg,
    title: "Costela Defumada 12h",
    desc: "Desmanchando do osso. Processo lento de defumação em lenha frutífera.",
    alt: "Costela suína defumada com molho BBQ na frigideira de ferro",
  },
];

const HighlightsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="cardapio" ref={ref} className="py-24 md:py-32 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="px-6 md:px-12 mb-12"
      >
        <h2 className="font-display text-5xl md:text-7xl font-bold text-foreground">
          Os <span className="text-primary">Protagonistas</span>
        </h2>
      </motion.div>

      {/* Mobile: horizontal scroll | Desktop: grid */}
      <div className="flex gap-6 overflow-x-auto lg:overflow-visible lg:grid lg:grid-cols-3 px-6 md:px-12 pb-8 snap-x snap-mandatory"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {highlights.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: i * 0.2 }}
            className="flex-shrink-0 w-[85vw] md:w-[60vw] lg:w-auto snap-center group"
          >
            <div className="relative overflow-hidden h-[60vh] md:h-[70vh]">
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                <h3 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-muted-foreground text-sm md:text-base max-w-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HighlightsSection;
