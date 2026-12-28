import type { Lang } from "./content";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: "backend" | "fullstack" | "frontend";
  summary: string;
  description: string;
  architecture: string[];
  highlights: string[];
  challenges: string;
  role: string;
  stack: string[];
  githubUrl?: string;
  demoUrl?: string;
  image: string;
  featured: boolean;
  metrics: { label: string; value: string }[];
}

const id: Project[] = [
  {
    id: "smartresto-ai",
    title: "SmartResto AI",
    subtitle: "Backend dan asisten AI untuk pemesanan mandiri restoran",
    category: "backend",
    summary:
      "Layanan backend Go yang mengelola pemesanan lewat scan QR meja, alur kerja staf, serta rekomendasi menu cerdas dari Google Gemini AI.",
    description:
      "Saya merancang backend untuk platform pemesanan restoran mandiri. Pelanggan memesan langsung dari meja, staf dapur dan kasir memantau status pesanan, dan tersedia asisten AI yang membantu memberi saran menu. Sistem dilengkapi login dengan hak akses berbeda (Admin, Kasir, Dapur).",
    architecture: [
      "REST API dengan Go (Gin) untuk autentikasi dan hak akses staf",
      "Data menu, pesanan, dan status tersimpan terstruktur di PostgreSQL (Supabase)",
      "Integrasi Google Gemini AI dengan skema cadangan saat layanan AI terganggu",
      "Dokumentasi dan konfigurasi Docker agar mudah dipasang di berbagai server",
    ],
    highlights: [
      "Alur lengkap dari scan QR meja, pemesanan, hingga pemantauan status langsung",
      "Fitur AI untuk rekomendasi menu, saran tambahan, dan draf teks promosi",
      "Mekanisme cadangan agar checkout tetap jalan saat layanan AI tidak tersedia",
    ],
    challenges:
      "Memastikan rekomendasi AI selalu sesuai stok menu di database sekaligus menjaga alur checkout tetap lancar saat AI mengalami kendala koneksi.",
    role: "Backend & AI Engineer",
    stack: ["Go", "Gin", "PostgreSQL", "Supabase", "Gemini AI", "Docker"],
    githubUrl: "https://github.com/skhis008/web-resto-with-ai",
    demoUrl: "https://smartresto-ai.vercel.app",
    image: "/projects/websmartresto.png",
    featured: true,
    metrics: [
      { label: "Backend", value: "Go + Gin" },
      { label: "AI", value: "Gemini SDK" },
      { label: "Fokus", value: "Backend API" },
    ],
  },
  {
    id: "fastapi-ai-service",
    title: "FastAPI AI Service",
    subtitle: "Layanan Python ringan untuk mengintegrasikan fitur AI",
    category: "fullstack",
    summary:
      "Layanan backend FastAPI yang membungkus proses AI menjadi endpoint REST yang rapi dan siap dipakai web maupun aplikasi mobile.",
    description:
      "Proyek ini melatih pengelolaan fitur AI di Python dengan struktur bersih. Setiap data masuk dan keluar divalidasi lebih dulu, sementara logika model AI dipisahkan agar mudah diuji atau diganti tanpa mengganggu bagian lain.",
    architecture: [
      "Endpoint terpisah untuk tiap tugas AI agar mudah dikelola",
      "Validasi data otomatis untuk meminimalkan kesalahan input maupun output",
      "Konfigurasi model AI dipisah dari kode utama agar mudah diperbarui",
      "Siap dijalankan di lingkungan lokal maupun server berbasis container",
    ],
    highlights: [
      "Validasi data yang jelas dan konsisten di setiap permintaan",
      "Struktur kode AI terpisah sehingga mudah dirawat dan diuji",
      "Siap dihubungkan ke antarmuka web maupun aplikasi mobile",
    ],
    challenges:
      "Menyusun arsitektur kode agar perubahan prompt atau penggantian model AI tidak mengharuskan penyesuaian ulang di sisi antarmuka.",
    role: "AI & Backend Engineer",
    stack: ["Python", "FastAPI", "REST API", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/skhis008/fast-api-with-ai",
    image: "/projects/fast-api-with-ai.webp",
    featured: true,
    metrics: [
      { label: "Bahasa", value: "Python" },
      { label: "Framework", value: "FastAPI" },
      { label: "Fokus", value: "Fitur AI" },
    ],
  },
  {
    id: "sveltekit-streaming",
    title: "SvelteKit Streaming UI",
    subtitle: "Antarmuka web streaming yang ringan dan responsif",
    category: "fullstack",
    summary:
      "Eksperimen membangun tampilan aplikasi streaming dengan SvelteKit agar perpindahan halaman terasa cepat dan nyaman dilihat.",
    description:
      "Lewat proyek ini saya mengasah kemampuan menyusun tampilan padat informasi agar tetap rapi di ponsel maupun laptop. Fokusnya pada kelancaran transisi halaman dan kerapian komponen.",
    architecture: [
      "Routing halaman berbasis file bawaan SvelteKit",
      "Komponen kartu media dan navigasi modular yang mudah dipakai ulang",
      "Tata letak responsif dengan Tailwind CSS untuk berbagai ukuran layar",
      "Struktur data siap dihubungkan ke API di kemudian hari",
    ],
    highlights: [
      "Perpindahan halaman terasa ringan dan responsif",
      "Nyaman diakses di desktop maupun perangkat mobile",
      "Struktur kode bersih dan mudah dipahami",
    ],
    challenges:
      "Menampilkan banyak konten visual dalam satu halaman tanpa membuat antarmuka sesak atau komponen menjadi rumit.",
    role: "Frontend Engineer",
    stack: ["SvelteKit", "Svelte", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/skhis008/dummy-web-streaming-sveltekit",
    demoUrl: "https://dummy-web-streaming-sveltekit.vercel.app/",
    image: "/projects/streaming.png",
    featured: true,
    metrics: [
      { label: "Framework", value: "SvelteKit" },
      { label: "Bahasa", value: "TypeScript" },
      { label: "Fokus", value: "Tampilan Web" },
    ],
  },
  {
    id: "doscom-university",
    title: "Doscom University",
    subtitle: "Platform pembelajaran terbuka dari komunitas open source",
    category: "frontend",
    summary:
      "Kontribusi pada tampilan Doscom University dengan menambahkan loading skeleton dan memperbaiki kendala tampilan dari hasil pengujian tim.",
    description:
      "Di proyek komunitas ini saya fokus meningkatkan kenyamanan pengguna saat halaman memuat data. Saya juga membantu menyelesaikan bug tampilan agar antarmuka tetap konsisten tanpa mengganggu fitur yang sudah berjalan.",
    architecture: [
      "Antarmuka berbasis komponen dengan Next.js dan React",
      "Komponen loading skeleton yang rapi saat pengambilan data",
      "Kolaborasi tim lewat GitHub berdasarkan laporan bug QA",
    ],
    highlights: [
      "Menambahkan tampilan loading agar pengguna nyaman saat menunggu data",
      "Memperbaiki kendala UI yang ditemukan tim penguji",
      "Terbiasa berkolaborasi di repositori komunitas yang aktif",
    ],
    challenges:
      "Menyelesaikan perbaikan di basis kode bersama tanpa memicu kendala baru pada tata letak halaman lain.",
    role: "Kontributor Frontend",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Git"],
    demoUrl: "https://d-kelas.doscom.org",
    image: "/projects/webdu.png",
    featured: false,
    metrics: [
      { label: "Framework", value: "Next.js" },
      { label: "Fokus", value: "Tampilan & UX" },
      { label: "Tipe", value: "Kontribusi" },
    ],
  },
];

const en: Project[] = [
  {
    id: "smartresto-ai",
    title: "SmartResto AI",
    subtitle: "Backend and AI assistant for self-service restaurant ordering",
    category: "backend",
    summary:
      "A Go backend that manages table-QR ordering, staff workflows, and smart menu recommendations powered by Google Gemini AI.",
    description:
      "I designed the backend for a self-service restaurant ordering platform. Customers order from their table, kitchen and cashier staff track order status, and an AI assistant helps suggest menu items. The system includes role-based login (Admin, Cashier, Kitchen).",
    architecture: [
      "REST API with Go (Gin) for authentication and staff roles",
      "Menu, order, and status data stored in structured PostgreSQL (Supabase)",
      "Google Gemini AI integration with a fallback when AI is unavailable",
      "Docker documentation and config for easy deployment on any server",
    ],
    highlights: [
      "Full flow from table QR scan, ordering, to live status tracking",
      "AI features for menu recommendations, add-on suggestions, and promo drafts",
      "Fallback mechanism keeps checkout running when AI is unavailable",
    ],
    challenges:
      "Keeping AI recommendations aligned with available menu stock while ensuring checkout stays smooth during AI connectivity issues.",
    role: "Backend & AI Engineer",
    stack: ["Go", "Gin", "PostgreSQL", "Supabase", "Gemini AI", "Docker"],
    githubUrl: "https://github.com/skhis008/web-resto-with-ai",
    demoUrl: "https://smartresto-ai.vercel.app",
    image: "/projects/websmartresto.png",
    featured: true,
    metrics: [
      { label: "Backend", value: "Go + Gin" },
      { label: "AI", value: "Gemini SDK" },
      { label: "Focus", value: "Backend API" },
    ],
  },
  {
    id: "fastapi-ai-service",
    title: "FastAPI AI Service",
    subtitle: "A lightweight Python service to integrate AI features",
    category: "fullstack",
    summary:
      "A FastAPI backend that wraps AI processes into clean REST endpoints ready for web and mobile clients.",
    description:
      "This project sharpened my handling of AI features in Python with a clean structure. Every input and output is validated first, while AI model logic is separated so it is easy to test or swap without touching the rest.",
    architecture: [
      "Separate endpoints for each AI task for easier management",
      "Automatic data validation to minimize input and output errors",
      "AI model config separated from core code for easy updates",
      "Runs locally or on container-based servers",
    ],
    highlights: [
      "Clear, consistent data validation on every request",
      "Separated AI code structure that is easy to maintain and test",
      "Ready to connect to web and mobile interfaces",
    ],
    challenges:
      "Structuring the code so prompt changes or model swaps do not require rework on the frontend.",
    role: "AI & Backend Engineer",
    stack: ["Python", "FastAPI", "REST API", "PostgreSQL", "Docker"],
    githubUrl: "https://github.com/skhis008/fast-api-with-ai",
    image: "/projects/fast-api-with-ai.webp",
    featured: true,
    metrics: [
      { label: "Language", value: "Python" },
      { label: "Framework", value: "FastAPI" },
      { label: "Focus", value: "AI features" },
    ],
  },
  {
    id: "sveltekit-streaming",
    title: "SvelteKit Streaming UI",
    subtitle: "A lightweight, responsive streaming web interface",
    category: "fullstack",
    summary:
      "An experiment building a streaming-style web UI with SvelteKit so page transitions feel fast and pleasant.",
    description:
      "This project sharpened my ability to lay out information-dense screens while staying tidy on phones and laptops. The focus was smooth page transitions and clean components.",
    architecture: [
      "File-based page routing built into SvelteKit",
      "Modular media card and navigation components, easy to reuse",
      "Responsive layout with Tailwind CSS across screen sizes",
      "Data structure ready to connect to an API later",
    ],
    highlights: [
      "Page transitions feel light and responsive",
      "Comfortable on both desktop and mobile",
      "Clean, easy-to-understand code structure",
    ],
    challenges:
      "Showing lots of visual content on one page without making the interface feel cramped or the components complex.",
    role: "Frontend Engineer",
    stack: ["SvelteKit", "Svelte", "TypeScript", "Tailwind CSS"],
    githubUrl: "https://github.com/skhis008/dummy-web-streaming-sveltekit",
    demoUrl: "https://dummy-web-streaming-sveltekit.vercel.app/",
    image: "/projects/streaming.png",
    featured: true,
    metrics: [
      { label: "Framework", value: "SvelteKit" },
      { label: "Language", value: "TypeScript" },
      { label: "Focus", value: "Web UI" },
    ],
  },
  {
    id: "doscom-university",
    title: "Doscom University",
    subtitle: "An open learning platform from an open source community",
    category: "frontend",
    summary:
      "Contributed to the Doscom University interface by adding loading skeletons and fixing UI issues found by the QA team.",
    description:
      "In this community project I focused on improving comfort while pages load data. I also helped resolve UI bugs so the interface stays consistent without breaking working features.",
    architecture: [
      "Component-based interface with Next.js and React",
      "Clean loading skeleton components during data fetching",
      "Team collaboration via GitHub based on QA bug reports",
    ],
    highlights: [
      "Added loading states so users stay comfortable while data loads",
      "Fixed UI issues found by the testing team",
      "Used to collaborating in an active community repository",
    ],
    challenges:
      "Shipping fixes in a shared codebase without introducing new issues on other pages.",
    role: "Frontend Contributor",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Git"],
    demoUrl: "https://d-kelas.doscom.org",
    image: "/projects/webdu.png",
    featured: false,
    metrics: [
      { label: "Framework", value: "Next.js" },
      { label: "Focus", value: "UI & UX" },
      { label: "Type", value: "Contribution" },
    ],
  },
];

export const projects: Record<Lang, Project[]> = { id, en };
