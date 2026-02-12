import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Flame, MapPin, Clock, Phone } from "lucide-react";

const FooterSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({ nome: "", pessoas: "", data: "", hora: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic
  };

  return (
    <footer id="reservas" ref={ref} className="relative py-24 md:py-32 px-6 md:px-12 bg-noise">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <Flame className="w-8 h-8 text-primary" />
              <span className="font-display text-4xl font-bold text-foreground">LOVE BRASA</span>
            </div>
            <p className="font-display text-sm tracking-widest text-primary mb-10">
              FOGO & CARVÃO
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-body text-foreground">Rua das Brasas, 420</p>
                  <p className="font-body text-muted-foreground text-sm">Vila Madalena, São Paulo - SP</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-body text-foreground">Ter–Dom: 18h–00h</p>
                  <p className="font-body text-muted-foreground text-sm">Segunda: Fechado</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <p className="font-body text-foreground">(11) 99999-9999</p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-border">
              <p className="font-body text-sm text-muted-foreground">
                © 2026 Love Brasa Fogo & Carvão. Todos os direitos reservados.
              </p>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-2">
              Garanta seu lugar
            </h3>
            <p className="font-display text-4xl md:text-5xl font-bold text-primary text-ember-glow mb-10">
              no fogo.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="font-display text-sm tracking-widest text-muted-foreground mb-2 block">
                  Nome
                </label>
                <input
                  type="text"
                  value={formData.nome}
                  onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  className="w-full bg-secondary border border-border px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="Seu nome"
                />
              </div>

              <div>
                <label className="font-display text-sm tracking-widest text-muted-foreground mb-2 block">
                  Pessoas
                </label>
                <select
                  value={formData.pessoas}
                  onChange={(e) => setFormData({ ...formData, pessoas: e.target.value })}
                  className="w-full bg-secondary border border-border px-4 py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors appearance-none"
                >
                  <option value="">Quantas pessoas?</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n} value={n}>{n} {n === 1 ? "pessoa" : "pessoas"}</option>
                  ))}
                  <option value="9+">9+ pessoas</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-display text-sm tracking-widest text-muted-foreground mb-2 block">
                    Data
                  </label>
                  <input
                    type="date"
                    value={formData.data}
                    onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                    className="w-full bg-secondary border border-border px-4 py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="font-display text-sm tracking-widest text-muted-foreground mb-2 block">
                    Hora
                  </label>
                  <input
                    type="time"
                    value={formData.hora}
                    onChange={(e) => setFormData({ ...formData, hora: e.target.value })}
                    className="w-full bg-secondary border border-border px-4 py-3 font-body text-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full font-display text-lg tracking-widest py-4 bg-primary text-primary-foreground hover:brightness-110 transition-all duration-300 border-ember-glow mt-4"
              >
                Confirmar Reserva
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
