import { motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import { ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import insta1 from "@assets/WhatsApp_Image_2026-06-10_at_7.26.45_AM_1781354979057.jpeg";
import insta2 from "@assets/WhatsApp_Image_2026-06-10_at_4.14.44_PM_1781354979059.jpeg";
import insta3 from "@assets/ChatGPT_Image_Jun_13,_2026,_05_11_06_PM_1781354979060.png";
import insta4 from "@assets/WhatsApp_Image_2026-06-10_at_7.27.15_AM_1781354979060.jpeg";
import insta5 from "@assets/WhatsApp_Image_2026-06-10_at_7.27.32_AM_1781354979060.jpeg";
import insta6 from "@assets/WhatsApp_Image1_2026-06-10_at_4.14.44_PM_1781354979061.jpeg";

const instagramPosts = [insta1, insta2, insta3, insta4, insta5, insta6];

export default function InstagramSection() {
  const { t } = useLanguage();

  return (
    <section className="relative py-24 overflow-hidden bg-[#0F0F0F]">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-6">
            <FaInstagram className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-xs font-medium text-[#D4AF37] tracking-widest uppercase">{t.instagram.badge}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            {t.instagram.title}{" "}
            <span className="text-[#D4AF37]">{t.instagram.titleGold}</span>
          </h2>
          <p className="text-[#F5E6C8]/55 text-lg mb-6">@mrugaya_jewellery_shop</p>
          <a
            href="https://instagram.com/mrugaya_jewellery_shop"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#833ab4] via-[#fd1d1d] to-[#fcb045] text-white font-semibold px-6 py-3 text-sm hover:opacity-90 transition-opacity"
          >
            <FaInstagram className="w-4 h-4" />
            {t.instagram.followBtn}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {instagramPosts.map((img, idx) => (
            <motion.a
              key={idx}
              href="https://instagram.com/mrugaya_jewellery_shop"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              viewport={{ once: true }}
              className="group relative aspect-square rounded-xl overflow-hidden border border-[#D4AF37]/15 hover:border-[#D4AF37]/50 transition-all duration-300"
            >
              <img src={img} alt={`Instagram post ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-[#0F0F0F]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <FaInstagram className="w-7 h-7 text-[#D4AF37]" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
