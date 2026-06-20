import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import catNecklaces from "@assets/WhatsApp_Image_2026-06-10_at_7.25.49_AM_1781354979063.jpeg";
import catMangalsutra from "@assets/WhatsApp_Image_2026-06-10_at_7.27.32_AM_1781354979060.jpeg";
import catEarrings from "@assets/WhatsApp_Image_2026-06-10_at_4.14.44_PM_1781354979059.jpeg";
import catNath from "@assets/ChatGPT_Image_Jun_13,_2026,_05_11_06_PM_1781354979060.png";
import catBangles from "@assets/WhatsApp_Image_2026-06-10_at_7.27.15_AM_1781354979060.jpeg";
import catBridal from "@assets/WhatsApp_Image1_2026-06-10_at_4.14.44_PM_1781354979061.jpeg";

const WHATSAPP_NUMBER = "918983282625";

const categoryImages = [catNecklaces, catMangalsutra, catEarrings, catNath, catBangles, catBridal];

const categoryCounts = ["50+ Designs", "30+ Designs", "80+ Designs", "25+ Designs", "60+ Designs", "20+ Full Sets"];

export default function FeaturedCollection() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const categories = t.featured.categories;

  const handleWhatsApp = (categoryName: string) => {
    const msg = encodeURIComponent(`नमस्ते! मला Mrugaya Jewellery च्या ${categoryName} बघायच्या आहेत. कृपया माहिती द्या.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <section id="categories-section" className="relative py-24 bg-[#F5E6C8]/8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F0F] via-[#0d0d0d] to-[#0F0F0F]" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-xs font-medium text-[#D4AF37] tracking-widest uppercase">{t.featured.badge}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight">
            {t.featured.title}{" "}
            <span className="text-[#D4AF37]">{t.featured.titleGold}</span>
          </h2>
          <p className="text-[#F5E6C8]/55 text-lg max-w-2xl mx-auto">
            {t.featured.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl overflow-hidden border border-[#D4AF37]/15 hover:border-[#D4AF37]/50 transition-all duration-500 cursor-pointer"
              onClick={() => navigate(`/products?category=${encodeURIComponent(cat.name)}`)}
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={categoryImages[idx]}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/90 via-[#0F0F0F]/40 to-transparent" />
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 backdrop-blur-sm">
                  <span className="text-xs font-medium text-[#D4AF37]">{categoryCounts[idx]}</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-[#D4AF37]/70 text-xs tracking-widest uppercase mb-1">{cat.marathi}</p>
                <h3 className="text-xl font-serif font-bold text-white mb-1">{cat.name}</h3>
                <p className="text-[#F5E6C8]/55 text-sm mb-4 line-clamp-1">{cat.desc}</p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleWhatsApp(cat.name);
                    }}
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#0F0F0F] bg-[#D4AF37] hover:bg-[#b8941f] rounded-full px-4 py-2 transition-colors"
                  >
                    <FaWhatsapp className="w-3.5 h-3.5" />
                    <span>{t.featured.orderBtn}</span>
                  </button>
                  <div className="flex items-center gap-1 text-xs font-semibold text-white/80 group-hover:text-[#D4AF37] transition-colors bg-white/10 rounded-full px-3 py-2">
                    <span>{t.featured.viewAll}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button
            onClick={() => navigate("/products")}
            className="inline-flex items-center gap-3 rounded-full border-2 border-[#D4AF37]/50 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0F0F0F] font-semibold px-8 py-3.5 text-sm transition-all duration-300 hover:scale-105"
          >
            {t.featured.allProducts}
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
