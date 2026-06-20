import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal, X, ChevronRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import ProductCard from "@/components/product-card";
import { useLanguage } from "@/contexts/LanguageContext";
import img1 from "@assets/WhatsApp_Image_2026-06-10_at_7.26.45_AM_1781354979057.jpeg";
import img2 from "@assets/WhatsApp_Image_2026-06-10_at_4.14.44_PM_1781354979059.jpeg";
import img3 from "@assets/ChatGPT_Image_Jun_13,_2026,_05_11_06_PM_1781354979060.png";
import img4 from "@assets/WhatsApp_Image_2026-06-10_at_7.27.15_AM_1781354979060.jpeg";
import img5 from "@assets/WhatsApp_Image_2026-06-10_at_7.27.32_AM_1781354979060.jpeg";
import img6 from "@assets/WhatsApp_Image1_2026-06-10_at_4.14.44_PM_1781354979061.jpeg";
import img7 from "@assets/WhatsApp_Image_2026-06-10_at_7.27.54_AM_1781354979061.jpeg";
import img8 from "@assets/WhatsApp_Image_2026-06-10_at_7.28.17_AM_1781354979062.jpeg";
import img9 from "@assets/ChatGPT_Image_Jun_13,_2026,_04_59_56_PM_1781354979062.png";
import img10 from "@assets/WhatsApp_Image_2026-06-10_at_7.26.22_AM_1781354979063.jpeg";
import img11 from "@assets/WhatsApp_Image_2026-06-10_at_7.25.49_AM_1781354979063.jpeg";

const WHATSAPP_NUMBER = "918983282625";

const CATEGORIES = [
  "All Categories",
  "Necklaces",
  "Mangalsutra",
  "Earrings",
  "Nath",
  "Bangles",
  "Bridal Collection",
  "Daily Wear",
  "Combo Sets",
];

const JEWELLERY_PRODUCTS = [
  {
    id: 1,
    name: "Royal Kundan Necklace Set",
    nameMr: "रॉयल कुंदन नेकलेस सेट",
    nameHi: "रॉयल कुंदन नेकलेस सेट",
    description: "Handcrafted kundan necklace with matching earrings, perfect for weddings and festive occasions",
    descMr: "हातांनी बनवलेला कुंदन नेकलेस मॅचिंग कानातल्यांसह, लग्न आणि सणासाठी परफेक्ट",
    descHi: "मिलान वाले कानों की बाली के साथ हस्तनिर्मित कुंदन हार, शादी और उत्सव के लिए परफेक्ट",
    category: "Necklaces",
    price: "1299",
    originalPrice: "1899",
    imageUrl: img1,
    isDeal: true,
    dealPrice: "1299",
  },
  {
    id: 2,
    name: "Gold-Plated Choker",
    nameMr: "सोने रंगाचा चोकर",
    nameHi: "गोल्ड-प्लेटेड चोकर",
    description: "Elegant gold-plated choker with intricate floral design, ideal for parties",
    descMr: "पार्टींसाठी आदर्श, फुलांच्या नक्षीसह सुंदर सोने रंगाचा चोकर",
    descHi: "पार्टियों के लिए आदर्श, फूलों के डिज़ाइन के साथ एलीगेंट गोल्ड-प्लेटेड चोकर",
    category: "Necklaces",
    price: "849",
    originalPrice: "1200",
    imageUrl: img7,
    isDeal: false,
    dealPrice: null,
  },
  {
    id: 3,
    name: "Temple Jewellery Necklace",
    nameMr: "मंदिर ज्वेलरी नेकलेस",
    nameHi: "मंदिर ज्वेलरी नेकलेस",
    description: "Traditional temple design long necklace with goddess motifs in antique gold finish",
    descMr: "देवी आकृतींसह पारंपारिक मंदिर डिझाईन लांब नेकलेस, अँटिक सोने फिनिशमध्ये",
    descHi: "देवी की आकृतियों के साथ पारंपरिक मंदिर डिज़ाइन का लंबा हार, एंटीक गोल्ड फिनिश में",
    category: "Necklaces",
    price: "1599",
    originalPrice: "2200",
    imageUrl: img10,
    isDeal: false,
    dealPrice: null,
  },
  {
    id: 4,
    name: "Classic Black Beads Mangalsutra",
    nameMr: "क्लासिक काळ्या मण्यांचे मंगळसूत्र",
    nameHi: "क्लासिक काले मोतियों का मंगलसूत्र",
    description: "Traditional Maharashtrian mangalsutra with gold-plated pendant and black beads",
    descMr: "सोने रंगाच्या पेंडंटसह पारंपारिक महाराष्ट्रीयन मंगळसूत्र आणि काळे मणी",
    descHi: "गोल्ड-प्लेटेड पेंडेंट और काले मोतियों के साथ पारंपरिक मराठी मंगलसूत्र",
    category: "Mangalsutra",
    price: "699",
    originalPrice: "999",
    imageUrl: img5,
    isDeal: true,
    dealPrice: "699",
  },
  {
    id: 5,
    name: "Designer Mangalsutra",
    nameMr: "डिझायनर मंगळसूत्र",
    nameHi: "डिज़ाइनर मंगलसूत्र",
    description: "Modern designer mangalsutra with diamond-cut pendant, lightweight and elegant",
    descMr: "हिरा-कट पेंडंटसह आधुनिक डिझायनर मंगळसूत्र, हलके आणि सुंदर",
    descHi: "डायमंड-कट पेंडेंट के साथ मॉडर्न डिज़ाइनर मंगलसूत्र, हल्का और एलीगेंट",
    category: "Mangalsutra",
    price: "999",
    originalPrice: "1399",
    imageUrl: img5,
    isDeal: false,
    dealPrice: null,
  },
  {
    id: 6,
    name: "Tanmani Mangalsutra",
    nameMr: "तन्मणी मंगळसूत्र",
    nameHi: "तनमणि मंगलसूत्र",
    description: "Beautiful tanmani style mangalsutra with layered gold-plated chains",
    descMr: "स्तरित सोने रंगाच्या साखळ्यांसह सुंदर तन्मणी स्टाइल मंगळसूत्र",
    descHi: "परतदार गोल्ड-प्लेटेड चेन के साथ खूबसूरत तनमणि स्टाइल मंगलसूत्र",
    category: "Mangalsutra",
    price: "1199",
    originalPrice: "1599",
    imageUrl: img5,
    isDeal: false,
    dealPrice: null,
  },
  {
    id: 7,
    name: "Jhumka Earrings",
    nameMr: "झुमका कानातले",
    nameHi: "झुमका इयररिंग्स",
    description: "Classic gold-tone jhumka with pearl drops, perfect for traditional outfits",
    descMr: "पर्ल ड्रॉपसह क्लासिक सोने रंगाचे झुमके, पारंपारिक पोशाखासाठी परफेक्ट",
    descHi: "पर्ल ड्रॉप के साथ क्लासिक गोल्ड-टोन झुमके, पारंपरिक पोशाक के लिए परफेक्ट",
    category: "Earrings",
    price: "449",
    originalPrice: "699",
    imageUrl: img2,
    isDeal: true,
    dealPrice: "449",
  },
  {
    id: 8,
    name: "Kundan Chandbali Earrings",
    nameMr: "कुंदन चांदबाली कानातले",
    nameHi: "कुंदन चांदबाली इयररिंग्स",
    description: "Stunning chandbali design with kundan stones, ideal for bridal wear",
    descMr: "कुंदन खड्यांसह आकर्षक चांदबाली डिझाईन, ब्राइडल वेअरसाठी आदर्श",
    descHi: "कुंदन पत्थरों के साथ शानदार चांदबाली डिज़ाइन, ब्राइडल वेयर के लिए आदर्श",
    category: "Earrings",
    price: "799",
    originalPrice: "1099",
    imageUrl: img2,
    isDeal: false,
    dealPrice: null,
  },
  {
    id: 9,
    name: "Daily Wear Stud Earrings",
    nameMr: "डेली वेअर स्टड कानातले",
    nameHi: "डेली वेयर स्टड इयररिंग्स",
    description: "Lightweight gold-plated stud earrings with floral design, perfect for everyday use",
    descMr: "फुलांच्या डिझाईनसह हलके सोने रंगाचे स्टड कानातले, रोजच्या वापरासाठी परफेक्ट",
    descHi: "फूलों के डिज़ाइन के साथ हल्के गोल्ड-प्लेटेड स्टड, रोज़ाना उपयोग के लिए परफेक्ट",
    category: "Earrings",
    price: "299",
    originalPrice: "499",
    imageUrl: img2,
    isDeal: false,
    dealPrice: null,
  },
  {
    id: 10,
    name: "Bridal Nath",
    nameMr: "ब्राइडल नथ",
    nameHi: "ब्राइडल नथ",
    description: "Large ornate bridal nath with kundan and pearl detailing, linked with gold chain",
    descMr: "कुंदन आणि पर्ल सजावटीसह मोठी सजवलेली ब्राइडल नथ, सोने साखळीसह",
    descHi: "कुंदन और पर्ल की सजावट के साथ बड़ी अलंकृत ब्राइडल नथ, गोल्ड चेन से जुड़ी",
    category: "Nath",
    price: "899",
    originalPrice: "1299",
    imageUrl: img3,
    isDeal: false,
    dealPrice: null,
  },
  {
    id: 11,
    name: "Traditional Maharashtrian Nath",
    nameMr: "पारंपारिक महाराष्ट्रीयन नथ",
    nameHi: "पारंपरिक महाराष्ट्रियन नथ",
    description: "Authentic Maharashtrian style nath with meenakari work in red and green",
    descMr: "लाल आणि हिरव्या रंगातील मीनाकारी कामासह अस्सल महाराष्ट्रीयन स्टाइल नथ",
    descHi: "लाल और हरे रंग में मीनाकारी काम के साथ असली महाराष्ट्रियन स्टाइल नथ",
    category: "Nath",
    price: "749",
    originalPrice: "1099",
    imageUrl: img3,
    isDeal: true,
    dealPrice: "749",
  },
  {
    id: 12,
    name: "Gold-Plated Bangle Set",
    nameMr: "सोने रंगाच्या बांगड्यांचा सेट",
    nameHi: "गोल्ड-प्लेटेड बैंगल्स सेट",
    description: "Set of 6 gold-plated bangles with intricate carved patterns, 2.4 size",
    descMr: "बारीक कोरीव नक्षीसह ६ सोने रंगाच्या बांगड्यांचा सेट, साइज २.४",
    descHi: "बारीक नक्काशी के साथ 6 गोल्ड-प्लेटेड चूड़ियों का सेट, साइज़ 2.4",
    category: "Bangles",
    price: "599",
    originalPrice: "899",
    imageUrl: img4,
    isDeal: false,
    dealPrice: null,
  },
  {
    id: 13,
    name: "Colourful Lac Bangles",
    nameMr: "रंगीबेरंगी लाख बांगड्या",
    nameHi: "रंगीन लाख की चूड़ियां",
    description: "Vibrant lac bangles set in traditional Rajasthani style with mirror work",
    descMr: "आरशाच्या कामासह पारंपारिक राजस्थानी स्टाइलमध्ये रंगीबेरंगी लाख बांगड्या",
    descHi: "शीशे के काम के साथ पारंपरिक राजस्थानी स्टाइल में रंगीन लाख की चूड़ियां",
    category: "Bangles",
    price: "399",
    originalPrice: "599",
    imageUrl: img4,
    isDeal: true,
    dealPrice: "399",
  },
  {
    id: 14,
    name: "Bridal Jewellery Full Set",
    nameMr: "ब्राइडल ज्वेलरी संपूर्ण सेट",
    nameHi: "ब्राइडल ज्वेलरी पूरा सेट",
    description: "Complete bridal set — necklace, earrings, maang tikka, nath, bangles & payal",
    descMr: "संपूर्ण ब्राइडल सेट — नेकलेस, कानातले, मांगटीका, नथ, बांगड्या आणि पायल",
    descHi: "पूरा ब्राइडल सेट — हार, इयररिंग्स, मांगटीका, नथ, चूड़ियां और पायल",
    category: "Bridal Collection",
    price: "4999",
    originalPrice: "7500",
    imageUrl: img6,
    isDeal: true,
    dealPrice: "4999",
  },
  {
    id: 15,
    name: "Kundan Bridal Haar Set",
    nameMr: "कुंदन ब्राइडल हार सेट",
    nameHi: "कुंदन ब्राइडल हार सेट",
    description: "Exquisite kundan haar with matching earrings and maang tikka for the perfect bridal look",
    descMr: "मॅचिंग कानातले आणि मांगटीकासह अप्रतिम कुंदन हार, परफेक्ट ब्राइडल लूकसाठी",
    descHi: "मिलान वाले इयररिंग्स और मांगटीका के साथ बेहतरीन कुंदन हार, परफेक्ट ब्राइडल लुक के लिए",
    category: "Bridal Collection",
    price: "3499",
    originalPrice: "5000",
    imageUrl: img8,
    isDeal: false,
    dealPrice: null,
  },
  {
    id: 16,
    name: "Simple Chain Necklace",
    nameMr: "साधी चेन नेकलेस",
    nameHi: "सादा चेन नेकलेस",
    description: "Lightweight everyday gold-tone chain necklace, perfect for office and casual wear",
    descMr: "हलकी रोजच्या वापराची सोने रंगाची चेन नेकलेस, ऑफिस आणि कॅज्युअल वेअरसाठी परफेक्ट",
    descHi: "हल्की रोज़ाना उपयोग की गोल्ड-टोन चेन नेकलेस, ऑफिस और कैज़ुअल वेयर के लिए परफेक्ट",
    category: "Daily Wear",
    price: "299",
    originalPrice: "449",
    imageUrl: img11,
    isDeal: false,
    dealPrice: null,
  },
  {
    id: 17,
    name: "Daily Wear Bracelet",
    nameMr: "डेली वेअर ब्रेसलेट",
    nameHi: "डेली वेयर ब्रेसलेट",
    description: "Thin gold-plated bracelet with charm, minimalist design for everyday elegance",
    descMr: "चार्मसह पातळ सोने रंगाचे ब्रेसलेट, रोजच्या सौंदर्यासाठी मिनिमलिस्ट डिझाईन",
    descHi: "चार्म के साथ पतला गोल्ड-प्लेटेड ब्रेसलेट, रोज़ाना की खूबसूरती के लिए मिनिमलिस्ट डिज़ाइन",
    category: "Daily Wear",
    price: "349",
    originalPrice: "499",
    imageUrl: img9,
    isDeal: false,
    dealPrice: null,
  },
  {
    id: 18,
    name: "Necklace + Earring Combo",
    nameMr: "नेकलेस + कानातले कॉम्बो",
    nameHi: "नेकलेस + इयररिंग्स कॉम्बो",
    description: "Matching necklace and earring combo set in kundan style — great gifting option",
    descMr: "कुंदन स्टाइलमध्ये मॅचिंग नेकलेस आणि कानातले कॉम्बो सेट — भेटवस्तूसाठी उत्तम",
    descHi: "कुंदन स्टाइल में मिलान नेकलेस और इयररिंग्स कॉम्बो सेट — गिफ्टिंग के लिए बढ़िया",
    category: "Combo Sets",
    price: "999",
    originalPrice: "1599",
    imageUrl: img1,
    isDeal: true,
    dealPrice: "999",
  },
  {
    id: 19,
    name: "Full Jewellery Combo Set",
    nameMr: "संपूर्ण ज्वेलरी कॉम्बो सेट",
    nameHi: "पूरा ज्वेलरी कॉम्बो सेट",
    description: "Necklace + Earrings + Bangles + Maang Tikka — complete look for festive occasions",
    descMr: "नेकलेस + कानातले + बांगड्या + मांगटीका — सणासाठी संपूर्ण लूक",
    descHi: "हार + इयररिंग्स + चूड़ियां + मांगटीका — त्योहारों के लिए पूरा लुक",
    category: "Combo Sets",
    price: "1799",
    originalPrice: "2799",
    imageUrl: img9,
    isDeal: false,
    dealPrice: null,
  },
  {
    id: 20,
    name: "Maang Tikka + Earring Set",
    nameMr: "मांगटीका + कानातले सेट",
    nameHi: "मांगटीका + इयररिंग्स सेट",
    description: "Elegant maang tikka with matching jhumka earrings in gold-plated finish",
    descMr: "मॅचिंग झुमका कानातल्यांसह सोने रंगाच्या फिनिशमध्ये सुंदर मांगटीका",
    descHi: "मिलान वाले झुमका इयररिंग्स के साथ गोल्ड-प्लेटेड फिनिश में एलीगेंट मांगटीका",
    category: "Combo Sets",
    price: "649",
    originalPrice: "999",
    imageUrl: img2,
    isDeal: false,
    dealPrice: null,
  },
];

export default function Products() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("All Categories");
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get("category");
    if (cat && CATEGORIES.includes(cat)) {
      setActiveCategory(cat);
    } else {
      setActiveCategory("All Categories");
    }
  }, [location.search]);

  const handleCategorySelect = (cat: string) => {
    setActiveCategory(cat);
    setSidebarOpen(false);
    if (cat === "All Categories") {
      navigate("/products");
    } else {
      navigate(`/products?category=${encodeURIComponent(cat)}`);
    }
  };

  const filtered = JEWELLERY_PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "All Categories" || p.category === activeCategory;
    const matchSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleWhatsApp = () => {
    const msg = encodeURIComponent("नमस्ते! मला Mrugaya Jewellery बद्दल अधिक माहिती हवी आहे.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] pt-24 pb-16">
      {/* Page Header */}
      <div className="bg-gradient-to-b from-[#1a1200] to-[#0F0F0F] border-b border-[#D4AF37]/15 py-10 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-xs font-medium text-[#D4AF37] tracking-widest uppercase">{t.products.badge}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-3">
            {t.products.title} <span className="text-[#D4AF37]">{t.products.titleGold}</span>
          </h1>
          <p className="text-[#F5E6C8]/55 text-base max-w-xl mx-auto">
            {t.products.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Bar */}
        <div className="relative mb-8 max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]/60" />
          <input
            type="text"
            placeholder={t.products.search}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-[#1a1a1a] border border-[#D4AF37]/20 rounded-xl text-white placeholder-[#F5E6C8]/30 focus:outline-none focus:border-[#D4AF37]/50 text-sm transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F5E6C8]/40 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Mobile Filter Button */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="md:hidden flex items-center gap-2 mb-6 px-4 py-2.5 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-sm font-medium"
        >
          <SlidersHorizontal className="w-4 h-4" />
          {t.products.filterBtn}: {activeCategory}
        </button>

        <div className="flex gap-8">
          {/* LEFT SIDEBAR — Desktop */}
          <aside className="hidden md:block w-56 flex-shrink-0">
            <div className="sticky top-28 bg-[#111] rounded-2xl border border-[#D4AF37]/15 overflow-hidden">
              <div className="px-4 py-4 border-b border-[#D4AF37]/15">
                <h3 className="text-xs font-semibold text-[#D4AF37] tracking-widest uppercase">{t.products.categoriesTitle}</h3>
              </div>
              <nav className="py-2">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  const count =
                    cat === "All Categories"
                      ? JEWELLERY_PRODUCTS.length
                      : JEWELLERY_PRODUCTS.filter((p) => p.category === cat).length;
                  const displayCat = (t.categoryNames as any)[cat] ?? cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => handleCategorySelect(cat)}
                      className={`w-full flex items-center justify-between px-4 py-3 text-sm transition-all duration-200 group ${
                        isActive
                          ? "bg-[#D4AF37]/15 text-[#D4AF37] border-r-2 border-[#D4AF37]"
                          : "text-[#F5E6C8]/60 hover:text-[#F5E6C8] hover:bg-white/4"
                      }`}
                    >
                      <span className="font-medium">{displayCat}</span>
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full ${
                          isActive
                            ? "bg-[#D4AF37]/30 text-[#D4AF37]"
                            : "bg-white/8 text-[#F5E6C8]/40 group-hover:bg-white/12"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </nav>

              {/* WhatsApp CTA in Sidebar */}
              <div className="p-4 border-t border-[#D4AF37]/15">
                <button
                  onClick={handleWhatsApp}
                  className="w-full flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#b8941f] text-[#0F0F0F] font-semibold text-xs py-2.5 rounded-xl transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  {t.products.orderViaWhatsapp}
                </button>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="flex-1 min-w-0">
            {/* Active filter pill + count */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                {activeCategory !== "All Categories" && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#D4AF37] text-xs font-medium">
                    {activeCategory}
                    <button onClick={() => handleCategorySelect("All Categories")}>
                      <X className="w-3.5 h-3.5 ml-1 hover:text-white" />
                    </button>
                  </div>
                )}
              </div>
              <span className="text-[#F5E6C8]/40 text-sm">
                {filtered.length} {filtered.length === 1 ? t.products.item : t.products.items}
              </span>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-6">
                  <Search className="w-8 h-8 text-[#D4AF37]/50" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-white mb-2">{t.products.noProducts}</h3>
                <p className="text-[#F5E6C8]/40 text-sm mb-6">{t.products.noProductsHint}</p>
                <button
                  onClick={() => { setSearch(""); handleCategorySelect("All Categories"); }}
                  className="px-6 py-2.5 rounded-full border border-[#D4AF37]/40 text-[#D4AF37] text-sm hover:bg-[#D4AF37]/10 transition-colors"
                >
                  {t.products.clearFilters}
                </button>
              </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 md:gap-6"
              >
                <AnimatePresence>
                  {filtered.map((product, i) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: i * 0.04 }}
                    >
                      <ProductCard product={product as any} showDealBadge={true} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 z-40 md:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.28 }}
              className="fixed left-0 top-0 h-full w-72 bg-[#111] z-50 md:hidden overflow-y-auto"
            >
              <div className="flex items-center justify-between p-5 border-b border-[#D4AF37]/15">
                <h3 className="text-sm font-semibold text-[#D4AF37] tracking-widest uppercase">{t.products.categoriesTitle}</h3>
                <button onClick={() => setSidebarOpen(false)} className="text-[#F5E6C8]/50 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="py-2">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat;
                  const count =
                    cat === "All Categories"
                      ? JEWELLERY_PRODUCTS.length
                      : JEWELLERY_PRODUCTS.filter((p) => p.category === cat).length;
                  const displayCatMobile = (t.categoryNames as any)[cat] ?? cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => handleCategorySelect(cat)}
                      className={`w-full flex items-center justify-between px-5 py-3.5 text-sm transition-all ${
                        isActive
                          ? "bg-[#D4AF37]/15 text-[#D4AF37] border-l-2 border-[#D4AF37]"
                          : "text-[#F5E6C8]/60 hover:text-[#F5E6C8] hover:bg-white/5"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <ChevronRight className={`w-3.5 h-3.5 ${isActive ? "text-[#D4AF37]" : "text-[#F5E6C8]/30"}`} />
                        <span className="font-medium">{displayCatMobile}</span>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${isActive ? "bg-[#D4AF37]/30 text-[#D4AF37]" : "bg-white/8 text-[#F5E6C8]/40"}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </nav>
              <div className="p-5 border-t border-[#D4AF37]/15">
                <button
                  onClick={() => { handleWhatsApp(); setSidebarOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#b8941f] text-[#0F0F0F] font-semibold text-sm py-3 rounded-xl transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  {t.products.orderViaWhatsapp}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
