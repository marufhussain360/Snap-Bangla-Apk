// লাইভ হোস্টিংয়ে আপনার আসল APK ডাউনলোড লিংক এখানে বসান
    const APK_DOWNLOAD_URL = "./SnapBangla.apk";

    // বাংলা সংখ্যায় রূপান্তর
    function toBnNum(num) {
      const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
      return String(num).replace(/\d/g, d => bnDigits[d]);
    }

    // সম্পূর্ণ ১৫টি ক্যাটাগরি ও ১৪৪টি ফিচারের সঠিক তালিকা
    const FEATURE_CATEGORIES = [
      {
        id: 1,
        icon: "shield-check",
        title: "১. অ্যাকাউন্ট ও নিরাপত্তা",
        short: "অ্যাকাউন্ট",
        items: [
          "ইমেইল দিয়ে রেজিস্ট্রেশন",
          "ফোন নম্বর দিয়ে রেজিস্ট্রেশন",
          "ইমেইল ও পাসওয়ার্ড দিয়ে লগইন",
          "ইমেইল OTP ভেরিফিকেশন",
          "৪, ৫ ও ৬ ডিজিটের OTP সাপোর্ট",
          "OTP রিসেন্ড টাইমার",
          "পাসওয়ার্ড রিসেট",
          "নতুন পাসওয়ার্ড সেট ও কনফার্ম",
          "অটো সেশন লগইন",
          "স্প্ল্যাশ স্ক্রিন",
          "অ্যাপ আপডেট নোটিফিকেশন"
        ]
      },
      {
        id: 2,
        icon: "flame",
        title: "২. হোম ফিড ও ডেইলি চ্যালেঞ্জ",
        short: "হোম ও চ্যালেঞ্জ",
        items: [
          "হোম ফিড",
          "ডেইলি চ্যালেঞ্জ তৈরি",
          "সকাল, দুপুর ও রাতের চ্যালেঞ্জ",
          "চ্যালেঞ্জ টাইটেল ও ডেসক্রিপশন",
          "চ্যালেঞ্জে ছবি যুক্ত করা",
          "Public ও Only Followers প্রাইভেসি",
          "চ্যালেঞ্জ কার্ড দেখা",
          "চ্যালেঞ্জ ভিউয়ার",
          "টেক্সট পোস্ট তৈরি",
          "কাস্টম ব্যাকগ্রাউন্ডসহ টেক্সট পোস্ট",
          "ছবি পোস্ট তৈরি",
          "ইমেজ ক্রপিং",
          "ভিডিও পোস্ট তৈরি",
          "ভিডিও প্লেয়ার",
          "পোস্ট আপলোড প্রগ্রেস",
          "পোস্ট এডিট",
          "পোস্ট ডিলিট",
          "পোস্টে রিঅ্যাকশন",
          "মাল্টি-রিঅ্যাকশন পিকার",
          "রিঅ্যাকশন লিস্ট",
          "কমেন্ট ও রিপ্লাই",
          "পোস্ট শেয়ার",
          "শেয়ার শিট",
          "ভাসমান ইমোজি অ্যানিমেশন"
        ]
      },
      {
        id: 3,
        icon: "clapperboard",
        title: "৩. রিলস ও ভিডিও",
        short: "রিলস",
        items: [
          "ফুল-স্ক্রিন রিলস ফিড",
          "শর্ট ভিডিও আপলোড",
          "রিলস দেখা",
          "ভিডিও ভিউ কাউন্টার",
          "রিলসে রিঅ্যাকশন",
          "রিলসে কমেন্ট",
          "রিলস শেয়ার"
        ]
      },
      {
        id: 4,
        icon: "message-circle",
        title: "৪. চ্যাট ও মেসেজিং",
        short: "চ্যাট ও কল",
        items: [
          "ব্যক্তিগত ১-অন-১ চ্যাট",
          "গ্রুপ চ্যাট",
          "রিয়েল-টাইম মেসেজিং",
          "মেসেজ এডিট",
          "মেসেজ ডিলিট",
          "আনরিড মেসেজ কাউন্টার",
          "কনভারসেশন লিস্ট",
          "চ্যাট ইউজার ইনফো পেজ",
          "চ্যাট থেকে ইউজারের প্রোফাইল দেখা",
          "চ্যাট থেকে ফলো ও আনফলো",
          "চ্যাট থেকে ব্লক ও আনব্লক",
          "চ্যাট মিউট ও আনমিউট",
          "চ্যাট ওয়ালপেপার পরিবর্তন",
          "চ্যাট ক্লিয়ার",
          "চ্যাট ডিলিট",
          "অডিও কল",
          "ইনকামিং ও আউটগোয়িং কল",
          "কল স্ট্যাটাস দেখা"
        ]
      },
      {
        id: 5,
        icon: "users",
        title: "৫. গ্রুপ ম্যানেজমেন্ট",
        short: "গ্রুপ",
        items: [
          "গ্রুপ তৈরি",
          "গ্রুপের নাম পরিবর্তন",
          "গ্রুপের ছবি পরিবর্তন",
          "গ্রুপের ডেসক্রিপশন পরিবর্তন",
          "গ্রুপ মেম্বার তালিকা",
          "গ্রুপ মেম্বার যুক্ত করা",
          "গ্রুপ মেম্বার রিমুভ করা",
          "একাধিক অ্যাডমিন যুক্ত করা",
          "অ্যাডমিন রিমুভ করা",
          "গ্রুপ ওনার পরিবর্তন",
          "গ্রুপ মিউট",
          "গ্রুপ চ্যাট ওয়ালপেপার পরিবর্তন",
          "গ্রুপ চ্যাট ক্লিয়ার",
          "গ্রুপ ডিলিট"
        ]
      },
      {
        id: 6,
        icon: "user-circle",
        title: "৬. ইউজার প্রোফাইল",
        short: "প্রোফাইল",
        items: [
          "নিজের প্রোফাইল দেখা",
          "প্রোফাইল এডিট",
          "প্রোফাইল ছবি পরিবর্তন",
          "কভার ছবি পরিবর্তন",
          "ছবি ক্রপিং",
          "বায়ো পরিবর্তন",
          "ব্যক্তিগত তথ্য পরিবর্তন",
          "ফলো ও আনফলো",
          "ফলোয়ার সংখ্যা দেখা",
          "ফলোয়িং সংখ্যা দেখা",
          "ইউজারের পোস্ট দেখা",
          "ভেরিফায়েড ব্যাজ প্রদর্শন",
          "প্রোফাইল QR কোড",
          "QR প্রোফাইল কার্ড",
          "প্রোফাইল শেয়ার"
        ]
      },
      {
        id: 7,
        icon: "search",
        title: "৭. বন্ধু, সার্চ ও পেজ",
        short: "বন্ধু ও পেজ",
        items: [
          "নতুন বন্ধু খোঁজা",
          "ফলোয়ার তালিকা",
          "ফলোয়িং তালিকা",
          "গ্লোবাল সার্চ",
          "ইউজার সার্চ",
          "পেজ তৈরি",
          "পেজের তালিকা দেখা",
          "পেজ ফলো ও আনফলো",
          "পেজের কনটেন্ট দেখা"
        ]
      },
      {
        id: 8,
        icon: "sliders-horizontal",
        title: "৮. সোশ্যাল টুলস",
        short: "সোশ্যাল টুলস",
        items: [
          "Saved Posts",
          "History",
          "ফুল-ইমেজ ভিউয়ার",
          "নোটিফিকেশন সেন্টার",
          "নোটিফিকেশন দেখা",
          "বাংলা ভাষা নির্বাচন",
          "ইংরেজি ভাষা নির্বাচন",
          "লাইভ ভাষা পরিবর্তন",
          "লাইট মোড",
          "ডার্ক মোড"
        ]
      },
      {
        id: 9,
        icon: "bar-chart-3",
        title: "৯. ক্রিয়েটর ড্যাশবোর্ড ও মনিটাইজেশন",
        short: "ক্রিয়েটর",
        items: [
          "ক্রিয়েটর ড্যাশবোর্ড",
          "পোস্ট ভিউ অ্যানালিটিক্স",
          "লাইক অ্যানালিটিক্স",
          "কমেন্ট অ্যানালিটিক্স",
          "শেয়ার অ্যানালিটিক্স",
          "২৪ ঘণ্টার রিপোর্ট",
          "লাইফটাইম রিপোর্ট",
          "মনিটাইজেশন আবেদন",
          "আবেদনের অবস্থা দেখা"
        ]
      },
      {
        id: 10,
        icon: "wallet",
        title: "১০. ডিজিটাল ওয়ালেট",
        short: "ওয়ালেট",
        items: [
          "ওয়ালেট ব্যালেন্স দেখা",
          "ডিপোজিট",
          "ডিপোজিট মেথড নির্বাচন",
          "ডিপোজিট রিকোয়েস্ট",
          "উইথড্র",
          "পেমেন্ট মেথড নির্বাচন",
          "উইথড্র রিকোয়েস্ট"
        ]
      },
      {
        id: 11,
        icon: "badge-check",
        title: "১১. ভেরিফিকেশন",
        short: "ভেরিফিকেশন",
        items: [
          "Orange Tick ভেরিফিকেশন",
          "ভেরিফিকেশন প্যাকেজ দেখা",
          "ভেরিফিকেশন আবেদন",
          "আবেদনের অবস্থা দেখা"
        ]
      },
      {
        id: 12,
        icon: "shopping-bag",
        title: "১২. মার্কেটপ্লেস",
        short: "মার্কেটপ্লেস",
        items: [
          "মার্কেটপ্লেস ব্রাউজ",
          "পণ্যের তালিকা দেখা",
          "নতুন পণ্য পোস্ট",
          "নিজের পণ্য ডিলিট"
        ]
      },
      {
        id: 13,
        icon: "handshake",
        title: "১৩. P2P স্কিল শেয়ারিং",
        short: "P2P স্কিল",
        items: [
          "স্কিল পোস্ট করা",
          "সার্ভিস পোস্ট করা",
          "অন্যদের স্কিল খোঁজা",
          "স্কিল ও সার্ভিসের তালিকা দেখা",
          "নিজের স্কিল পোস্ট ডিলিট"
        ]
      },
      {
        id: 14,
        icon: "trophy",
        title: "১৪. লিডারবোর্ড",
        short: "লিডারবোর্ড",
        items: [
          "টপ ইউজার তালিকা",
          "টপ ক্রিয়েটর তালিকা",
          "ইউজার র‍্যাংকিং দেখা"
        ]
      },
      {
        id: 15,
        icon: "file-text",
        title: "১৫. লিগ্যাল ও অ্যাপ সেটিংস",
        short: "লিগ্যাল",
        items: [
          "Terms & Conditions",
          "Privacy Policy",
          "অ্যাপ ভার্সন দেখা",
          "অ্যাপ আপডেট নোটিফিকেশন"
        ]
      }
    ];

    // Preview tabs data
    const PREVIEW_DATA = {
      feed: {
        icon: "flame",
        title: "হোম ফিড ও ডেইলি চ্যালেঞ্জ",
        desc: "প্রতিদিন সকাল, দুপুর ও রাতের চ্যালেঞ্জে অংশ নিন। কাস্টম ব্যাকগ্রাউন্ডসহ টেক্সট, ক্রপ করা ছবি বা ভিডিও পোস্ট করুন এবং মাল্টি-রিঅ্যাকশন ও ভাসমান ইমোজি অ্যানিমেশনে ফিডকে প্রাণবন্ত রাখুন।",
        tags: ["ডেইলি চ্যালেঞ্জ", "Public / Only Followers", "মাল্টি-রিঅ্যাকশন পিকার", "ভাসমান ইমোজি"]
      },
      chat: {
        icon: "messages-square",
        title: "রিয়েল-টাইম চ্যাট, গ্রুপ ও অডিও কল",
        desc: "বন্ধুদের সাথে ১-অন-১ চ্যাট বা গ্রুপ তৈরি করুন। মেসেজ এডিট/ডিলিট, চ্যাট ওয়ালপেপার পরিবর্তন, একাধিক অ্যাডমিন ম্যানেজমেন্ট এবং ইনকামিং ও আউটগোয়িং অডিও কল—সব এক জায়গায়।",
        tags: ["রিয়েল-টাইম মেসেজিং", "অডিও কল", "গ্রুপ অ্যাডমিন", "কাস্টম ওয়ালপেপার"]
      },
      creator: {
        icon: "wallet",
        title: "ক্রিয়েটর ড্যাশবোর্ড ও ডিজিটাল ওয়ালেট",
        desc: "পোস্ট ভিউ, লাইক, কমেন্ট ও শেয়ার অ্যানালিটিক্সসহ ২৪ ঘণ্টা ও লাইফটাইম রিপোর্ট দেখুন। মনিটাইজেশন আবেদন করুন এবং ডিজিটাল ওয়ালেটে ডিপোজিট ও উইথড্র রিকোয়েস্ট পরিচালনা করুন।",
        tags: ["২৪ ঘণ্টার রিপোর্ট", "মনিটাইজেশন আবেদন", "ডিপোজিট রিকোয়েস্ট", "উইথড্র রিকোয়েস্ট"]
      },
      profile: {
        icon: "qr-code",
        title: "প্রোফাইল, QR কার্ড ও Orange Tick",
        desc: "প্রোফাইল ও কভার ছবি ক্রপিং, বায়ো ও ব্যক্তিগত তথ্য আপডেট, ভেরিফায়েড Orange Tick ব্যাজ এবং সহজে শেয়ার করার জন্য ব্যক্তিগত QR প্রোফাইল কার্ড তৈরি করুন।",
        tags: ["প্রোফাইল QR কোড", "QR প্রোফাইল কার্ড", "Orange Tick ব্যাজ", "Saved Posts"]
      }
    };

    // Translations (Bangla / English live toggle for key UI chrome)
    const I18N = {
      bn: {
        nav_home: "হোম",
        nav_highlights: "মূল সুবিধা",
        nav_preview: "অ্যাপ প্রিভিউ",
        nav_features: "সকল ফিচার (১৪৪)",
        nav_creator: "ক্রিয়েটর ও ওয়ালেট",
        nav_download: "ডাউনলোড",
        btn_download_short: "ডাউনলোড",
        hero_badge: "নতুন প্রজন্মের বাংলাদেশী সোশ্যাল মিডিয়া প্ল্যাটফর্ম",
        hero_title_1: "সোশ্যাল মিডিয়ার নতুন অভিজ্ঞতা",
        hero_title_2: " অ্যাপে!",
        hero_desc: "ডেইলি চ্যালেঞ্জ, ফুল-স্ক্রিন রিলস, রিয়েল-টাইম চ্যাট ও অডিও কল, ক্রিয়েটর মনিটাইজেশন, ডিজিটাল ওয়ালেট, মার্কেটপ্লেস এবং P2P স্কিল শেয়ারিং—সবকিছু এক আধুনিক ও নিরাপদ অ্যাপে।",
        cta_download: "অ্যান্ড্রয়েড অ্যাপ ডাউনলোড",
        cta_explore: "সকল ফিচার দেখুন (১৪৪)",
        stat_1: "সক্রিয় ফিচার",
        stat_2: "স্মার্ট ক্যাটাগরি",
        stat_3: "বাংলা ও ইংরেজি",
        stat_4: "লাইট ও ডার্ক",
        float_1_title: "ডেইলি চ্যালেঞ্জ",
        float_1_sub: "সকাল, দুপুর ও রাত",
        float_2_sub: "ভেরিফায়েড প্রোফাইল",
        float_3_title: "ডিজিটাল ওয়ালেট",
        float_3_sub: "ডিপোজিট ও উইথড্র",
        hl_badge: "কেন Snap Bangla বেছে নেবেন?",
        hl_title: "একটি অ্যাপেই সোশ্যাল, এন্টারটেইনমেন্ট ও আয়",
        hl_sub: "দৈনন্দিন যোগাযোগ থেকে শুরু করে ক্রিয়েটর মনিটাইজেশন, কেনাবেচা এবং স্কিল শেয়ারিং—সবই সাজানো সহজ ও দ্রুত অভিজ্ঞতায়।"
      },
      en: {
        nav_home: "Home",
        nav_highlights: "Highlights",
        nav_preview: "App Preview",
        nav_features: "All Features (144)",
        nav_creator: "Creator & Wallet",
        nav_download: "Download",
        btn_download_short: "Download",
        hero_badge: "Next-Generation Bangladeshi Social Media Platform",
        hero_title_1: "Experience Social Media Anew on",
        hero_title_2: "!",
        hero_desc: "Daily Challenges, full-screen Reels, real-time chat & audio calls, creator monetization, digital wallet, marketplace, and P2P skill sharing—all in one bright, secure app.",
        cta_download: "Download Android App",
        cta_explore: "Explore All Features (144)",
        stat_1: "App Features",
        stat_2: "Categories",
        stat_3: "BN & EN Live",
        stat_4: "Light & Dark",
        float_1_title: "Daily Challenge",
        float_1_sub: "Morning, Noon & Night",
        float_2_sub: "Verified Profile",
        float_3_title: "Digital Wallet",
        float_3_sub: "Deposit & Withdraw",
        hl_badge: "Why Choose Snap Bangla?",
        hl_title: "Social, Entertainment & Earning in One App",
        hl_sub: "From daily conversations to creator analytics, marketplace trading, and P2P skill sharing—designed for speed and simplicity."
      }
    };

    // State
    let currentLang = "bn";
    let activeCategory = "all";
    let searchQuery = "";
    let allExpanded = true;
    const expandedSet = new Set(FEATURE_CATEGORIES.map(c => c.id));

    // Toast Helper
    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById("toast");
      document.getElementById("toastText").textContent = msg;
      el.classList.remove("opacity-0", "translate-y-4");
      el.classList.add("opacity-100", "translate-y-0");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        el.classList.add("opacity-0", "translate-y-4");
        el.classList.remove("opacity-100", "translate-y-0");
      }, 2800);
    }

    // Theme Toggle
    function initTheme() {
      let saved = null;
      try { saved = localStorage.getItem("snap_theme"); } catch (e) {}
      if (saved === "dark") {
        document.documentElement.classList.add("dark");
      }
      syncThemeIcon();
    }

    function syncThemeIcon() {
      const isDark = document.documentElement.classList.contains("dark");
      document.getElementById("themeIconMoon").classList.toggle("hidden", isDark);
      document.getElementById("themeIconSun").classList.toggle("hidden", !isDark);
    }

    document.getElementById("themeToggle").addEventListener("click", () => {
      document.documentElement.classList.toggle("dark");
      const isDark = document.documentElement.classList.contains("dark");
      try { localStorage.setItem("snap_theme", isDark ? "dark" : "light"); } catch (e) {}
      syncThemeIcon();
      showToast(isDark ? "ডার্ক মোড চালু হয়েছে" : "লাইট মোড চালু হয়েছে");
    });

    // Language Toggle
    document.getElementById("langToggle").addEventListener("click", () => {
      currentLang = currentLang === "bn" ? "en" : "bn";
      document.getElementById("langLabel").textContent = currentLang === "bn" ? "EN" : "বাংলা";
      const dict = I18N[currentLang];
      document.querySelectorAll("[data-i18n]").forEach(node => {
        const key = node.getAttribute("data-i18n");
        if (dict[key] !== undefined) node.textContent = dict[key];
      });
      showToast(currentLang === "bn" ? "ভাষা: বাংলা চালু হয়েছে" : "Language switched to English");
    });

    // Mobile Menu
    const mobilePanel = document.getElementById("mobileMenuPanel");
    const mobileBackdrop = document.getElementById("mobileMenuBackdrop");

    function openMobileMenu() {
      mobileBackdrop.classList.remove("hidden");
      requestAnimationFrame(() => {
        mobileBackdrop.classList.remove("opacity-0");
        mobilePanel.classList.remove("translate-x-full");
      });
    }

    function closeMobileMenu() {
      mobileBackdrop.classList.add("opacity-0");
      mobilePanel.classList.add("translate-x-full");
      setTimeout(() => mobileBackdrop.classList.add("hidden"), 220);
    }

    document.getElementById("mobileMenuBtn").addEventListener("click", openMobileMenu);
    document.getElementById("mobileMenuClose").addEventListener("click", closeMobileMenu);
    mobileBackdrop.addEventListener("click", closeMobileMenu);
    document.querySelectorAll(".mobile-nav-link").forEach(a => a.addEventListener("click", closeMobileMenu));

    // Preview Tabs
    function renderPreview(key) {
      const data = PREVIEW_DATA[key];
      const box = document.getElementById("previewContent");
      box.classList.remove("fade-in");
      void box.offsetWidth;
      box.innerHTML = `
        <div class="flex items-start gap-3.5 mb-3">
          <div class="w-11 h-11 rounded-2xl brand-gradient-bg text-white flex items-center justify-center shrink-0 shadow">
            <i data-lucide="${data.icon}" class="w-5 h-5"></i>
          </div>
          <div>
            <h3 class="text-lg font-extrabold mb-1">${data.title}</h3>
            <p class="text-sm text-[var(--text-secondary)] leading-relaxed">${data.desc}</p>
          </div>
        </div>
        <div class="flex flex-wrap gap-2 pt-2">
          ${data.tags.map(t => `
            <span class="px-3 py-1 rounded-full text-xs font-semibold bg-amber-100/80 dark:bg-amber-500/15 text-amber-900 dark:text-amber-200 border border-amber-300/50 dark:border-amber-500/25">
              ${t}
            </span>
          `).join("")}
        </div>
      `;
      box.classList.add("fade-in");
      lucide.createIcons();
    }

    document.querySelectorAll(".preview-tab").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".preview-tab").forEach(b => {
          b.classList.remove("pill-active", "font-bold");
          b.classList.add("font-semibold");
        });
        btn.classList.add("pill-active", "font-bold");
        renderPreview(btn.getAttribute("data-preview"));
      });
    });

    // Creator Report Toggle
    const REPORT_METRICS = {
      "24h": {
        sub: "২৪ ঘণ্টার রিপোর্টে যে অ্যানালিটিক্স ক্যাটাগরিগুলো দেখানো হয়:",
        bars: [
          { label: "পোস্ট ভিউ অ্যানালিটিক্স", width: 88, color: "from-orange-500 to-amber-400" },
          { label: "লাইক অ্যানালিটিক্স", width: 72, color: "from-amber-500 to-yellow-400" },
          { label: "কমেন্ট অ্যানালিটিক্স", width: 54, color: "from-emerald-500 to-teal-400" },
          { label: "শেয়ার অ্যানালিটিক্স", width: 42, color: "from-sky-500 to-blue-400" }
        ]
      },
      life: {
        sub: "লাইফটাইম রিপোর্টে আপনার মোট গ্রোথ ও এনগেজমেন্ট ট্র্যাকিং:",
        bars: [
          { label: "মোট পোস্ট ভিউ অ্যানালিটিক্স", width: 96, color: "from-orange-500 to-amber-400" },
          { label: "মোট লাইক অ্যানালিটিক্স", width: 84, color: "from-amber-500 to-yellow-400" },
          { label: "মোট কমেন্ট অ্যানালিটিক্স", width: 68, color: "from-emerald-500 to-teal-400" },
          { label: "মোট শেয়ার অ্যানালিটিক্স", width: 58, color: "from-sky-500 to-blue-400" }
        ]
      }
    };

    function renderReport(mode) {
      const data = REPORT_METRICS[mode];
      document.getElementById("reportSubtitle").textContent = data.sub;
      document.getElementById("reportBars").innerHTML = data.bars.map(b => `
        <div>
          <div class="flex justify-between text-xs font-semibold mb-1.5">
            <span>${b.label}</span>
            <span class="text-amber-700 dark:text-amber-300">সক্রিয়</span>
          </div>
          <div class="h-2.5 w-full rounded-full bg-amber-100/80 dark:bg-[#2B2418] overflow-hidden">
            <div class="h-full rounded-full bg-gradient-to-r ${b.color} transition-all duration-500" style="width:${b.width}%"></div>
          </div>
        </div>
      `).join("");
    }

    document.getElementById("report24hBtn").addEventListener("click", (e) => {
      e.target.classList.add("pill-active");
      e.target.classList.remove("text-[var(--text-secondary)]");
      document.getElementById("reportLifeBtn").classList.remove("pill-active");
      document.getElementById("reportLifeBtn").classList.add("text-[var(--text-secondary)]");
      renderReport("24h");
    });

    document.getElementById("reportLifeBtn").addEventListener("click", (e) => {
      e.target.classList.add("pill-active");
      e.target.classList.remove("text-[var(--text-secondary)]");
      document.getElementById("report24hBtn").classList.remove("pill-active");
      document.getElementById("report24hBtn").classList.add("text-[var(--text-secondary)]");
      renderReport("life");
    });

    // Category Filter Pills
    function renderCategoryFilters() {
      const total = FEATURE_CATEGORIES.reduce((s, c) => s + c.items.length, 0);
      const bar = document.getElementById("categoryFilterBar");
      const allBtn = `
        <button type="button" data-cat="all" class="cat-pill shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-bold border border-[var(--border-soft)] bg-[var(--bg-card)] transition-all ${activeCategory === 'all' ? 'pill-active' : ''}">
          সব (${toBnNum(total)})
        </button>
      `;
      const catBtns = FEATURE_CATEGORIES.map(c => `
        <button type="button" data-cat="${c.id}" class="cat-pill shrink-0 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold border border-[var(--border-soft)] bg-[var(--bg-card)] hover:border-amber-400 transition-all ${activeCategory === String(c.id) ? 'pill-active' : ''}">
          ${c.short} (${toBnNum(c.items.length)})
        </button>
      `).join("");
      bar.innerHTML = allBtn + catBtns;

      bar.querySelectorAll(".cat-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          activeCategory = btn.getAttribute("data-cat");
          if (activeCategory !== "all") {
            expandedSet.add(Number(activeCategory));
          }
          renderCategoryFilters();
          renderFeatures();
        });
      });
    }

    // Render 144 Features Accordion
    function renderFeatures() {
      const q = searchQuery.trim().toLowerCase();
      const container = document.getElementById("featuresContainer");
      let runningGlobalIndex = 0;

      const filtered = [];
      for (const cat of FEATURE_CATEGORIES) {
        const numberedItems = cat.items.map(name => {
          runningGlobalIndex += 1;
          return { num: runningGlobalIndex, name };
        });

        if (activeCategory !== "all" && String(cat.id) !== activeCategory) continue;

        const matchingItems = q
          ? numberedItems.filter(it => it.name.toLowerCase().includes(q) || cat.title.toLowerCase().includes(q))
          : numberedItems;

        if (matchingItems.length > 0) {
          filtered.push({ ...cat, matchingItems });
        }
      }

      const shownCount = filtered.reduce((sum, c) => sum + c.matchingItems.length, 0);
      document.getElementById("featureCountBadge").textContent = `${toBnNum(shownCount)}টি ফিচার`;

      const emptyState = document.getElementById("emptyFeatureState");
      if (filtered.length === 0) {
        container.innerHTML = "";
        emptyState.classList.remove("hidden");
        return;
      }
      emptyState.classList.add("hidden");

      container.innerHTML = filtered.map(cat => {
        const isOpen = q ? true : expandedSet.has(cat.id);
        return `
          <div class="snap-card rounded-3xl overflow-hidden">
            <button type="button" data-acc-id="${cat.id}" class="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-amber-50/60 dark:hover:bg-amber-500/10 transition-colors">
              <div class="flex items-center gap-3 min-w-0">
                <div class="w-10 h-10 rounded-xl brand-gradient-bg text-white flex items-center justify-center shrink-0 shadow-sm">
                  <i data-lucide="${cat.icon}" class="w-5 h-5"></i>
                </div>
                <div class="min-w-0">
                  <h3 class="font-bold text-sm sm:text-base truncate">${cat.title}</h3>
                  <span class="text-xs text-[var(--text-secondary)]">${toBnNum(cat.matchingItems.length)}টি ফিচার</span>
                </div>
              </div>
              <i data-lucide="chevron-down" class="w-5 h-5 text-amber-600 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}"></i>
            </button>
            <div class="px-5 pb-5 ${isOpen ? 'block' : 'hidden'}">
              <div class="pt-3 border-t border-[var(--border-soft)] grid grid-cols-1 sm:grid-cols-2 gap-2">
                ${cat.matchingItems.map(it => `
                  <div class="flex items-start gap-2.5 p-2 rounded-xl bg-[var(--bg-page)]/90 border border-[var(--border-soft)]/70 text-xs sm:text-[13px] leading-snug">
                    <span class="inline-flex items-center justify-center min-w-[24px] h-5 px-1 rounded-md bg-amber-100 dark:bg-amber-500/20 text-amber-800 dark:text-amber-300 font-bold text-[11px] shrink-0">${toBnNum(it.num)}</span>
                    <span class="pt-0.5">${it.name}</span>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `;
      }).join("");

      container.querySelectorAll("[data-acc-id]").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = Number(btn.getAttribute("data-acc-id"));
          if (expandedSet.has(id)) expandedSet.delete(id);
          else expandedSet.add(id);
          renderFeatures();
        });
      });

      lucide.createIcons();
    }

    // Search Input
    const searchInput = document.getElementById("featureSearch");
    const clearSearchBtn = document.getElementById("clearSearch");

    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      clearSearchBtn.classList.toggle("hidden", !searchQuery);
      renderFeatures();
    });

    clearSearchBtn.addEventListener("click", () => {
      searchQuery = "";
      searchInput.value = "";
      clearSearchBtn.classList.add("hidden");
      renderFeatures();
    });

    document.getElementById("resetSearchBtn").addEventListener("click", () => {
      searchQuery = "";
      activeCategory = "all";
      searchInput.value = "";
      clearSearchBtn.classList.add("hidden");
      renderCategoryFilters();
      renderFeatures();
    });

    document.getElementById("toggleAllBtn").addEventListener("click", () => {
      allExpanded = !allExpanded;
      if (allExpanded) {
        FEATURE_CATEGORIES.forEach(c => expandedSet.add(c.id));
        document.getElementById("toggleAllBtn").textContent = "সব বন্ধ করুন";
      } else {
        expandedSet.clear();
        document.getElementById("toggleAllBtn").textContent = "সব খুলুন";
      }
      renderFeatures();
    });

    // Modals
    function openModal(id) {
      const m = document.getElementById(id);
      m.classList.remove("hidden");
      m.classList.add("flex");
      document.body.style.overflow = "hidden";
    }

    function closeModal(id) {
      const m = document.getElementById(id);
      m.classList.add("hidden");
      m.classList.remove("flex");
      document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-open-download]").forEach(btn => {
      btn.addEventListener("click", () => {
        closeMobileMenu();
        openModal("downloadModal");
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach(btn => {
      btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
    });

    ["downloadModal", "legalModal"].forEach(id => {
      document.getElementById(id).addEventListener("click", (e) => {
        if (e.target.id === id) closeModal(id);
      });
    });

    const apkBtn = document.getElementById("startApkDownloadBtn");
    if (apkBtn) {
      apkBtn.addEventListener("click", () => {
        showToast("SnapBangla.apk ডাউনলোড শুরু হচ্ছে...");
      });
    }

    // Legal Modals
    const LEGAL_CONTENT = {
      terms: {
        title: "Terms & Conditions — Snap Bangla",
        body: `
          <p>Snap Bangla ব্যবহার করার মাধ্যমে আপনি কমিউনিটির নিরাপদ ও সম্মানজনক ব্যবহারবিধি মেনে চলতে সম্মত হচ্ছেন।</p>
          <p>অ্যাকাউন্টের নিরাপত্তা, OTP সুরক্ষা এবং পোস্ট/মার্কেটপ্লেস/P2P স্কিল শেয়ারিং কনটেন্টের দায়িত্ব সংশ্লিষ্ট ব্যবহারকারীর ওপর বর্তাবে।</p>
          <p>নিয়ম ভঙ্গকারী বা ক্ষতিকর কনটেন্ট কোনো পূর্বঘোষণা ছাড়াই অপসারণ বা অ্যাকাউন্ট সীমিত করার অধিকার Snap Bangla সংরক্ষণ করে।</p>
        `
      },
      privacy: {
        title: "Privacy Policy — Snap Bangla",
        body: `
          <p>আপনার ব্যক্তিগত তথ্য (যেমন ইমেইল, ফোন নম্বর, প্রোফাইল ও চ্যাট ডেটা) শুধুমাত্র অ্যাপের সেবা প্রদান ও অ্যাকাউন্ট সুরক্ষার কাজে ব্যবহৃত হয়।</p>
          <p>পোস্ট ও ডেইলি চ্যালেঞ্জে আপনি নিজেই <strong>Public</strong> অথবা <strong>Only Followers</strong> প্রাইভেসি নির্বাচন করতে পারবেন।</p>
          <p>ব্লক/আনব্লক, মিউট, চ্যাট ক্লিয়ার এবং অ্যাকাউন্ট নিয়ন্ত্রণের পূর্ণ সুবিধা অ্যাপের ভেতরেই দেওয়া আছে।</p>
        `
      },
      version: {
        title: "অ্যাপ ভার্সন ও আপডেট তথ্য",
        body: `
          <p><strong>অ্যাপের নাম:</strong> Snap Bangla</p>
          <p><strong>প্ল্যাটফর্ম:</strong> Android</p>
          <p><strong>আপডেট নোটিফিকেশন:</strong> নতুন ভার্সন প্রকাশিত হলে অ্যাপের স্প্ল্যাশ স্ক্রিন ও নোটিফিকেশন সেন্টারে স্বয়ংক্রিয়ভাবে আপডেট বার্তা দেখানো হবে।</p>
          <p><strong>মোট ফিচার:</strong> ১৫টি ক্যাটাগরিতে ১৪৪টি সম্পূর্ণ ফিচার।</p>
        `
      }
    };

    document.querySelectorAll("[data-open-legal]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-open-legal");
        const content = LEGAL_CONTENT[key];
        document.getElementById("legalModalTitle").textContent = content.title;
        document.getElementById("legalModalBody").innerHTML = content.body;
        openModal("legalModal");
      });
    });

    // Copy Share Link
    document.getElementById("copyShareBtn").addEventListener("click", () => {
      const url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => {
          showToast("পেজ লিংক কপি হয়েছে!");
        }).catch(() => fallbackCopy(url));
      } else {
        fallbackCopy(url);
      }
    });

    function fallbackCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); showToast("পেজ লিংক কপি হয়েছে!"); }
      catch (e) { showToast("লিংক কপি করা যায়নি"); }
      document.body.removeChild(ta);
    }

    // Initialize everything on load
    initTheme();
    renderPreview("feed");
    renderReport("24h");
    renderCategoryFilters();
    renderFeatures();
    lucide.createIcons();

    // === 3D Scroll Motion Engine ===
    function initScrollMotion() {
      const progressBar = document.getElementById("scrollProgressBar");
      const heroPhone = document.getElementById("heroPhone3D");

      // Scroll reveal observer with smooth stagger
      const revealNodes = document.querySelectorAll(".reveal, .reveal-left, .reveal-right");
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const idx = Array.from(entry.target.parentElement ? entry.target.parentElement.children : []).indexOf(entry.target);
              const delay = Math.min(Math.max(idx, 0) * 65, 340);
              entry.target.style.transitionDelay = delay + "ms";
              entry.target.classList.add("in-view");
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

        revealNodes.forEach(node => io.observe(node));
      } else {
        revealNodes.forEach(node => node.classList.add("in-view"));
      }

      // Smooth scroll progress + subtle 3D phone parallax on scroll
      let ticking = false;
      function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY || document.documentElement.scrollTop;
          const docHeight = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
          const pct = Math.min(Math.max((scrollTop / docHeight) * 100, 0), 100);
          if (progressBar) progressBar.style.width = pct.toFixed(2) + "%";

          if (heroPhone && scrollTop < 900) {
            const rotY = -8 + (scrollTop / 900) * 12;
            const rotX = 4 - (scrollTop / 900) * 6;
            const shiftY = scrollTop * 0.08;
            heroPhone.style.transform = `rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) translateY(${shiftY.toFixed(1)}px)`;
          }
          ticking = false;
        });
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    initScrollMotion();
