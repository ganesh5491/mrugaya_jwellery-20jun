import { motion } from "framer-motion";
import { ShieldCheck, Truck, Star, Award, Heart, Sparkles } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";

const WHATSAPP_NUMBER = "918983282625";

const featureIcons = [ShieldCheck, Star, Heart, Truck, Award, Sparkles];
const featureStats = ["100%", "₹199+", "1000+", "3-5", "100%", "500+"];

export default function WhyChooseUs() {
  const { t } = useLanguage();

  const handleWhatsApp = () => {
    const msg = encodeURIComponent("नमस्ते! मला Mrugaya Jewellery ऑर्डर करायची आहे.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <section className="relative py-24 overflow-hidden bg-[#0F0F0F]">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#D4AF37] blur-3xl transform translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#D4AF37] blur-3xl transform -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-sm font-medium text-[#D4AF37] tracking-widest uppercase">{t.why.badge}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight">
            {t.why.title}{" "}
            <span className="text-[#D4AF37]">{t.why.titleGold}</span>
          </h2>
          <p className="text-[#F5E6C8]/60 text-lg max-w-2xl mx-auto">
            {t.why.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {t.why.features.map((feature, idx) => {
            const Icon = featureIcons[idx];
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                viewport={{ once: true }}
                className="group relative rounded-2xl p-7 bg-white/3 border border-[#D4AF37]/15 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/5 transition-all duration-400 cursor-default"
              >
                <div className="w-14 h-14 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mb-5 group-hover:bg-[#D4AF37]/20 transition-colors">
                  <Icon className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-[#F5E6C8]/55 text-sm leading-relaxed mb-5">
                  {feature.description}
                </p>
                <div className="pt-4 border-t border-[#D4AF37]/10 flex items-end justify-between">
                  <div>
                    <div className="text-2xl font-bold text-[#D4AF37]">{featureStats[idx]}</div>
                    <div className="text-xs text-[#F5E6C8]/40 uppercase tracking-widest mt-0.5">{feature.statLabel}</div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]/60" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-[#F5E6C8]/60 mb-6 text-sm">{t.why.contactText}</p>
          <button
            onClick={handleWhatsApp}
            className="inline-flex items-center gap-3 rounded-full bg-[#D4AF37] hover:bg-[#b8941f] text-[#0F0F0F] font-semibold px-8 py-4 text-base transition-all duration-300 shadow-lg shadow-[#D4AF37]/20 hover:shadow-[#D4AF37]/40 hover:scale-105"
          >
            <FaWhatsapp className="w-5 h-5" />
            {t.why.orderBtn}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
