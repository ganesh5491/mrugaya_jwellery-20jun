import { motion } from "framer-motion";
import { Sparkles, Heart, Award } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";

const WHATSAPP_NUMBER = "918983282625";

export default function AboutSection() {
  const { t } = useLanguage();

  const handleWhatsApp = () => {
    const msg = encodeURIComponent("नमस्ते! मला Mrugaya Jewellery बद्दल अधिक माहिती हवी आहे.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  const stats = [
    { icon: Award, label: t.about.stat1, value: "100%" },
    { icon: Heart, label: t.about.stat2, value: "1000+" },
    { icon: Sparkles, label: t.about.stat3, value: "500+" },
  ];

  return (
    <section id="about-section" className="relative py-24 overflow-hidden bg-[#F5E6C8]">
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden h-48 border-2 border-[#D4AF37]/30">
                    <img src="https://images.unsplash.com/photo-1611107683227-e9060eccd846?w=400&h=300&fit=crop" alt="Jewellery 1" className="w-full h-full object-cover" />
                  </div>
                  <div className="rounded-2xl overflow-hidden h-32 border-2 border-[#D4AF37]/30">
                    <img src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=400&h=250&fit=crop" alt="Jewellery 2" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="rounded-2xl overflow-hidden h-32 border-2 border-[#D4AF37]/30">
                    <img src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=400&h=250&fit=crop" alt="Jewellery 3" className="w-full h-full object-cover" />
                  </div>
                  <div className="rounded-2xl overflow-hidden h-48 border-2 border-[#D4AF37]/30">
                    <img src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop" alt="Jewellery 4" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-[#D4AF37] text-[#0F0F0F] rounded-2xl p-4 shadow-xl shadow-[#D4AF37]/30">
                <div className="text-2xl font-bold">1000+</div>
                <div className="text-xs font-semibold uppercase tracking-wide">{t.about.happyCustomers}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-xs font-medium text-[#8B6914] tracking-widest uppercase">{t.about.badge}</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0F0F0F] mb-6 leading-tight">
              {t.about.title}{" "}
              <span className="text-[#D4AF37]">{t.about.titleGold}</span>
            </h2>

            <p className="text-[#4a3a1a] leading-relaxed mb-4 text-base">{t.about.para1}</p>
            <p className="text-[#4a3a1a] leading-relaxed mb-8 text-base">{t.about.para2}</p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center p-4 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20">
                  <stat.icon className="w-6 h-6 text-[#D4AF37] mx-auto mb-2" />
                  <div className="text-xl font-bold text-[#0F0F0F]">{stat.value}</div>
                  <div className="text-xs text-[#6b5518] leading-tight mt-1">{stat.label}</div>
                </div>
              ))}
            </div>

            <button
              onClick={handleWhatsApp}
              className="inline-flex items-center gap-3 rounded-full bg-[#0F0F0F] hover:bg-[#1a1a1a] text-[#D4AF37] border border-[#D4AF37]/30 font-semibold px-8 py-4 text-sm transition-all duration-300 hover:scale-105"
            >
              <FaWhatsapp className="w-5 h-5" />
              {t.about.contactBtn}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
