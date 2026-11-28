export interface Experience {
  id: number;
  jobTitle: string;
  company: string;
  dateRange: string;
  location: string;
  description: string;
  achievements?: string[];
  technologies: string[];
  type: string;
  url: string;
  /** Indonesian text for the fields a reader actually reads. */
  indonesian: Pick<Experience, "dateRange" | "location" | "description" | "achievements">;
}

export const experienceData: Experience[] = [
  {
    id: 1,
    jobTitle: "Senior React Native Developer",
    company: "PT. Opaper International Indonesia",
    dateRange: "April 2023 – July 2025",
    location: "Jakarta (Remote)",
    description:
      "Engineered and maintained a high-performance cross-platform POS system for restaurants and retail merchants on Android and iOS.",
    achievements: [
      "Integrated hardware peripherals including thermal receipt printers (Bluetooth & LAN), cash drawers, and dual-screen cashier setups.",
      "Built core table management, real-time reservations, and kitchen order tickets for fast-paced F&B environments.",
      "Optimized offline state management with Jotai and TanStack Query so cashiers can keep taking orders even during network drops.",
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "Expo",
      "Jotai",
      "TanStack Query",
      "Bluetooth & LAN Printers",
      "Firebase",
      "Datadog",
      "Reanimated",
    ],
    type: "Full-time",
    url: "https://www.opaper.app/",
    indonesian: {
      dateRange: "April 2023 – Juli 2025",
      location: "Jakarta (Remote)",
      description:
        "Membangun dan merawat aplikasi kasir (POS) lintas platform untuk restoran dan toko ritel di Android dan iOS.",
      achievements: [
        "Menghubungkan perangkat kasir: printer struk (Bluetooth dan LAN), laci kasir, dan layar ganda.",
        "Membangun fitur manajemen meja, reservasi real-time, dan tiket pesanan dapur untuk restoran yang sibuk.",
        "Mengoptimalkan mode offline sehingga kasir tetap bisa menerima pesanan saat jaringan terputus.",
      ],
    },
  },
  {
    id: 2,
    jobTitle: "Senior React Native Developer",
    company: "PT. Astro Technologies Indonesia",
    dateRange: "December 2021 – April 2023",
    location: "Jakarta (Remote)",
    description:
      "Developed key features for Astro's instant grocery delivery app on Android and iOS, used by hundreds of thousands of shoppers.",
    achievements: [
      "Shipped instant product search, real-time GPS courier tracking, and frictionless checkout flows.",
      "Collaborated with security teams on fraud prevention and secure payment gateway handling.",
      "Improved app startup latency and reduced re-renders during high flash sale traffic.",
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "Redux Toolkit",
      "Google Maps API",
      "Firebase",
      "Datadog",
      "Lottie",
      "Reanimated",
    ],
    type: "Full-time",
    url: "https://www.astronauts.id/",
    indonesian: {
      dateRange: "Desember 2021 – April 2023",
      location: "Jakarta (Remote)",
      description:
        "Mengembangkan fitur-fitur utama aplikasi belanja kebutuhan harian Astro di Android dan iOS, yang dipakai ratusan ribu pembeli.",
      achievements: [
        "Merilis pencarian produk instan, pelacakan kurir real-time, dan alur checkout yang ringkas.",
        "Bekerja sama dengan tim keamanan untuk pencegahan penipuan dan pembayaran yang aman.",
        "Mempercepat waktu buka aplikasi dan menjaga performa saat trafik flash sale tinggi.",
      ],
    },
  },
  {
    id: 3,
    jobTitle: "Software Engineer",
    company: "The Edge Singapore & EdgeProp",
    dateRange: "April 2018 – November 2021",
    location: "Singapore (Remote)",
    description:
      "Built and maintained high-traffic real estate mobile apps and financial news portals serving Singapore and Southeast Asia.",
    achievements: [
      "Delivered interactive property maps, property valuation calculators, and real-time listings search.",
      "Engineered mobile news readers with offline article caching and push notification feeds.",
    ],
    technologies: [
      "React Native",
      "React",
      "Next.js",
      "JavaScript",
      "Firebase",
      "Crashlytics",
      "REST APIs",
    ],
    type: "Full-time",
    url: "https://www.edgeprop.sg",
    indonesian: {
      dateRange: "April 2018 – November 2021",
      location: "Singapura (Remote)",
      description:
        "Membangun dan merawat aplikasi properti dan portal berita keuangan bertrafik tinggi untuk Singapura dan Asia Tenggara.",
      achievements: [
        "Membuat peta properti interaktif, kalkulator valuasi, dan pencarian listing real-time.",
        "Membangun aplikasi pembaca berita dengan artikel offline dan notifikasi.",
      ],
    },
  },
  {
    id: 4,
    jobTitle: "Software Engineer",
    company: "Nextg Travel",
    dateRange: "August 2016 – February 2018",
    location: "Surabaya, Indonesia",
    description:
      "Developed cross-platform mobile apps and web tools for online flight ticketing and hotel bookings.",
    achievements: [
      "Built intuitive flight search, seat selection, and automated e-ticket voucher generation.",
      "Integrated regional payment gateways and SMS/email confirmation triggers.",
    ],
    technologies: [
      "React Native",
      "React",
      "JavaScript",
      "PHP",
      "Laravel",
      "MySQL",
    ],
    type: "Full-time",
    url: "https://www.instagram.com/tour_nextgtravel/",
    indonesian: {
      dateRange: "Agustus 2016 – Februari 2018",
      location: "Surabaya, Indonesia",
      description:
        "Mengembangkan aplikasi mobile dan web untuk pemesanan tiket pesawat dan hotel.",
      achievements: [
        "Membangun pencarian penerbangan, pemilihan kursi, dan penerbitan e-tiket otomatis.",
        "Mengintegrasikan payment gateway serta konfirmasi lewat SMS dan email.",
      ],
    },
  },
];

export const localizedExperience = (lang: "en" | "id"): Experience[] =>
  lang === "id" ? experienceData.map((e) => ({ ...e, ...e.indonesian })) : experienceData;
