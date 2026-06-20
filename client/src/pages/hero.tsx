import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Truck, ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useLanguage } from "@/contexts/LanguageContext";
import slide1 from "@assets/Nano_Banana_Pro___A_graceful_Maharashtrian_woman_wearing_a_ric_1781349427067.png";
import slide2 from "@assets/Nano_Banana_Pro___A_stunning_Maharashtrian_bride_wearing_a_roy_1781349467019.png";
import slide3 from "@assets/Nano_Banana_Pro___A_graceful_Maharashtrian_woman_wearing_a_ric_1781349467020.png";

const WHATSAPP_NUMBER = "918983282625";

const slideImages = [slide1, slide2, slide3];

const Hero = () => {
  const { t } = useLanguage();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  const handleWhatsApp = () => {
    const msg = encodeURIComponent("नमस्ते! मला Mrugaya Jewellery बद्दल अधिक माहिती हवी आहे.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  const scrollToCollection = () => {
    document.getElementById("categories-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const slides = t.hero.slides;

  return (
    <section className="relative h-screen overflow-hidden">
      <div className="absolute inset-0" ref={emblaRef}>
        <div className="flex h-full">
          {slideImages.map((img, i) => (
            <div key={i} className="relative flex-[0_0_100%] min-w-0 h-screen overflow-hidden">
              {/* Mobile: show top-center of image (face+jewelry visible); Desktop: center */}
              <div
                className="absolute inset-0 bg-cover scale-105 transition-transform duration-[8000ms] bg-[center_55%] sm:bg-center sm:bg-center"
                style={{ backgroundImage: `url(${img})` }}
              />
              {/* Mobile: dark at bottom where text lives; Desktop: dark on left */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/90 via-[#0F0F0F]/30 to-[#0F0F0F]/10 sm:hidden" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F0F]/80 via-[#0F0F0F]/50 to-transparent hidden sm:block" />
              <div className="absolute inset-0 bg-[#0F0F0F]/20" />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none hidden sm:block">
        <div className="absolute top-20 right-20 w-32 h-32 border border-[#D4AF37]/20 rounded-full animate-ping" style={{ animationDuration: "3s" }} />
        <div className="absolute bottom-32 left-16 w-20 h-20 border border-[#D4AF37]/15 rounded-full animate-ping" style={{ animationDuration: "4s" }} />
      </div>

      {/* Mobile: text anchored to bottom; Desktop: vertically centered */}
      <div className="relative z-10 h-screen flex items-end sm:items-center">
        <div className="w-full px-6 md:px-16 lg:px-24 xl:px-32 pb-16 sm:pb-12 pt-0 sm:py-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 bg-[#D4AF37]/20 backdrop-blur-sm border border-[#D4AF37]/40 mb-4 sm:mb-6">
              <Sparkles className="h-4 text-[#D4AF37]" />
              <span className="text-xs md:text-sm font-medium text-[#F5E6C8] tracking-wide">
                {slides[selectedIndex]?.subtitle}
              </span>
            </div>

            <div className="mb-2">
              <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-[#D4AF37] mb-3 font-medium">
                ✦ Mrugaya Jewellery ✦
              </p>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-white leading-tight mb-4 sm:mb-6 drop-shadow-lg">
              {slides[selectedIndex]?.title}
            </h1>

            <p className="text-sm md:text-lg text-[#F5E6C8]/90 max-w-lg mb-6 sm:mb-8">
              {slides[selectedIndex]?.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-6 sm:mb-10">
              <Button
                onClick={handleWhatsApp}
                className="rounded-full bg-[#D4AF37] hover:bg-[#b8941f] text-[#0F0F0F] font-semibold px-6 py-5 md:px-8 md:py-6 text-sm md:text-base flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/30"
              >
                <FaWhatsapp className="w-5 h-5" />
                {t.hero.orderBtn}
              </Button>
              <Button
                variant="outline"
                onClick={scrollToCollection}
                className="rounded-full border-2 border-white/70 bg-white/10 text-white hover:bg-white/20 px-6 py-5 md:px-8 md:py-6 text-sm md:text-base flex items-center justify-center gap-2 backdrop-blur-sm"
              >
                {t.hero.viewBtn}
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex flex-wrap gap-2 md:gap-3">
              <TrustBadge icon={<Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />} text={t.hero.badge1} />
              <TrustBadge icon={<Sparkles className="w-4 h-4 text-[#D4AF37]" />} text={t.hero.badge2} />
              <TrustBadge icon={<Truck className="w-4 h-4 text-[#D4AF37]" />} text={t.hero.badge3} />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slideImages.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === selectedIndex ? "w-8 bg-[#D4AF37]" : "w-2 bg-white/40"}`}
          />
        ))}
      </div>
    </section>
  );
};

const TrustBadge = ({ icon, text }: { icon: any; text: string }) => (
  <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-[#D4AF37]/30">
    {icon}
    <span className="text-[10px] md:text-sm font-medium text-white">{text}</span>
  </div>
);

export default Hero;
