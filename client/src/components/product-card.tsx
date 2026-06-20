import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { parsePrice, formatPrice } from "@/lib/priceUtils";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { Product } from "@shared/schema";
import { useLanguage } from "@/contexts/LanguageContext";

const WHATSAPP_NUMBER = "918983282625";

interface ProductCardProps {
  product: Product;
  showDealBadge?: boolean;
}

export default function ProductCard({ product, showDealBadge = false }: ProductCardProps) {
  const [isInWishlist, setIsInWishlist] = useState(false);
  const { lang, t } = useLanguage();

  const p = product as any;
  const displayName = lang === "mr" && p.nameMr ? p.nameMr : lang === "hi" && p.nameHi ? p.nameHi : product.name;
  const displayDesc = lang === "mr" && p.descMr ? p.descMr : lang === "hi" && p.descHi ? p.descHi : product.description;

  const displayPrice = product.isDeal && product.dealPrice ? product.dealPrice : product.price;
  const formattedDisplayPrice = formatPrice(displayPrice);
  const formattedOriginalPrice = formatPrice(product.originalPrice);
  const hasDiscount = product.originalPrice && parsePrice(product.originalPrice) > parsePrice(displayPrice);

  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.preventDefault();

    const discount = hasDiscount
      ? `\n🏷️ Original Price: ₹${formattedOriginalPrice} (${Math.round(((parsePrice(product.originalPrice) - parsePrice(displayPrice)) / parsePrice(product.originalPrice)) * 100)}% OFF)`
      : "";

    const category = (product as any).category ? `\n📂 Category: ${(product as any).category}` : "";
    const description = product.description ? `\n📝 ${product.description}` : "";
    const productPageUrl = `${window.location.origin}/product/${product.id}`;
    const imageUrl = `\n🔗 Product Link: ${productPageUrl}`;

    const msg = encodeURIComponent(
      `🙏 नमस्ते! Mrugaya Jewellery\n\nमला खालील product ऑर्डर करायचे आहे:\n\n` +
      `💍 *${product.name}*` +
      category +
      description +
      `\n\n💰 Price: ₹${formattedDisplayPrice}` +
      discount +
      imageUrl +
      `\n\nकृपया availability आणि delivery बद्दल माहिती द्या. धन्यवाद! 🙏`
    );

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <div className="bg-[#0F0F0F] rounded-2xl overflow-hidden border border-[#D4AF37]/15 hover:border-[#D4AF37]/40 transition-all duration-400 group relative h-full flex flex-col hover:shadow-xl hover:shadow-[#D4AF37]/10">
      {showDealBadge && product.isDeal && (
        <div className="absolute top-3 left-3 bg-[#D4AF37] text-[#0F0F0F] px-3 py-1 rounded-full text-xs font-bold z-10">
          DEAL
        </div>
      )}

      <Link to={`/product/${product.id}`} className="block relative overflow-hidden bg-[#1a1a1a]">
        <img
          src={product.imageUrl || ""}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-600"
        />
        <button
          onClick={(e) => { e.preventDefault(); setIsInWishlist(!isInWishlist); }}
          className={`absolute top-3 right-3 h-9 w-9 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 flex items-center justify-center ${isInWishlist ? "text-red-400" : "text-white/60"} hover:text-red-400 transition-colors`}
        >
          <Heart className={`h-4 w-4 ${isInWishlist ? "fill-current" : ""}`} />
        </button>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link to={`/product/${product.id}`} className="block mb-1 hover:no-underline">
          <h3 className="text-sm md:text-base font-semibold text-white line-clamp-2 hover:text-[#D4AF37] transition-colors">
            {displayName}
          </h3>
        </Link>

        {displayDesc && (
          <p className="text-xs text-[#F5E6C8]/40 mb-3 line-clamp-2 leading-relaxed">
            {displayDesc}
          </p>
        )}

        <div className="flex items-center gap-2 mb-4 mt-auto">
          <span className="text-lg font-bold text-[#D4AF37]">₹{formattedDisplayPrice}</span>
          {hasDiscount && (
            <span className="text-sm text-[#F5E6C8]/35 line-through">₹{formattedOriginalPrice}</span>
          )}
          {hasDiscount && (
            <span className="text-xs text-green-400 font-medium ml-auto">
              {Math.round(((parsePrice(product.originalPrice) - parsePrice(displayPrice)) / parsePrice(product.originalPrice)) * 100)}% OFF
            </span>
          )}
        </div>

        <Button
          size="sm"
          onClick={handleWhatsAppOrder}
          className="w-full bg-[#D4AF37] hover:bg-[#b8941f] text-[#0F0F0F] font-semibold h-10 text-sm rounded-xl transition-all duration-300 flex items-center justify-center gap-2"
        >
          <FaWhatsapp className="h-4 w-4" />
          {t.card.orderBtn}
        </Button>
      </div>
    </div>
  );
}
