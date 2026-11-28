export type Lang = "en" | "id";

const en = {
  meta: {
    homeTitle: "renodotdev | Mobile App, Website & AI Development Studio",
    homeDesc:
      "renodotdev is the software studio of Della Reno Rinaldi. Mobile apps, websites and AI features for businesses and startups, built by one senior engineer.",
    profileTitle: "Della Reno Rinaldi | Mobile & Web Engineer, Founder of renodotdev",
    profileDesc:
      "About Della Reno Rinaldi: mobile and web engineer since 2016, previously at Astro, Opaper and The Edge Singapore, now running renodotdev and building Sobatoko.",
  },
  nav: {
    services: "Services",
    work: "Work",
    process: "How it works",
    about: "About",
    articles: "Articles",
    cta: "Start a project",
    menu: "Menu",
    skip: "Skip to content",
  },
  common: {
    whatsapp: "Chat on WhatsApp",
    available: "Open for new projects",
    waMsg: "Hi Reno, I'd like to talk about a project.",
  },
  hero: {
    titleAccent: "From idea to launch:",
    titleRest: "mobile apps, websites and AI features for your business.",
    sub: "I'm Reno, a software engineer who has been building apps since 2016, including ones used by hundreds of thousands of people. You work with me directly and try a working version every week.",
    location: "Malang, Indonesia. Working with clients anywhere.",
    reply: "Usually replies within 24 hours",
    since: "Building apps since",
  },
  why: {
    kicker: "Why work with me",
    title: "You work directly with the person who builds it",
  },
  proofLabel: "Apps I've worked on",
  proof: [
    { name: "Astro", what: "grocery delivery" },
    { name: "Opaper", what: "restaurant cashier" },
    { name: "The Edge Singapore", what: "business news" },
    { name: "EdgeProp", what: "property listings" },
    { name: "Sobatoko", what: "stock and online store" },
  ],
  promises: [
    { title: "Since 2016", text: "Building apps that real customers use every day." },
    { title: "Directly with me", text: "No account manager, and your project is never handed to juniors." },
    { title: "Something to try every week", text: "You test real progress on your own phone or browser." },
    { title: "You own everything", text: "All code, designs and data are yours." },
  ],
  services: {
    kicker: "Services",
    title: "What I can build for you",
    desc: "Starting from a rough idea or improving something you already have, these are the three things I do best.",
    ask: "Ask about this",
    tools: "Built with",
    items: [
      {
        title: "Mobile apps",
        desc: "One app for iPhone and Android. It keeps working when the internet drops, and can connect to receipt printers and barcode scanners.",
        points: [
          "Published to the App Store and Google Play for you",
          "Data syncs by itself once you're back online",
          "Works with printers, scanners and cash drawers",
        ],
        tools: "React Native, Expo, TypeScript",
      },
      {
        title: "Websites and web apps",
        desc: "Company websites, admin dashboards and customer portals that open fast and are easy to find on Google.",
        points: [
          "Online payments (Midtrans, Stripe)",
          "WhatsApp and email notifications",
          "Dashboards and reports for your team",
        ],
        tools: "Next.js, Astro, PostgreSQL",
      },
      {
        title: "AI features",
        desc: "AI added where it saves real work: reading documents, answering from your own data, and automating repetitive steps.",
        points: [
          "Turn invoices and forms into clean data",
          "Search that understands meaning, not just keywords",
          "Tested so the answers stay consistent",
        ],
        tools: "OpenAI, Anthropic, Gemini",
      },
    ],
    agencyText: "Run an agency or design studio? I can be your development partner behind the scenes.",
    agencyCta: "Let's talk",
    agencyMsg: "Hi Reno, I run an agency/studio and I'm looking for a development partner.",
  },
  work: {
    kicker: "Work",
    title: "Sobatoko: stock, orders and an online store in one dashboard",
    badge: "My own product, live now",
    desc: "Sobatoko helps small businesses, resellers and online shop owners in Indonesia record products, stock, purchases and sales, read business reports, and take orders through WhatsApp checkout. I designed, built and launched it myself.",
    points: [
      "Products, stock, purchases and sales in one place",
      "Business reports without spreadsheets",
      "An online store with WhatsApp checkout",
    ],
    visit: "Visit sobatoko.com",
    imageAlt: "The Sobatoko homepage",
    pastTitle: "Before the studio",
    pastDesc: "Apps I helped build as part of their engineering teams.",
    past: [
      {
        projectId: 1,
        name: "Opaper",
        role: "Senior React Native Developer, 2023–2025",
        text: "A cashier app for restaurants and shops: tables, reservations, kitchen orders and receipt printers. It keeps taking orders when the network drops.",
      },
      {
        projectId: 2,
        name: "Astro",
        role: "Senior React Native Developer, 2021–2023",
        text: "A grocery delivery app used by hundreds of thousands of shoppers. I worked on product search, live courier tracking and checkout.",
      },
      {
        projectId: 3,
        name: "The Edge Singapore & EdgeProp",
        role: "Software Engineer, 2018–2021",
        text: "News and property apps for readers in Singapore: property maps, listing search and offline reading.",
      },
    ],
  },
  process: {
    kicker: "How it works",
    title: "Three steps, no surprises",
    note: "This is typical for a first version. Bigger projects take longer.",
    steps: [
      {
        when: "Week 1",
        title: "Plan",
        text: "We talk through what you need. You get a written plan, a timeline and a clear cost before any work starts.",
      },
      {
        when: "Weeks 2–5",
        title: "Build",
        text: "Every week you get a new version to try on your own phone or browser, so you always see real progress.",
      },
      {
        when: "Week 6+",
        title: "Launch",
        text: "I release it, help it through App Store and Google Play review, and hand over all the code. It is 100% yours.",
      },
    ],
  },
  about: {
    kicker: "About",
    title: "Hi, I'm Reno",
    text: "I've been building mobile and web apps since 2016, at Astro, Opaper and The Edge Singapore, and now for my own clients. I take one or two projects at a time so each one gets my full attention.",
    cta: "More about me",
  },
  faq: {
    kicker: "FAQ",
    title: "Questions people ask first",
    items: [
      {
        q: "How much does it cost?",
        a: "It depends on what you need. After a free 30-minute call I send a plan with a clear price and timeline. No hidden fees.",
      },
      {
        q: "How long does it take?",
        a: "A first version usually takes about six weeks: one week to plan, four to build, then launch.",
      },
      {
        q: "Who will I be working with?",
        a: "Me. Your project is not passed to junior staff or outsourced.",
      },
      {
        q: "Who owns the code?",
        a: "You do. All code, designs and data are yours from day one.",
      },
      {
        q: "I'm not technical. Is that a problem?",
        a: "Not at all. I explain things in plain language, and you judge progress by trying the app yourself.",
      },
    ],
    moreTitle: "Still have a question?",
    moreText: "Ask me on WhatsApp. I answer every message myself.",
  },
  articles: {
    kicker: "Writing",
    title: "Notes from building real apps",
    desc: "For readers who want the technical detail.",
    all: "All articles",
    read: "Read",
    minRead: "min read",
  },
  contact: {
    kicker: "Contact",
    title: "Tell me about your idea",
    desc: "A rough idea is enough to start. I reply within 24 hours.",
    getTitle: "What you get",
    get: [
      "A free 30-minute call, no commitment",
      "A clear plan, price and timeline before work starts",
      "Full ownership of the code, designs and data",
    ],
  },
  form: {
    header: "Send a message",
    name: "Name or company",
    email: "Email",
    message: "What do you want to build?",
    placeholder: "A few sentences about your idea is plenty.",
    submit: "Send message",
    success: "Thanks! I got your message and will reply within 24 hours.",
    error: "Sorry, the message didn't send. Please reach me on WhatsApp or at renodotdev@gmail.com.",
  },
  footer: {
    desc: "renodotdev is the software studio of Della Reno Rinaldi. Mobile apps, websites and AI features, built in Malang for clients anywhere.",
    studio: "Studio",
    reno: "About Reno",
    experience: "Experience",
    rights: "Founded by Della Reno Rinaldi.",
  },
  profile: {
    back: "Back to the studio",
    badge: "Open for projects and consulting",
    subtitle: "Mobile and web engineer · Founder of renodotdev",
    bio: "Hi, I'm Reno. Since 2016 I've built mobile apps and web platforms for companies in Indonesia and Singapore, including a grocery app used by hundreds of thousands of shoppers and cashier systems for restaurants. Today I run renodotdev and build Sobatoko.",
    contactBtn: "Get in touch",
    expBtn: "See my experience",
    location: "Malang, Indonesia · remote",
    facts: [
      { title: "Since 2016", text: "Building apps professionally" },
      { title: "React Native", text: "Main focus" },
      { title: "Astro, Opaper, The Edge", text: "Previous teams" },
      { title: "BuildWithAngga", text: "Course instructor" },
    ],
    expKicker: "Experience",
    expTitle: "Where I've worked and what I built",
    latest: "Most recent",
    stackTitle: "Tools I use",
    stackGroups: ["Mobile", "Web", "Backend and data", "Cashier hardware"],
    workKicker: "Teaching and products",
    workTitle: "A course I teach and a product I run",
    courseBadge: "Video course",
    courseDesc:
      "A video course on BuildWithAngga (3 hours 45 minutes) that teaches how to build a complete mobile app with React Native from scratch.",
    courseCta: "Watch on BuildWithAngga",
    productBadge: "My own product",
  },
};

export type Dict = typeof en;

const id: Dict = {
  meta: {
    homeTitle: "renodotdev | Jasa Pembuatan Aplikasi Mobile, Website & AI",
    homeDesc:
      "Studio software milik Della Reno Rinaldi di Malang. Jasa pembuatan aplikasi mobile, website, dan fitur AI untuk bisnis dan startup, langsung oleh senior engineer.",
    profileTitle: "Della Reno Rinaldi | Engineer Mobile & Web, Founder renodotdev",
    profileDesc:
      "Tentang Della Reno Rinaldi: engineer mobile dan web sejak 2016, pernah di Astro, Opaper, dan The Edge Singapore, kini menjalankan renodotdev dan mengembangkan Sobatoko.",
  },
  nav: {
    services: "Layanan",
    work: "Karya",
    process: "Cara kerja",
    about: "Tentang",
    articles: "Artikel",
    cta: "Mulai proyek",
    menu: "Menu",
    skip: "Langsung ke konten",
  },
  common: {
    whatsapp: "Chat di WhatsApp",
    available: "Menerima proyek baru",
    waMsg: "Halo Reno, saya ingin diskusi soal proyek.",
  },
  hero: {
    titleAccent: "Dari ide sampai rilis:",
    titleRest: "aplikasi mobile, website, dan fitur AI untuk bisnismu.",
    sub: "Saya Reno, software engineer yang membangun aplikasi sejak 2016, termasuk yang dipakai ratusan ribu orang. Kamu kerja langsung dengan saya, dan bisa mencoba hasilnya setiap minggu.",
    location: "Malang, Indonesia. Melayani klien di mana saja.",
    reply: "Biasanya membalas dalam 24 jam",
    since: "Membangun aplikasi sejak",
  },
  why: {
    kicker: "Kenapa saya",
    title: "Kamu kerja langsung dengan orang yang membangunnya",
  },
  proofLabel: "Aplikasi yang pernah saya kerjakan",
  proof: [
    { name: "Astro", what: "belanja kebutuhan harian" },
    { name: "Opaper", what: "kasir restoran" },
    { name: "The Edge Singapore", what: "berita bisnis" },
    { name: "EdgeProp", what: "listing properti" },
    { name: "Sobatoko", what: "stok dan toko online" },
  ],
  promises: [
    { title: "Sejak 2016", text: "Membangun aplikasi yang dipakai pelanggan sungguhan setiap hari." },
    { title: "Langsung dengan saya", text: "Tanpa perantara, dan proyekmu tidak dioper ke junior." },
    { title: "Tiap minggu ada yang bisa dicoba", text: "Kamu mencoba hasilnya langsung di HP atau browser sendiri." },
    { title: "Semuanya milikmu", text: "Seluruh kode, desain, dan data jadi milikmu." },
  ],
  services: {
    kicker: "Layanan",
    title: "Yang bisa saya bantu bangun",
    desc: "Baik mulai dari ide kasar maupun memperbaiki yang sudah berjalan, ini tiga hal yang paling saya kuasai.",
    ask: "Tanya soal ini",
    tools: "Dibangun dengan",
    items: [
      {
        title: "Aplikasi mobile",
        desc: "Satu aplikasi untuk iPhone dan Android. Tetap bisa dipakai saat internet putus, dan bisa terhubung ke printer struk maupun scanner barcode.",
        points: [
          "Dibantu sampai terbit di App Store dan Google Play",
          "Data tersinkron sendiri begitu internet kembali",
          "Bisa terhubung ke printer, scanner, dan laci kasir",
        ],
        tools: "React Native, Expo, TypeScript",
      },
      {
        title: "Website dan aplikasi web",
        desc: "Website perusahaan, dashboard admin, dan portal pelanggan yang cepat dibuka dan mudah ditemukan di Google.",
        points: [
          "Pembayaran online (Midtrans, Stripe)",
          "Notifikasi WhatsApp dan email",
          "Dashboard dan laporan untuk timmu",
        ],
        tools: "Next.js, Astro, PostgreSQL",
      },
      {
        title: "Fitur AI",
        desc: "AI dipasang di tempat yang benar-benar menghemat kerja: membaca dokumen, menjawab dari data milikmu, dan mengotomatiskan pekerjaan berulang.",
        points: [
          "Ubah faktur dan formulir jadi data yang rapi",
          "Pencarian yang paham maksud, bukan cuma kata kunci",
          "Diuji supaya jawabannya konsisten",
        ],
        tools: "OpenAI, Anthropic, Gemini",
      },
    ],
    agencyText: "Punya agensi atau studio desain? Saya bisa jadi partner development di balik layar.",
    agencyCta: "Yuk ngobrol",
    agencyMsg: "Halo Reno, saya punya agensi/studio dan sedang mencari partner development.",
  },
  work: {
    kicker: "Karya",
    title: "Sobatoko: stok, pesanan, dan toko online dalam satu dashboard",
    badge: "Produk saya sendiri, sudah berjalan",
    desc: "Sobatoko membantu UMKM, reseller, dan pemilik toko online mencatat produk, stok, pembelian, dan penjualan, membaca laporan bisnis, serta menerima pesanan lewat checkout WhatsApp. Saya rancang, bangun, dan rilis sendiri.",
    points: [
      "Produk, stok, pembelian, dan penjualan di satu tempat",
      "Laporan bisnis tanpa spreadsheet",
      "Toko online dengan checkout WhatsApp",
    ],
    visit: "Kunjungi sobatoko.com",
    imageAlt: "Halaman utama Sobatoko",
    pastTitle: "Sebelum studio ini",
    pastDesc: "Aplikasi yang ikut saya bangun sebagai bagian dari tim engineering mereka.",
    past: [
      {
        projectId: 1,
        name: "Opaper",
        role: "Senior React Native Developer, 2023–2025",
        text: "Aplikasi kasir untuk restoran dan toko: meja, reservasi, pesanan dapur, dan printer struk. Tetap bisa menerima pesanan saat jaringan terputus.",
      },
      {
        projectId: 2,
        name: "Astro",
        role: "Senior React Native Developer, 2021–2023",
        text: "Aplikasi belanja kebutuhan harian yang dipakai ratusan ribu pembeli. Saya mengerjakan pencarian produk, pelacakan kurir secara langsung, dan checkout.",
      },
      {
        projectId: 3,
        name: "The Edge Singapore & EdgeProp",
        role: "Software Engineer, 2018–2021",
        text: "Aplikasi berita dan properti untuk pembaca di Singapura: peta properti, pencarian listing, dan baca artikel tanpa internet.",
      },
    ],
  },
  process: {
    kicker: "Cara kerja",
    title: "Tiga langkah, tanpa kejutan",
    note: "Ini gambaran untuk versi pertama. Proyek yang lebih besar butuh waktu lebih lama.",
    steps: [
      {
        when: "Minggu 1",
        title: "Rencana",
        text: "Kita bahas kebutuhanmu. Kamu dapat rencana tertulis, jadwal, dan biaya yang jelas sebelum pekerjaan dimulai.",
      },
      {
        when: "Minggu 2–5",
        title: "Pengerjaan",
        text: "Tiap minggu ada versi baru yang bisa kamu coba di HP atau browser sendiri, jadi perkembangannya selalu terlihat.",
      },
      {
        when: "Minggu 6+",
        title: "Rilis",
        text: "Saya rilis, dampingi proses review App Store dan Google Play, lalu serahkan seluruh kodenya. Semuanya 100% milikmu.",
      },
    ],
  },
  about: {
    kicker: "Tentang",
    title: "Halo, saya Reno",
    text: "Saya membangun aplikasi mobile dan web sejak 2016, di Astro, Opaper, dan The Edge Singapore, dan sekarang untuk klien saya sendiri. Saya hanya mengambil satu atau dua proyek sekaligus supaya tiap proyek dapat perhatian penuh.",
    cta: "Selengkapnya tentang saya",
  },
  faq: {
    kicker: "FAQ",
    title: "Pertanyaan yang sering muncul",
    items: [
      {
        q: "Berapa biayanya?",
        a: "Tergantung kebutuhan. Setelah ngobrol 30 menit (gratis), saya kirim rencana dengan biaya dan jadwal yang jelas. Tanpa biaya tersembunyi.",
      },
      {
        q: "Berapa lama pengerjaannya?",
        a: "Versi pertama biasanya sekitar enam minggu: satu minggu perencanaan, empat minggu pengerjaan, lalu rilis.",
      },
      {
        q: "Saya akan kerja dengan siapa?",
        a: "Dengan saya langsung. Proyekmu tidak dioper ke junior atau pihak lain.",
      },
      {
        q: "Kodenya milik siapa?",
        a: "Milikmu. Seluruh kode, desain, dan data jadi milikmu sejak hari pertama.",
      },
      {
        q: "Saya tidak paham teknis. Apakah itu masalah?",
        a: "Tidak sama sekali. Saya jelaskan dengan bahasa sehari-hari, dan kamu menilai perkembangannya dengan mencoba aplikasinya sendiri.",
      },
    ],
    moreTitle: "Masih ada pertanyaan?",
    moreText: "Tanya langsung lewat WhatsApp. Semua pesan saya balas sendiri.",
  },
  articles: {
    kicker: "Tulisan",
    title: "Catatan dari pengalaman membangun aplikasi",
    desc: "Untuk yang ingin tahu detail teknisnya. Artikel ditulis dalam bahasa Inggris.",
    all: "Semua artikel",
    read: "Baca",
    minRead: "menit baca",
  },
  contact: {
    kicker: "Kontak",
    title: "Ceritakan idemu",
    desc: "Ide kasar pun cukup untuk mulai. Saya balas dalam 24 jam.",
    getTitle: "Yang kamu dapat",
    get: [
      "Ngobrol 30 menit gratis, tanpa komitmen",
      "Rencana, biaya, dan jadwal yang jelas sebelum mulai",
      "Hak penuh atas kode, desain, dan data",
    ],
  },
  form: {
    header: "Kirim pesan",
    name: "Nama atau perusahaan",
    email: "Email",
    message: "Apa yang ingin kamu buat?",
    placeholder: "Cukup ceritakan idemu dalam beberapa kalimat.",
    submit: "Kirim pesan",
    success: "Terima kasih! Pesanmu sudah saya terima dan akan saya balas dalam 24 jam.",
    error: "Maaf, pesannya gagal terkirim. Hubungi saya lewat WhatsApp atau email renodotdev@gmail.com.",
  },
  footer: {
    desc: "renodotdev adalah studio software milik Della Reno Rinaldi. Aplikasi mobile, website, dan fitur AI, dikerjakan dari Malang untuk klien di mana saja.",
    studio: "Studio",
    reno: "Tentang Reno",
    experience: "Pengalaman",
    rights: "Didirikan oleh Della Reno Rinaldi.",
  },
  profile: {
    back: "Kembali ke studio",
    badge: "Terbuka untuk proyek dan konsultasi",
    subtitle: "Engineer mobile dan web · Founder renodotdev",
    bio: "Halo, saya Reno. Sejak 2016 saya membangun aplikasi mobile dan platform web untuk perusahaan di Indonesia dan Singapura, termasuk aplikasi belanja yang dipakai ratusan ribu orang dan sistem kasir untuk restoran. Sekarang saya menjalankan renodotdev dan mengembangkan Sobatoko.",
    contactBtn: "Hubungi saya",
    expBtn: "Lihat pengalaman",
    location: "Malang, Indonesia · remote",
    facts: [
      { title: "Sejak 2016", text: "Membangun aplikasi secara profesional" },
      { title: "React Native", text: "Fokus utama" },
      { title: "Astro, Opaper, The Edge", text: "Tim sebelumnya" },
      { title: "BuildWithAngga", text: "Pengajar kelas" },
    ],
    expKicker: "Pengalaman",
    expTitle: "Tempat saya bekerja dan apa yang saya bangun",
    latest: "Terbaru",
    stackTitle: "Teknologi yang saya pakai",
    stackGroups: ["Mobile", "Web", "Backend dan data", "Perangkat kasir"],
    workKicker: "Kelas dan produk",
    workTitle: "Kelas yang saya ajar dan produk yang saya jalankan",
    courseBadge: "Kelas video",
    courseDesc:
      "Kelas video di BuildWithAngga (3 jam 45 menit) yang mengajarkan cara membangun aplikasi mobile lengkap dengan React Native dari nol.",
    courseCta: "Tonton di BuildWithAngga",
    productBadge: "Produk saya sendiri",
  },
};

export const translations: Record<Lang, Dict> = { en, id };

/** Prefix a site path for the given language: ("id", "/profile") -> "/id/profile". */
export const localePath = (lang: Lang, path = "/") =>
  lang === "en" ? path : path === "/" ? "/id" : `/id${path}`;
