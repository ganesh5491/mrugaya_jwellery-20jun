import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const testimonials = [
  {
    name: "Priya Desai",
    location: "Pune",
    rating: 5,
    en: "Mrugaya Jewellery is absolutely beautiful! I got the Bridal Set for my wedding and received so many compliments. The quality is truly premium.",
    mr: "Mrugaya Jewellery ची ज्वेलरी खूपच सुंदर आहे! माझ्या लग्नासाठी Bridal Set घेतले, सगळ्यांनी खूप कौतुक केले. Quality एकदम premium आहे.",
    hi: "मृगया ज्वेलरी बेहद खूबसूरत है! मेरी शादी के लिए ब्राइडल सेट लिया, सबने बहुत तारीफ की। क्वालिटी वाकई प्रीमियम है।",
    product: "Bridal Collection",
  },
  {
    name: "Sneha Patil",
    location: "Mumbai",
    rating: 5,
    en: "Ordering on WhatsApp was so easy. Got delivery in 3 days. The earrings are very stylish and the price is reasonable!",
    mr: "WhatsApp वर ऑर्डर करणे खूप सोपे होते. 3 दिवसात delivery मिळाली. Earrings खूपच stylish आहेत आणि किंमतही reasonable आहे!",
    hi: "WhatsApp पर ऑर्डर करना बहुत आसान था। 3 दिन में डिलीवरी मिली। इयररिंग्स बहुत स्टाइलिश हैं और कीमत भी उचित है!",
    product: "Earrings Collection",
  },
  {
    name: "Anita Sharma",
    location: "Nashik",
    rating: 5,
    en: "The mangalsutra design is very unique. I wear it every day and it still shines the same. You can trust Mrugaya Jewellery's quality!",
    mr: "Mangalsutra design खूप unique आहे. रोज घालतो, अजून तसेच शायनिंग आहे. Mrugaya Jewellery ची quality वर विश्वास ठेवता येतो!",
    hi: "मंगलसूत्र का डिज़ाइन बहुत अनोखा है। रोज़ पहनती हूं, अभी भी वैसे ही चमकता है। मृगया ज्वेलरी की क्वालिटी पर भरोसा किया जा सकता है!",
    product: "Mangalsutra",
  },
  {
    name: "Kavita More",
    location: "Kolhapur",
    rating: 5,
    en: "The festive combo set had necklace, earrings and bangles — all in one! Great value for money. Even more beautiful than the Instagram photos.",
    mr: "Festive combo set मध्ये necklace, earrings आणि bangles सगळं मिळालं. एकदम value for money! Instagram वर photos पाहिल्यापेक्षाही जास्त सुंदर आहे.",
    hi: "फेस्टिव कॉम्बो सेट में नेकलेस, इयररिंग्स और चूड़ियां सब मिले। बिल्कुल पैसे वसूल! इंस्टाग्राम फोटो से भी ज़्यादा सुंदर है।",
    product: "Festive Combo Set",
  },
  {
    name: "Rutuja Jadhav",
    location: "Aurangabad",
    rating: 5,
    en: "The nath design is so gorgeous! Perfect for a traditional look. WhatsApp customer support is very helpful and replies quickly.",
    mr: "Nath design इतकी gorgeous आहे! Traditional look साठी perfect. WhatsApp customer support खूप helpful आहे, लवकर reply मिळतो.",
    hi: "नथ का डिज़ाइन बहुत ही शानदार है! ट्रेडिशनल लुक के लिए परफेक्ट। WhatsApp कस्टमर सपोर्ट बहुत मददगार है, जल्दी रिप्लाई मिलता है।",
    product: "Traditional Nath",
  },
];

export default function Testimonials() {
  const { lang, t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 300 : -300, opacity: 0, scale: 0.92 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({ x: d < 0 ? 300 : -300, opacity: 0, scale: 0.92 }),
  };

  const current = testimonials[currentIndex];
  const review = lang === "mr" ? current.mr : lang === "hi" ? current.hi : current.en;

  return (
    <section className="relative py-24 overflow-hidden bg-[#0F0F0F]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#0F0F0F] to-[#0a0a0a]" />
      <div className="absolute top-10 left-10 w-32 h-32 border border-[#D4AF37]/10 rounded-full" />
      <div className="absolute bottom-10 right-10 w-48 h-48 border border-[#D4AF37]/8 rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
              ))}
            </div>
            <span className="text-sm font-medium text-[#D4AF37]">{t.testimonials.badge}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            {t.testimonials.title}{" "}
            <span className="text-[#D4AF37]">{t.testimonials.titleGold}</span>
          </h2>
          <p className="text-[#F5E6C8]/55 text-lg">{t.testimonials.subtitle}</p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="relative p-8 md:p-12 rounded-3xl bg-white/4 border border-[#D4AF37]/20 overflow-hidden backdrop-blur-sm">
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#D4AF37]/8 to-transparent rounded-bl-full" />
                <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center">
                  <Quote className="w-5 h-5 text-[#D4AF37]" />
                </div>
                <div className="flex gap-1 mb-6">
                  {[...Array(current.rating)].map((_, i) => (
                    <motion.div key={i} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }}>
                      <Star className="w-5 h-5 text-[#D4AF37] fill-[#D4AF37]" />
                    </motion.div>
                  ))}
                </div>
                <p className="text-xl md:text-2xl text-white font-medium leading-relaxed mb-8">
                  "{review}"
                </p>
                <div className="inline-block px-4 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-sm text-[#D4AF37] mb-6">
                  {current.product}
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37]/40 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl font-bold text-[#D4AF37]">{current.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{current.name}</h4>
                    <p className="text-sm text-[#F5E6C8]/50">{current.location}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => { setDirection(idx > currentIndex ? 1 : -1); setCurrentIndex(idx); }}
                className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? "w-8 bg-[#D4AF37]" : "w-2 bg-white/20 hover:bg-white/40"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
