import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import vibeImg from "@/assets/restaurant-vibe.jpg";

const VibeSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="espaco" ref={ref} className="relative h-[80vh] md:h-screen overflow-hidden">
      {/* Full-width Image */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img
          src={vibeImg}
          alt="Interior do restaurante com neon Love Brasa e pessoas brindando"
          className="w-full h-full object-cover"
          style={{ objectPosition: "center 30%" }}
        />
        <div className="absolute inset-0 bg-background/50" />
      </motion.div>

      {/* Overlay Text */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6"
        >
          Seu Novo <span className="text-primary text-ember-glow">Refúgio</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-body text-xl md:text-2xl text-foreground/80 max-w-xl"
        >
          Música boa, drinks autorais e a melhor vibe da cidade.
        </motion.p>
      </div>
    </section>
  );
};

export default VibeSection;
