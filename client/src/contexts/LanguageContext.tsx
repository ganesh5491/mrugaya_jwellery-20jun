import { createContext, useContext, useState, ReactNode } from "react";

export type Language = "en" | "mr" | "hi";

export const translations = {
  en: {
    // Nav
    nav: {
      home: "Home",
      shop: "Shop",
      collections: "Collections",
      about: "About Us",
      contact: "Contact",
      orderNow: "Order Now",
    },
    // Hero
    hero: {
      slides: [
        {
          subtitle: "New Collection",
          title: "Special Jewellery for Every Special Moment",
          description: "Premium Artificial Jewellery | Elegant Designs | Pan India Delivery",
        },
        {
          subtitle: "Bridal Collection",
          title: "Making Every Wedding Memory Truly Special",
          description: "Exquisite Bridal & Wedding Jewellery | Made for Your Special Day",
        },
        {
          subtitle: "Daily Wear",
          title: "Perfect Jewellery for Everyday Beauty",
          description: "Affordable Daily Wear Jewellery | Stylish & Durable | Fast Delivery",
        },
      ],
      orderBtn: "Order Now",
      viewBtn: "View Collection",
      badge1: "Premium Quality",
      badge2: "Affordable Prices",
      badge3: "Pan India Delivery",
    },
    // Featured Collection
    featured: {
      badge: "Our Collections",
      title: "Featured",
      titleGold: "Categories",
      subtitle: "Perfect jewellery for every occasion — choose from our collection",
      orderBtn: "Order",
      viewAll: "View All",
      allProducts: "View All Products",
      categories: [
        { name: "Necklaces", marathi: "Necklaces", desc: "Traditional to modern — elegant pieces for every occasion" },
        { name: "Mangalsutra", marathi: "Mangalsutra", desc: "Timeless designs crafted with love and tradition" },
        { name: "Earrings", marathi: "Earrings", desc: "From studs to jhumkas — perfect for every look" },
        { name: "Nath", marathi: "Nath", desc: "Bridal & traditional nose rings with exquisite craftsmanship" },
        { name: "Bangles", marathi: "Bangles", desc: "Colourful and classic bangles for everyday charm" },
        { name: "Bridal Collection", marathi: "Bridal", desc: "Complete bridal sets for your most special day" },
      ],
    },
    // Why Choose Us
    why: {
      badge: "Why Choose Us",
      title: "Why Choose",
      titleGold: "Mrugaya Jewellery?",
      subtitle: "Quality, beauty and trust — that is our promise",
      contactText: "Contact us on WhatsApp or Instagram to place your order",
      orderBtn: "Order Now",
      features: [
        { title: "Premium Quality", description: "Every piece is made with high-quality materials — durable and beautiful.", statLabel: "Quality Assured" },
        { title: "Affordable Prices", description: "High-end looking jewellery available at very affordable prices.", statLabel: "Starting From" },
        { title: "Trusted by 1000+", description: "Thousands of customers trust us. Join our family today!", statLabel: "Happy Customers" },
        { title: "Pan India Delivery", description: "Fast and safe delivery to every corner of India.", statLabel: "Days Delivery" },
        { title: "Secure Ordering", description: "Order easily and securely via WhatsApp. No complications.", statLabel: "Secure Process" },
        { title: "Trending Designs", description: "Jewellery designed as per the latest trends to make you stand out.", statLabel: "Unique Designs" },
      ],
    },
    // About
    about: {
      badge: "Our Story",
      title: "About",
      titleGold: "Mrugaya Jewellery",
      para1: "At Mrugaya Jewellery, we bring you attractive, high-quality and trending jewellery collections. Every design is chosen to enhance your beauty.",
      para2: "Quality, reliability and customer satisfaction are our primary objectives. Order easily via Instagram and WhatsApp and get home delivery.",
      stat1: "Premium Quality",
      stat2: "Satisfied Customers",
      stat3: "Unique Designs",
      contactBtn: "Contact Us",
      happyCustomers: "Happy Customers",
    },
    // Testimonials
    testimonials: {
      badge: "4.9/5 from 1000+ Reviews",
      title: "What Our",
      titleGold: "Customers Say",
      subtitle: "Real stories from our happy customers across India",
    },
    // Instagram
    instagram: {
      badge: "Instagram",
      title: "Follow Us on",
      titleGold: "Instagram",
      followBtn: "Follow on Instagram",
    },
    // Contact
    contact: {
      badge: "Contact Us",
      title: "Get In Touch",
      titleGold: "To Order",
      subtitle: "Contact us on WhatsApp or Instagram to order. We will reply soon!",
      whatsappSub: "Chat, order, ask queries",
      whatsappBtn: "Contact on WhatsApp",
      instagramSub: "DM us, see latest designs",
      instagramBtn: "Follow on Instagram",
      delivery: "Pan India Delivery",
      hours: "Quick Reply | Mon–Sat 9am–8pm",
    },
    // Footer
    footer: {
      tagline: "Premium Artificial Jewellery Collection | Elegant Designs | Pan India Delivery",
      quickLinks: "Quick Links",
      categories: "Categories",
      contactInfo: "Contact Info",
      orderBtn: "Order on WhatsApp",
      copyright: "© 2024 Mrugaya Jewellery. All rights reserved.",
      taglineBottom: "Premium Artificial Jewellery | Pan India Delivery",
      links: ["Home", "Shop", "Collections", "About Us", "Contact"],
    },
    // Category display names
    categoryNames: {
      "All Categories": "All Categories",
      "Necklaces": "Necklaces",
      "Mangalsutra": "Mangalsutra",
      "Earrings": "Earrings",
      "Nath": "Nath",
      "Bangles": "Bangles",
      "Bridal Collection": "Bridal Collection",
      "Daily Wear": "Daily Wear",
      "Combo Sets": "Combo Sets",
    },
    // Products Page
    products: {
      badge: "Mrugaya Jewellery",
      title: "Our",
      titleGold: "Collection",
      subtitle: "Special jewellery for every occasion — handmade, premium quality",
      search: "Search jewellery...",
      filterBtn: "Filter",
      categoriesTitle: "Categories",
      orderViaWhatsapp: "Order via WhatsApp",
      items: "items",
      item: "item",
      noProducts: "No products found",
      noProductsHint: "Try a different category or search term",
      clearFilters: "Clear Filters",
    },
    // Product Card
    card: {
      orderBtn: "Order Now",
    },
    // Floating Chat
    floatingChat: {
      greeting: "Hello! 👋",
      message: "Welcome to Mrugaya Jewellery! How can I help you?",
      orderBtn: "Order Jewellery",
      viewBtn: "View Collection",
    },
  },

  mr: {
    nav: {
      home: "होम",
      shop: "शॉप",
      collections: "कलेक्शन",
      about: "आमच्याबद्दल",
      contact: "संपर्क",
      orderNow: "ऑर्डर करा",
    },
    hero: {
      slides: [
        {
          subtitle: "नवीन कलेक्शन",
          title: "तुमच्या प्रत्येक खास क्षणासाठी खास दागिने",
          description: "प्रीमियम कृत्रिम ज्वेलरी | सुंदर डिझाईन | संपूर्ण भारत डिलिव्हरी",
        },
        {
          subtitle: "ब्राइडल कलेक्शन",
          title: "लग्नाच्या प्रत्येक आठवणीला खास बनवणारी साथ",
          description: "अप्रतिम ब्राइडल ज्वेलरी | तुमच्या खास दिवसासाठी",
        },
        {
          subtitle: "डेली वेअर",
          title: "रोजच्या सौंदर्यासाठी परफेक्ट ज्वेलरी",
          description: "किफायतशीर डेली वेअर ज्वेलरी | स्टायलिश आणि टिकाऊ | जलद डिलिव्हरी",
        },
      ],
      orderBtn: "ऑर्डर करा",
      viewBtn: "Collection पहा",
      badge1: "प्रीमियम क्वालिटी",
      badge2: "किफायतशीर किंमती",
      badge3: "पॅन इंडिया डिलिव्हरी",
    },
    featured: {
      badge: "आमचे संग्रह",
      title: "फीचर्ड",
      titleGold: "कॅटेगरी",
      subtitle: "प्रत्येक प्रसंगासाठी परफेक्ट ज्वेलरी — आमच्या संग्रहातून निवडा",
      orderBtn: "ऑर्डर करा",
      viewAll: "सर्व पहा",
      allProducts: "सर्व Products पहा",
      categories: [
        { name: "Necklaces", marathi: "नेकलेस", desc: "पारंपारिक ते आधुनिक — प्रत्येक प्रसंगासाठी सुंदर दागिने" },
        { name: "Mangalsutra", marathi: "मंगळसूत्र", desc: "प्रेम आणि परंपरेने बनवलेले कालातीत डिझाईन" },
        { name: "Earrings", marathi: "कानातले", desc: "स्टड ते झुमका — प्रत्येक लूकसाठी परफेक्ट" },
        { name: "Nath", marathi: "नथ", desc: "अप्रतिम कारागिरीसह ब्राइडल आणि पारंपारिक नथ" },
        { name: "Bangles", marathi: "बांगड्या", desc: "रोजच्या आकर्षणासाठी रंगीबेरंगी आणि क्लासिक बांगड्या" },
        { name: "Bridal Collection", marathi: "ब्राइडल कलेक्शन", desc: "तुमच्या सर्वात खास दिवसासाठी संपूर्ण ब्राइडल सेट" },
      ],
    },
    why: {
      badge: "का निवडावे",
      title: "मृगया ज्वेलरी",
      titleGold: "का निवडावी?",
      subtitle: "गुणवत्ता, सौंदर्य आणि विश्वासार्हता — हे आमचे वचन आहे",
      contactText: "ऑर्डरसाठी आम्हाला WhatsApp किंवा Instagram वर संपर्क करा",
      orderBtn: "आत्ताच ऑर्डर करा",
      features: [
        { title: "प्रीमियम क्वालिटी", description: "दर्जेदार साहित्य वापरून बनवलेली प्रत्येक ज्वेलरी टिकाऊ आणि आकर्षक आहे.", statLabel: "गुणवत्ता हमी" },
        { title: "किफायतशीर किंमती", description: "High-end दिसणाऱ्या ज्वेलरी अत्यंत किफायतशीर किंमतीत उपलब्ध.", statLabel: "सुरुवात" },
        { title: "१०००+ ग्राहकांचा विश्वास", description: "हजारो ग्राहकांनी आमच्यावर विश्वास ठेवला आहे. आपणही आमच्या कुटुंबात सामील व्हा.", statLabel: "खूश ग्राहक" },
        { title: "पॅन इंडिया डिलिव्हरी", description: "भारताच्या कानाकोपऱ्यात जलद आणि सुरक्षित डिलिव्हरी दिली जाते.", statLabel: "दिवस डिलिव्हरी" },
        { title: "सुरक्षित ऑर्डर", description: "WhatsApp द्वारे सहज आणि सुरक्षित ऑर्डर करा. कोणतीही गुंतागुंत नाही.", statLabel: "सुरक्षित प्रक्रिया" },
        { title: "ट्रेंडिंग डिझाईन", description: "नवीनतम ट्रेंडनुसार डिझाईन केलेली ज्वेलरी जी तुम्हाला वेगळी बनवते.", statLabel: "अनन्य डिझाईन" },
      ],
    },
    about: {
      badge: "आमची कहाणी",
      title: "मृगया ज्वेलरी",
      titleGold: "बद्दल",
      para1: "मृगया ज्वेलरीमध्ये आम्ही तुमच्यासाठी आकर्षक, दर्जेदार आणि ट्रेंडिंग ज्वेलरी कलेक्शन घेऊन आलो आहोत. प्रत्येक डिझाईन तुमच्या सौंदर्याला अधिक खुलवण्यासाठी निवडले जाते.",
      para2: "गुणवत्ता, विश्वासार्हता आणि ग्राहकांचे समाधान हे आमचे मुख्य उद्दिष्ट आहे. Instagram आणि WhatsApp द्वारे सहज ऑर्डर करा आणि घरपोच डिलिव्हरी मिळवा.",
      stat1: "प्रीमियम क्वालिटी",
      stat2: "समाधानी ग्राहक",
      stat3: "अनन्य डिझाईन",
      contactBtn: "आमच्याशी संपर्क करा",
      happyCustomers: "खूश ग्राहक",
    },
    testimonials: {
      badge: "१०००+ Reviews मधून ४.९/५",
      title: "आमच्या",
      titleGold: "ग्राहकांचे अनुभव",
      subtitle: "भारतभरातील आमच्या खूश ग्राहकांच्या खऱ्या कहाण्या",
    },
    instagram: {
      badge: "Instagram",
      title: "आम्हाला Instagram वर",
      titleGold: "Follow करा",
      followBtn: "Instagram Follow करा",
    },
    contact: {
      badge: "संपर्क करा",
      title: "ऑर्डर करण्यासाठी",
      titleGold: "संपर्क करा",
      subtitle: "ऑर्डरसाठी आम्हाला WhatsApp किंवा Instagram वर संपर्क करा. आम्ही लवकरच reply करू!",
      whatsappSub: "Chat करा, ऑर्डर करा, queries विचारा",
      whatsappBtn: "WhatsApp वर संपर्क करा",
      instagramSub: "DM करा, latest designs पहा",
      instagramBtn: "Instagram वर Follow करा",
      delivery: "पॅन इंडिया डिलिव्हरी",
      hours: "लवकर Reply | सोम–शनि सकाळी ९ ते रात्री ८",
    },
    footer: {
      tagline: "प्रीमियम कृत्रिम ज्वेलरी कलेक्शन | सुंदर डिझाईन | पॅन इंडिया डिलिव्हरी",
      quickLinks: "त्वरित लिंक",
      categories: "कॅटेगरी",
      contactInfo: "संपर्क माहिती",
      orderBtn: "WhatsApp वर ऑर्डर करा",
      copyright: "© २०२४ मृगया ज्वेलरी. सर्व हक्क राखीव.",
      taglineBottom: "प्रीमियम कृत्रिम ज्वेलरी | पॅन इंडिया डिलिव्हरी",
      links: ["होम", "शॉप", "कलेक्शन", "आमच्याबद्दल", "संपर्क"],
    },
    categoryNames: {
      "All Categories": "सर्व कॅटेगरी",
      "Necklaces": "नेकलेस",
      "Mangalsutra": "मंगळसूत्र",
      "Earrings": "कानातले",
      "Nath": "नथ",
      "Bangles": "बांगड्या",
      "Bridal Collection": "ब्राइडल कलेक्शन",
      "Daily Wear": "डेली वेअर",
      "Combo Sets": "कॉम्बो सेट",
    },
    products: {
      badge: "मृगया ज्वेलरी",
      title: "आमचे",
      titleGold: "कलेक्शन",
      subtitle: "प्रत्येक प्रसंगासाठी खास दागिने — हस्तनिर्मित, उच्च दर्जाचे",
      search: "ज्वेलरी शोधा...",
      filterBtn: "फिल्टर",
      categoriesTitle: "कॅटेगरी",
      orderViaWhatsapp: "WhatsApp वर ऑर्डर करा",
      items: "वस्तू",
      item: "वस्तू",
      noProducts: "कोणतेही उत्पादन आढळले नाही",
      noProductsHint: "वेगळी कॅटेगरी किंवा शोध शब्द वापरून पहा",
      clearFilters: "फिल्टर काढा",
    },
    card: {
      orderBtn: "ऑर्डर करा",
    },
    floatingChat: {
      greeting: "नमस्ते! 👋",
      message: "मृगया ज्वेलरीमध्ये स्वागत आहे! मी तुम्हाला कशी मदत करू?",
      orderBtn: "ज्वेलरी ऑर्डर करा",
      viewBtn: "कलेक्शन पहा",
    },
  },

  hi: {
    nav: {
      home: "होम",
      shop: "शॉप",
      collections: "संग्रह",
      about: "हमारे बारे में",
      contact: "संपर्क",
      orderNow: "अभी ऑर्डर करें",
    },
    hero: {
      slides: [
        {
          subtitle: "नया संग्रह",
          title: "आपके हर खास पल के लिए खास गहने",
          description: "प्रीमियम आर्टिफिशियल ज्वेलरी | एलीगेंट डिज़ाइन | पूरे भारत में डिलीवरी",
        },
        {
          subtitle: "ब्राइडल संग्रह",
          title: "शादी की हर यादगार पल को खास बनाओ",
          description: "बेहतरीन ब्राइडल ज्वेलरी | आपके खास दिन के लिए बनी",
        },
        {
          subtitle: "रोज़ पहनें",
          title: "रोज़ की खूबसूरती के लिए परफेक्ट ज्वेलरी",
          description: "किफायती डेली वेयर ज्वेलरी | स्टाइलिश और टिकाऊ | तेज़ डिलीवरी",
        },
      ],
      orderBtn: "ऑर्डर करें",
      viewBtn: "संग्रह देखें",
      badge1: "प्रीमियम गुणवत्ता",
      badge2: "किफायती कीमतें",
      badge3: "पूरे भारत में डिलीवरी",
    },
    featured: {
      badge: "हमारे संग्रह",
      title: "विशेष",
      titleGold: "श्रेणियां",
      subtitle: "हर मौके के लिए परफेक्ट ज्वेलरी — हमारे संग्रह से चुनें",
      orderBtn: "ऑर्डर करें",
      viewAll: "सब देखें",
      allProducts: "सभी उत्पाद देखें",
      categories: [
        { name: "Necklaces", marathi: "नेकलेस", desc: "पारंपरिक से आधुनिक — हर मौके के लिए खूबसूरत नेकलेस" },
        { name: "Mangalsutra", marathi: "मंगलसूत्र", desc: "प्यार और परंपरा से बने कालातीत डिज़ाइन" },
        { name: "Earrings", marathi: "इयररिंग्स", desc: "स्टड से झुमके — हर लुक के लिए परफेक्ट" },
        { name: "Nath", marathi: "नथ", desc: "बेहतरीन शिल्पकारी के साथ ब्राइडल और पारंपरिक नथ" },
        { name: "Bangles", marathi: "चूड़ियां", desc: "रोज़ के आकर्षण के लिए रंगीन और क्लासिक चूड़ियां" },
        { name: "Bridal Collection", marathi: "ब्राइडल", desc: "आपके सबसे खास दिन के लिए पूरा ब्राइडल सेट" },
      ],
    },
    why: {
      badge: "हमें क्यों चुनें",
      title: "मृगया ज्वेलरी",
      titleGold: "क्यों चुनें?",
      subtitle: "गुणवत्ता, सुंदरता और विश्वास — यही हमारा वादा है",
      contactText: "ऑर्डर के लिए हमें WhatsApp या Instagram पर संपर्क करें",
      orderBtn: "अभी ऑर्डर करें",
      features: [
        { title: "प्रीमियम गुणवत्ता", description: "उच्च गुणवत्ता वाली सामग्री से बनी हर ज्वेलरी टिकाऊ और आकर्षक है।", statLabel: "गुणवत्ता गारंटी" },
        { title: "किफायती कीमतें", description: "हाई-एंड दिखने वाली ज्वेलरी बेहद किफायती कीमतों पर उपलब्ध।", statLabel: "शुरुआत से" },
        { title: "1000+ का भरोसा", description: "हज़ारों ग्राहकों ने हम पर भरोसा किया है। आप भी हमारे परिवार का हिस्सा बनें!", statLabel: "खुश ग्राहक" },
        { title: "पूरे भारत में डिलीवरी", description: "भारत के हर कोने में तेज़ और सुरक्षित डिलीवरी।", statLabel: "दिन में डिलीवरी" },
        { title: "सुरक्षित ऑर्डर", description: "WhatsApp के ज़रिए आसानी से और सुरक्षित ऑर्डर करें। कोई झंझट नहीं।", statLabel: "सुरक्षित प्रक्रिया" },
        { title: "ट्रेंडिंग डिज़ाइन", description: "लेटेस्ट ट्रेंड के अनुसार डिज़ाइन की ज्वेलरी जो आपको अलग बनाए।", statLabel: "अनोखे डिज़ाइन" },
      ],
    },
    about: {
      badge: "हमारी कहानी",
      title: "मृगया ज्वेलरी",
      titleGold: "के बारे में",
      para1: "मृगया ज्वेलरी में हम आपके लिए आकर्षक, उच्च गुणवत्ता और ट्रेंडिंग ज्वेलरी कलेक्शन लेकर आए हैं। हर डिज़ाइन आपकी खूबसूरती को निखारने के लिए चुना गया है।",
      para2: "गुणवत्ता, विश्वसनीयता और ग्राहक संतुष्टि हमारा मुख्य लक्ष्य है। Instagram और WhatsApp के ज़रिए आसानी से ऑर्डर करें और घर पर डिलीवरी पाएं।",
      stat1: "प्रीमियम गुणवत्ता",
      stat2: "संतुष्ट ग्राहक",
      stat3: "अनोखे डिज़ाइन",
      contactBtn: "हमसे संपर्क करें",
      happyCustomers: "खुश ग्राहक",
    },
    testimonials: {
      badge: "1000+ समीक्षाओं में से 4.9/5",
      title: "हमारे",
      titleGold: "ग्राहकों के अनुभव",
      subtitle: "पूरे भारत में हमारे खुश ग्राहकों की असली कहानियां",
    },
    instagram: {
      badge: "Instagram",
      title: "हमें Instagram पर",
      titleGold: "Follow करें",
      followBtn: "Instagram पर Follow करें",
    },
    contact: {
      badge: "हमसे संपर्क करें",
      title: "ऑर्डर करने के लिए",
      titleGold: "संपर्क करें",
      subtitle: "ऑर्डर के लिए हमें WhatsApp या Instagram पर संपर्क करें। हम जल्द reply करेंगे!",
      whatsappSub: "Chat करें, ऑर्डर करें, सवाल पूछें",
      whatsappBtn: "WhatsApp पर संपर्क करें",
      instagramSub: "DM करें, लेटेस्ट डिज़ाइन देखें",
      instagramBtn: "Instagram पर Follow करें",
      delivery: "पूरे भारत में डिलीवरी",
      hours: "जल्द Reply | सोम–शनि सुबह 9 से रात 8",
    },
    footer: {
      tagline: "प्रीमियम आर्टिफिशियल ज्वेलरी | एलीगेंट डिज़ाइन | पूरे भारत में डिलीवरी",
      quickLinks: "त्वरित लिंक",
      categories: "श्रेणियां",
      contactInfo: "संपर्क जानकारी",
      orderBtn: "WhatsApp पर ऑर्डर करें",
      copyright: "© 2024 मृगया ज्वेलरी. सर्वाधिकार सुरक्षित.",
      taglineBottom: "प्रीमियम आर्टिफिशियल ज्वेलरी | पूरे भारत में डिलीवरी",
      links: ["होम", "शॉप", "संग्रह", "हमारे बारे में", "संपर्क"],
    },
    categoryNames: {
      "All Categories": "सभी श्रेणियां",
      "Necklaces": "हार",
      "Mangalsutra": "मंगलसूत्र",
      "Earrings": "इयररिंग्स",
      "Nath": "नथ",
      "Bangles": "चूड़ियां",
      "Bridal Collection": "ब्राइडल संग्रह",
      "Daily Wear": "रोज़ पहनें",
      "Combo Sets": "कॉम्बो सेट",
    },
    products: {
      badge: "मृगया ज्वेलरी",
      title: "हमारा",
      titleGold: "संग्रह",
      subtitle: "हर मौके के लिए खास गहने — हस्तनिर्मित, उच्च गुणवत्ता",
      search: "ज्वेलरी खोजें...",
      filterBtn: "फ़िल्टर",
      categoriesTitle: "श्रेणियां",
      orderViaWhatsapp: "WhatsApp पर ऑर्डर करें",
      items: "आइटम",
      item: "आइटम",
      noProducts: "कोई उत्पाद नहीं मिला",
      noProductsHint: "अलग श्रेणी या खोज शब्द आज़माएं",
      clearFilters: "फ़िल्टर हटाएं",
    },
    card: {
      orderBtn: "ऑर्डर करें",
    },
    floatingChat: {
      greeting: "नमस्ते! 👋",
      message: "मृगया ज्वेलरी में आपका स्वागत है! मैं आपकी कैसे मदद कर सकती हूं?",
      orderBtn: "ज्वेलरी ऑर्डर करें",
      viewBtn: "संग्रह देखें",
    },
  },
};

type TranslationType = typeof translations.en;

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: TranslationType;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");
  const t = translations[lang];
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
