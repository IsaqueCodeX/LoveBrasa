import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import tomahawkImg from "@/assets/tomahawk-seasoning.jpg";
import embersImg from "@/assets/charcoal-embers.jpg";

const ConceptSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="ritual" ref={ref} className="relative py-24 md:py-40 px-6 md:px-12 overflow-hidden bg-noise">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Text Content - overlaps images on desktop */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative z-10"
          >
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-[0.9] mb-8">
              Domamos
              <br />
              <span className="text-primary">o Fogo.</span>
            </h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed max-w-md">
              Aqui, a técnica ancestral encontra o ingrediente perfeito. Sem
              frescura, sem gourmetização excessiva. Apenas o melhor Angus, sal
              grosso e o calor intenso do carvão vegetal.
            </p>
          </motion.div>

          {/* Images - Broken Grid */}
          <div className="lg:col-span-7 relative h-[500px] md:h-[600px]">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute top-0 right-0 w-[80%] md:w-[70%] h-[75%] overflow-hidden"
            >
              <img
                src={tomahawkImg}
                alt="Mão temperando Tomahawk com sal grosso"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-background/40" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute bottom-0 left-0 w-[45%] md:w-[40%] h-[45%] overflow-hidden border-4 border-background"
            >
              <img
                src={embersImg}
                alt="Carvão incandescente"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConceptSection;
