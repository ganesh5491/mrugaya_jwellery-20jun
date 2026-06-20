import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";

const WHATSAPP_NUMBER = "918983282625";

const categoryLinks = [
  "Necklaces", "Mangalsutra", "Earrings", "Nath", "Bangles",
  "Bridal Collection", "Daily Wear", "Combo Sets"
];

const navHrefs = ["/", "/products", "/#categories-section", "/#about-section", "/#contact-section"];

export default function Footer() {
  const { t } = useLanguage();

  const handleWhatsApp = () => {
    const msg = encodeURIComponent("नमस्ते! मला Mrugaya Jewellery बद्दल अधिक माहिती हवी आहे.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <footer className="bg-[#0F0F0F] border-t border-[#D4AF37]/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/3 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D4AF37]/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          <div>
            <Link to="/" className="flex items-center mb-5 h-16">
              <img src="/mrugaya-logo.png" alt="Mrugaya Jewellery" className="h-full w-auto object-contain" />
            </Link>
            <p className="text-[#F5E6C8]/60 mb-5 text-sm leading-relaxed">{t.footer.tagline}</p>
            <div className="flex gap-3">
              <a href="https://instagram.com/mrugaya_jewellery_shop" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#F5E6C8]/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-300">
                <FaInstagram className="h-4 w-4" />
              </a>
              <button onClick={handleWhatsApp}
                className="w-9 h-9 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#F5E6C8]/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-300">
                <FaWhatsapp className="h-4 w-4" />
              </button>
              <a href="#"
                className="w-9 h-9 rounded-full border border-[#D4AF37]/30 flex items-center justify-center text-[#F5E6C8]/60 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-300">
                <FaFacebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37] mb-5">{t.footer.quickLinks}</h4>
            <ul className="space-y-3">
              {t.footer.links.map((label, i) => (
                <li key={i}>
                  <Link to={navHrefs[i]} className="text-[#F5E6C8]/60 hover:text-[#D4AF37] transition-colors text-sm">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37] mb-5">{t.footer.categories}</h4>
            <ul className="space-y-3">
              {categoryLinks.map((c) => (
                <li key={c}>
                  <Link to={`/products?category=${encodeURIComponent(c)}`} className="text-[#F5E6C8]/60 hover:text-[#D4AF37] transition-colors text-sm">
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37] mb-5">{t.footer.contactInfo}</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3 text-[#F5E6C8]/60">
                <MapPin className="h-4 w-4 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                <span>Maharashtra, India</span>
              </div>
              <div className="flex items-center gap-3 text-[#F5E6C8]/60">
                <Phone className="h-4 w-4 text-[#D4AF37] flex-shrink-0" />
                <span>+91 89832 82625</span>
              </div>
              <div className="flex items-center gap-3 text-[#F5E6C8]/60">
                <FaWhatsapp className="h-4 w-4 text-[#D4AF37] flex-shrink-0" />
                <span>+91 89832 82625</span>
              </div>
              <button
                onClick={handleWhatsApp}
                className="mt-4 w-full flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] hover:bg-[#b8941f] text-[#0F0F0F] font-semibold py-2.5 text-sm transition-all duration-300"
              >
                <FaWhatsapp className="w-4 h-4" />
                {t.footer.orderBtn}
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-[#D4AF37]/15 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#F5E6C8]/40 text-sm">{t.footer.copyright}</p>
            <p className="text-[#D4AF37]/60 text-xs tracking-widest uppercase">{t.footer.taglineBottom}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
