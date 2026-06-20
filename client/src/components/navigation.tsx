import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { useLanguage, Language } from "@/contexts/LanguageContext";

const WHATSAPP_NUMBER = "918983282625";

const LANG_OPTIONS: { code: Language; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "mr", label: "मर" },
  { code: "hi", label: "हि" },
];

export default function Navigation({ onCartClick = () => {}, onWishlistClick = () => {} }) {
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenu, setIsMobileMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const sc = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", sc);
    return () => window.removeEventListener("scroll", sc);
  }, []);

  const navLinks = [
    { href: "/", name: t.nav.home },
    { href: "/products", name: t.nav.shop },
    { href: "/#categories-section", name: t.nav.collections },
    { href: "/#about-section", name: t.nav.about },
    { href: "/#contact-section", name: t.nav.contact },
  ];

  const handleNavClick = (e: any, href: string) => {
    if (href.startsWith("/#") && location.pathname === "/") {
      e.preventDefault();
      const id = href.replace("/#", "");
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenu(false);
    }
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent("नमस्ते! मला Mrugaya Jewellery बद्दल अधिक माहिती हवी आहे.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  const navBg = isScrolled || !isHomePage
    ? "bg-[#0F0F0F]/95 backdrop-blur-md shadow-lg shadow-black/20 py-3"
    : "bg-transparent py-4 md:py-6";

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${navBg}`}>
      <nav className="max-w-7xl mx-auto px-4 md:px-10 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group h-20 md:h-28 relative z-[60]">
          <img
            src="/mrugaya-logo.png"
            alt="Mrugaya Jewellery"
            className="h-full w-auto object-contain drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]"
          />
        </Link>

        <div className="hidden md:flex gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.name}
              to={l.href}
              onClick={(e) => handleNavClick(e, l.href)}
              className="text-sm font-medium text-[#F5E6C8]/80 hover:text-[#D4AF37] transition-all duration-300 relative group"
            >
              {l.name}
              <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2 relative z-[60]">
          {/* Language Toggle */}
          <div className="relative hidden md:block">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D4AF37]/30 text-[#F5E6C8]/70 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-300 text-xs font-semibold"
            >
              <Globe className="w-3.5 h-3.5" />
              {LANG_OPTIONS.find(l => l.code === lang)?.label}
            </button>
            {showLangMenu && (
              <div className="absolute top-full mt-2 right-0 bg-[#111] border border-[#D4AF37]/30 rounded-xl overflow-hidden shadow-xl shadow-black/40 min-w-[90px]">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    onClick={() => { setLang(opt.code); setShowLangMenu(false); }}
                    className={`w-full px-4 py-2.5 text-xs font-semibold text-left transition-colors ${lang === opt.code ? "bg-[#D4AF37]/20 text-[#D4AF37]" : "text-[#F5E6C8]/70 hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"}`}
                  >
                    {opt.code === "en" ? "🇬🇧 English" : opt.code === "mr" ? "🇮🇳 मराठी" : "🇮🇳 हिंदी"}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="https://instagram.com/mrugaya_jewellery_shop"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center justify-center w-9 h-9 rounded-full border border-[#D4AF37]/30 text-[#F5E6C8]/70 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all duration-300"
          >
            <FaInstagram className="w-4 h-4" />
          </a>
          <Button
            onClick={handleWhatsApp}
            className="hidden md:flex items-center gap-2 rounded-full bg-[#D4AF37] hover:bg-[#b8941f] text-[#0F0F0F] font-semibold text-sm px-4 py-2"
          >
            <FaWhatsapp className="w-4 h-4" />
            {t.nav.orderNow}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-9 w-9 text-[#F5E6C8]"
            onClick={() => setIsMobileMenu(!isMobileMenu)}
          >
            {isMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </nav>

      {isMobileMenu && (
        <div className="md:hidden bg-[#0F0F0F]/98 backdrop-blur-xl shadow-xl p-6 space-y-4 border-t border-[#D4AF37]/20">
          {navLinks.map((l) => (
            <Link
              key={l.name}
              to={l.href}
              onClick={(e) => { handleNavClick(e, l.href); setIsMobileMenu(false); }}
              className="block text-base font-medium text-[#F5E6C8] hover:text-[#D4AF37] hover:pl-2 transition-all duration-300"
            >
              {l.name}
            </Link>
          ))}

          {/* Mobile Language Toggle */}
          <div className="pt-3 border-t border-[#D4AF37]/20">
            <p className="text-xs text-[#D4AF37]/60 uppercase tracking-widest mb-3">Language / भाषा</p>
            <div className="flex gap-2">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  onClick={() => { setLang(opt.code); setIsMobileMenu(false); }}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${lang === opt.code ? "bg-[#D4AF37] text-[#0F0F0F] border-[#D4AF37]" : "border-[#D4AF37]/30 text-[#F5E6C8]/70"}`}
                >
                  {opt.code === "en" ? "English" : opt.code === "mr" ? "मराठी" : "हिंदी"}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#D4AF37]/20 flex flex-col gap-3">
            <button
              onClick={() => { handleWhatsApp(); setIsMobileMenu(false); }}
              className="w-full flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] hover:bg-[#b8941f] text-[#0F0F0F] font-semibold py-3 text-sm"
            >
              <FaWhatsapp className="w-5 h-5" />
              {t.nav.orderNow}
            </button>
            <a
              href="https://instagram.com/mrugaya_jewellery_shop"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/50 text-[#F5E6C8] py-3 text-sm hover:border-[#D4AF37]"
            >
              <FaInstagram className="w-5 h-5" />
              Instagram Follow
            </a>
          </div>
        </div>
      )}

      {/* Close lang menu on outside click */}
      {showLangMenu && (
        <div className="fixed inset-0 z-40" onClick={() => setShowLangMenu(false)} />
      )}
    </header>
  );
}
