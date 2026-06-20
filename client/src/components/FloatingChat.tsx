import React, { useState } from 'react';
import { X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from "@/contexts/LanguageContext";

const WHATSAPP_NUMBER = "918983282625";

const FloatingChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  const handleWhatsAppClick = () => {
    const msg = encodeURIComponent("नमस्ते! मला Mrugaya Jewellery बद्दल अधिक माहिती हवी आहे. 🌟");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-4 md:right-8 z-50">
      {isOpen && (
        <div className="bg-[#0F0F0F] rounded-2xl shadow-2xl border border-[#D4AF37]/30 w-72 mb-4 overflow-hidden">
          <div className="bg-gradient-to-r from-[#D4AF37] to-[#b8941f] text-[#0F0F0F] p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <FaWhatsapp className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm">Mrugaya Jewellery</div>
                <div className="text-xs opacity-80">Online | Quick Reply</div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-black/10 p-1 rounded">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="p-4">
            <div className="bg-[#D4AF37]/10 rounded-xl p-3 border border-[#D4AF37]/20 mb-3">
              <p className="text-sm text-[#F5E6C8] font-semibold mb-1">{t.floatingChat.greeting}</p>
              <p className="text-sm text-[#F5E6C8]/80 leading-relaxed">{t.floatingChat.message}</p>
            </div>
            <button
              onClick={handleWhatsAppClick}
              className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white rounded-full py-2.5 text-sm font-semibold transition-colors"
            >
              <FaWhatsapp className="w-4 h-4" />
              {t.floatingChat.orderBtn}
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full shadow-xl shadow-green-500/30 transition-all duration-300 hover:scale-110 relative flex items-center justify-center"
        title="Chat on WhatsApp"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <>
            <FaWhatsapp className="w-7 h-7" />
            <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#D4AF37] rounded-full border-2 border-white animate-pulse" />
          </>
        )}
      </button>
    </div>
  );
};

export default FloatingChat;
