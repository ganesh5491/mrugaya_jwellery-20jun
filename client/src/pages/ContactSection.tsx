import { motion } from "framer-motion";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { MapPin, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const WHATSAPP_NUMBER = "918983282625";

export default function ContactSection() {
  const { t } = useLanguage();

  const handleWhatsApp = (msg?: string) => {
    const text = msg || "नमस्ते! मला Mrugaya Jewellery ऑर्डर करायची आहे.";
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="contact-section" className="relative py-24 overflow-hidden bg-[#F5E6C8]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5E6C8] via-[#fdf3dc] to-[#F5E6C8]" />
      <div className="absolute top-0 left-0 w-full h-px bg-[#D4AF37]/30" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-xs font-medium text-[#8B6914] tracking-widest uppercase">{t.contact.badge}</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#0F0F0F] mb-4 leading-tight">
            {t.contact.title}{" "}
            <span className="text-[#D4AF37]">{t.contact.titleGold}</span>
          </h2>

          <p className="text-[#4a3a1a] text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            {t.contact.subtitle}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl p-8 border-2 border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-[#D4AF37]/10 cursor-pointer"
              onClick={() => handleWhatsApp()}
            >
              <div className="w-16 h-16 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center mx-auto mb-4">
                <FaWhatsapp className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#0F0F0F] mb-2">WhatsApp</h3>
              <p className="text-[#6b5518] text-sm mb-4">+91 89832 82625</p>
              <p className="text-[#4a3a1a]/60 text-xs mb-5">{t.contact.whatsappSub}</p>
              <button
                onClick={() => handleWhatsApp()}
                className="w-full flex items-center justify-center gap-2 rounded-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 text-sm transition-colors"
              >
                <FaWhatsapp className="w-4 h-4" />
                {t.contact.whatsappBtn}
              </button>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl p-8 border-2 border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-[#D4AF37]/10"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#833ab4]/10 to-[#fcb045]/10 border-2 border-[#833ab4]/20 flex items-center justify-center mx-auto mb-4">
                <FaInstagram className="w-8 h-8 text-[#833ab4]" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#0F0F0F] mb-2">Instagram</h3>
              <p className="text-[#6b5518] text-sm mb-4">@mrugaya_jewellery_shop</p>
              <p className="text-[#4a3a1a]/60 text-xs mb-5">{t.contact.instagramSub}</p>
              <a
                href="https://instagram.com/mrugaya_jewellery_shop"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white font-semibold py-3 text-sm hover:opacity-90 transition-opacity"
              >
                <FaInstagram className="w-4 h-4" />
                {t.contact.instagramBtn}
              </a>
            </motion.div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#6b5518]">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.contact.delivery}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.contact.hours}</span>
            </div>
            <div className="flex items-center gap-2">
              <FaWhatsapp className="w-4 h-4 text-green-500" />
              <span>+91 89832 82625</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
