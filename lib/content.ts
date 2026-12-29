export type Lang = "id" | "en";

export interface NavItem {
  href: string;
  label: string;
}

export interface FeatureCard {
  title: string;
  desc: string;
  mock: "chat" | "bars" | "orders" | "docs";
}

export interface Pillar {
  title: string;
  desc: string;
  points: string[];
}

export interface Tech {
  name: string;
  color: string;
  category: string;
  slug: string;
}

export interface Step {
  title: string;
  desc: string;
}

export interface InfoPoint {
  title: string;
  desc: string;
}

export interface Plan {
  name: string;
  tagline: string;
  price: string;
  features: string[];
  cta: string;
  featured?: boolean;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface Content {
  meta: { title: string; description: string };
  nav: NavItem[];
  navCta: string;
  langLabel: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    chips: string[];
    pills: string[];
    stats: { value: string; label: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: FeatureCard[];
  };
  pillars: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Pillar[];
  };
  tech: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Tech[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    note: string;
    viewCase: string;
    visitDemo: string;
    visitCode: string;
    role: string;
    stack: string;
    architecture: string;
    highlights: string;
    challenge: string;
    close: string;
    modalNote: string;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: Step[];
  };
  seo: {
    eyebrow: string;
    title: string;
    lead: string;
    note: string;
    points: InfoPoint[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    note: string;
    plans: Plan[];
  };
  about: {
    eyebrow: string;
    title: string;
    body: string[];
    values: InfoPoint[];
  };
  why: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: InfoPoint[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    whatsapp: string;
    form: {
      name: string;
      email: string;
      phone: string;
      service: string;
      message: string;
      serviceOptions: string[];
      namePh: string;
      emailPh: string;
      phonePh: string;
      messagePh: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      fallback: string;
      required: string;
      invalidEmail: string;
    };
  };
  footer: {
    tagline: string;
    explore: string;
    contact: string;
    rights: string;
    built: string;
  };
  chat: {
    title: string;
    subtitle: string;
    launcher: string;
    suggestionsLabel: string;
    greeting: string;
    placeholder: string;
    send: string;
    demoNote: string;
    suggestions: string[];
    thinking: string;
    error: string;
    open: string;
    close: string;
  };
}

const techList: Tech[] = [
  { name: "React", color: "#61DAFB", category: "Frontend", slug: "react" },
  { name: "Next.js", color: "#0C2B30", category: "Frontend", slug: "nextdotjs" },
  { name: "SvelteKit", color: "#FF3E00", category: "Frontend", slug: "svelte" },
  { name: "Nuxt.js", color: "#00DC82", category: "Frontend", slug: "nuxt" },
  { name: "TypeScript", color: "#3178C6", category: "Frontend", slug: "typescript" },
  { name: "Tailwind", color: "#38BDF8", category: "Frontend", slug: "tailwindcss" },
  { name: "Go", color: "#00ADD8", category: "Backend", slug: "go" },
  { name: "Gin", color: "#008ECF", category: "Backend", slug: "gin" },
  { name: "FastAPI", color: "#009688", category: "Backend", slug: "fastapi" },
  { name: "Python", color: "#3776AB", category: "Backend", slug: "python" },
  { name: "Laravel", color: "#FF2D20", category: "Backend", slug: "laravel" },
  { name: "PostgreSQL", color: "#4169E1", category: "Database", slug: "postgresql" },
  { name: "Supabase", color: "#3FCF8E", category: "Database", slug: "supabase" },
  { name: "Docker", color: "#2496ED", category: "DevOps", slug: "docker" },
  { name: "Gemini AI", color: "#8E7CFF", category: "AI", slug: "googlegemini" },
  { name: "Ollama", color: "#0C2B30", category: "AI", slug: "ollama" },
  { name: "OpenAI", color: "#10A37F", category: "AI", slug: "openai" },
  { name: "Anthropic", color: "#D97757", category: "AI", slug: "anthropic" },
];

export const content: Record<Lang, Content> = {
  id: {
    meta: {
      title: "Optivdev — Jasa Website Fullstack & Integrasi AI",
      description:
        "Optivdev adalah layanan web & AI remote dari Indonesia. Jasa pembuatan website fullstack, toko online, dashboard, dan integrasi AI untuk bisnis, organisasi, dan komunitas di seluruh Indonesia.",
    },
    nav: [
      { href: "#layanan", label: "Layanan" },
      { href: "#proyek", label: "Proyek" },
      { href: "#proses", label: "Proses" },
      { href: "#paket", label: "Paket" },
      { href: "#tentang", label: "Tentang" },
      { href: "#kontak", label: "Kontak" },
    ],
    navCta: "Hubungi kami",
    langLabel: "Bahasa",
    hero: {
      eyebrow: "Layanan web & AI dari Indonesia",
      title: "Website yang bekerja, dengan AI di dalamnya",
      subtitle:
        "Optivdev membangun website fullstack untuk bisnis, organisasi, dan komunitas di seluruh Indonesia — lalu menanam AI yang membalas pelanggan, membaca dokumen, dan merapikan data.",
      ctaPrimary: "Jadwalkan konsultasi",
      ctaSecondary: "Lihat paket",
      chips: ["Chatbot AI", "Toko online", "Dashboard", "Pembayaran QRIS"],
      pills: ["React", "Next.js", "Go", "FastAPI", "PostgreSQL", "Gemini"],
      stats: [
        { value: "Fullstack", label: "Dari desain sampai server" },
        { value: "AI-first", label: "Asisten yang benar-benar dipakai" },
        { value: "Remote", label: "Bekerja dari Indonesia" },
      ],
    },
    services: {
      eyebrow: "Yang bisa kami bangun",
      title: "Apa saja yang bisa kami bangun",
      subtitle:
        "Empat pola yang paling sering membantu bisnis bekerja lebih cepat dan rapi.",
      cards: [
        {
          title: "Asisten pelanggan AI",
          desc: "Menjawab pertanyaan berulang berdasarkan data produk Anda, lalu meneruskan ke admin bila perlu.",
          mock: "chat",
        },
        {
          title: "Dashboard bisnis",
          desc: "Penjualan, stok, dan laporan dalam satu layar yang mudah dibaca.",
          mock: "bars",
        },
        {
          title: "Toko dan pemesanan",
          desc: "Katalog, pembayaran QRIS, sampai notifikasi otomatis.",
          mock: "orders",
        },
        {
          title: "Tanya jawab dokumen",
          desc: "Tim Anda cukup bertanya, tanpa membuka berkas satu per satu.",
          mock: "docs",
        },
      ],
    },
    pillars: {
      eyebrow: "Dua layanan",
      title: "Dua layanan yang bisa berdiri sendiri atau digabung",
      subtitle: "Mulai dari yang paling mendesak, tambah bagian lain kapan saja.",
      items: [
        {
          title: "Pembuatan website fullstack",
          desc: "Dibangun sesuai alur kerja Anda, bukan sekadar mengisi templat.",
          points: [
            "Company profile dan landing page",
            "Toko online dan sistem pemesanan",
            "Dashboard dan sistem internal",
          ],
        },
        {
          title: "Integrasi AI",
          desc: "Ditambahkan ke website baru atau sistem yang sudah berjalan.",
          points: [
            "Asisten layanan pelanggan",
            "Tanya jawab atas dokumen perusahaan",
            "Ringkasan dan pengolahan data otomatis",
          ],
        },
      ],
    },
    tech: {
      eyebrow: "Teknologi",
      title: "Teknologi yang kami pakai",
      subtitle: "Dipilih untuk kecepatan, keamanan, dan kemudahan dirawat.",
      items: techList,
    },
    projects: {
      eyebrow: "Portofolio",
      title: "Contoh proyek",
      subtitle: "Karya dan eksperimen nyata seputar fullstack dan AI.",
      note: "Sebagian adalah proyek eksplorasi dan kontribusi komunitas, bukan pekerjaan klien berbayar.",
      viewCase: "Lihat studi kasus",
      visitDemo: "Buka demo",
      visitCode: "Lihat kode",
      role: "Peran",
      stack: "Stack",
      architecture: "Arsitektur",
      highlights: "Sorotan",
      challenge: "Tantangan",
      close: "Tutup",
      modalNote: "Studi kasus singkat",
    },
    process: {
      eyebrow: "Proses",
      title: "Dari obrolan pertama sampai rilis",
      subtitle: "Alur yang jelas, tanpa kejutan di tengah jalan.",
      steps: [
        {
          title: "Konsultasi",
          desc: "Kami petakan masalah, pengguna, dan target bisnis Anda.",
        },
        {
          title: "Desain",
          desc: "Alur dan tampilan disetujui dulu sebelum dikode.",
        },
        {
          title: "Pengembangan",
          desc: "Anda memantau progres lewat versi uji yang bisa dicoba.",
        },
        {
          title: "Rilis & dukungan",
          desc: "Website dipasang, tim Anda dilatih, kendala kami tangani.",
        },
      ],
    },
    seo: {
      eyebrow: "SEO",
      title: "SEO disiapkan sejak website dibangun",
      lead: "Website yang bagus tetap perlu ditemukan. Struktur halaman, kecepatan, dan konten kami rancang agar mudah dibaca mesin pencari.",
      note: "Hasil SEO biasanya terlihat dalam hitungan bulan, dan tidak ada yang bisa menjamin peringkat pertama.",
      points: [
        {
          title: "SEO teknis",
          desc: "Kecepatan muat, tampilan ponsel, sitemap, robots.txt, dan data terstruktur.",
        },
        {
          title: "On-page",
          desc: "Judul, deskripsi, susunan heading, dan tautan internal di tiap halaman.",
        },
        {
          title: "Konten & kata kunci",
          desc: "Fokus pada kata kunci yang relevan seperti jasa website, web developer remote, dan integrasi AI.",
        },
      ],
    },
    pricing: {
      eyebrow: "Paket",
      title: "Paket yang bisa disesuaikan",
      subtitle: "Harga menyesuaikan ruang lingkup. Konsultasi awal gratis.",
      note: "Semua paket termasuk pendampingan rilis. Hosting, domain, dan pemakaian API AI ditagih terpisah oleh penyedianya.",
      plans: [
        {
          name: "Landing",
          tagline: "Untuk memperkenalkan usaha.",
          price: "Mulai Rp650rb",
          features: ["Satu halaman responsif", "Formulir dan WhatsApp", "SEO dasar"],
          cta: "Pilih Landing",
        },
        {
          name: "Integrasi AI & Web",
          tagline: "Website dengan asisten dan otomasi AI.",
          price: "Mulai Rp1,2jt",
          features: [
            "Website dan asisten AI terintegrasi",
            "Chatbot dari data Anda",
            "Pelatihan penggunaan",
          ],
          cta: "Pilih Integrasi AI & Web",
          featured: true,
        },
        {
          name: "Kustom",
          tagline:
            "Custom web atau web + otomasi AI. Harga menyesuaikan deskripsi — konsultasi via WhatsApp atau form.",
          price: "Sesuai deskripsi",
          features: [
            "Aplikasi web fullstack",
            "Integrasi API dan pembayaran",
            "Otomasi berbasis AI",
          ],
          cta: "Konsultasi via WA / Form",
        },
      ],
    },
    about: {
      eyebrow: "Tentang",
      title: "Tentang Optivdev",
      body: [
        "Optivdev adalah layanan web & AI yang bekerja secara remote dari Indonesia. Kami membantu bisnis, organisasi, dan komunitas membangun produk digital yang benar-benar dipakai — bukan sekadar tampil bagus.",
        "Anda berbicara langsung dengan orang yang mengerjakannya. Dari desain, kode, sampai server, semuanya ditangani satu tim.",
      ],
      values: [
        {
          title: "Satu tim dari desain sampai server",
          desc: "Anda tidak perlu menjadi penengah antar vendor.",
        },
        {
          title: "AI dipakai jika memang berguna",
          desc: "Kami mulai dari pekerjaan yang paling menyita waktu tim Anda.",
        },
        {
          title: "Kode dan akses jadi milik Anda",
          desc: "Serah terima lengkap dengan dokumentasi.",
        },
      ],
    },
    why: {
      eyebrow: "Kenapa kami",
      title: "Kenapa memilih Optivdev",
      subtitle: "Bukan janji manis — ini cara kami bekerja.",
      items: [
        {
          title: "Remote & responsif",
          desc: "Bekerja remote dari Indonesia, mudah dijangkau untuk bisnis dan komunitas di mana pun Anda berada.",
        },
        {
          title: "Transparan soal biaya",
          desc: "Rincian biaya dan batasan dijelaskan sejak awal, tanpa kejutan.",
        },
        {
          title: "Fokus pada hasil",
          desc: "Setiap fitur diarahkan ke masalah nyata yang ingin Anda selesaikan.",
        },
        {
          title: "Dukungan setelah rilis",
          desc: "Website dipasang, tim dilatih, dan kendala ditangani.",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Pertanyaan yang sering diajukan",
      items: [
        {
          q: "Berapa lama pengerjaannya?",
          a: "Tergantung ruang lingkup. Jadwal kami berikan setelah konsultasi.",
        },
        {
          q: "Apakah bisa menambah AI ke website lama?",
          a: "Bisa, selama sistemnya dapat dihubungkan. Kami cek dulu sebelum menawarkan.",
        },
        {
          q: "Apakah ada biaya bulanan?",
          a: "Hosting, domain, dan pemakaian API AI ditagih berkala oleh penyedianya. Rinciannya kami jelaskan di awal.",
        },
        {
          q: "Apakah kode sumbernya jadi milik saya?",
          a: "Ya. Setelah pelunasan, kode dan akses diserahkan lengkap dengan dokumentasi.",
        },
        {
          q: "Bisa bekerja sama secara remote?",
          a: "Bisa. Kami memang bekerja remote dari Indonesia, dengan sesi daring yang terjadwal.",
        },
      ],
    },
    contact: {
      eyebrow: "Kontak",
      title: "Ceritakan kebutuhan website Anda",
      subtitle:
        "Konsultasi awal untuk memahami ruang lingkup, perkiraan waktu, dan biaya.",
      whatsapp: "Chat lewat WhatsApp",
      form: {
        name: "Nama",
        email: "Email",
        phone: "WhatsApp",
        service: "Layanan",
        message: "Pesan",
        serviceOptions: [
          "Website company profile",
          "Toko online",
          "Dashboard / sistem internal",
          "Integrasi AI",
          "Belum tahu, butuh saran",
        ],
        namePh: "Nama Anda",
        emailPh: "nama@email.com",
        phonePh: "08xx xxxx xxxx",
        messagePh: "Ceritakan singkat kebutuhan Anda...",
        submit: "Kirim pesan",
        sending: "Mengirim...",
        success: "Terima kasih! Pesan Anda sudah terkirim. Kami akan segera menghubungi.",
        error: "Maaf, pesan gagal terkirim. Silakan coba lagi atau hubungi WhatsApp.",
        fallback: "Form belum aktif. Silakan hubungi kami lewat WhatsApp.",
        required: "Wajib diisi",
        invalidEmail: "Format email tidak valid",
      },
    },
    footer: {
      tagline: "Layanan web & AI remote dari Indonesia.",
      explore: "Jelajahi",
      contact: "Kontak",
      rights: "Seluruh hak cipta dilindungi.",
      built: "Dibangun dengan Next.js dari Indonesia.",
    },
    chat: {
      title: "Asisten Optivdev",
      subtitle: "Tanya asisten AI soal layanan, harga, atau proses.",
      launcher: "Tanya Asisten AI",
      suggestionsLabel: "Coba tanya:",
      greeting:
        "Halo! Saya asisten AI Optivdev. Mau tanya soal layanan website, integrasi AI, atau paket harga?",
      placeholder: "Tanya asisten AI...",
      send: "Kirim",
      demoNote: "Asisten AI — jawaban bisa kurang tepat, konfirmasi ke tim untuk kepastian.",
      suggestions: [
        "Layanan apa saja yang ada?",
        "Berapa perkiraan biayanya?",
        "Bisa integrasi AI ke website lama?",
        "Bisa buat toko online?",
        "Berapa lama pengerjaannya?",
      ],
      thinking: "Mengetik...",
      error: "Maaf, asisten sedang tidak tersedia. Silakan hubungi WhatsApp.",
      open: "Buka asisten",
      close: "Tutup asisten",
    },
  },
  en: {
    meta: {
      title: "Optivdev — Fullstack Web & AI Integration",
      description:
        "Optivdev is a remote web & AI service from Indonesia. Fullstack websites, online stores, dashboards, and AI integration for businesses, organizations, and communities across Indonesia.",
    },
    nav: [
      { href: "#layanan", label: "Services" },
      { href: "#proyek", label: "Work" },
      { href: "#proses", label: "Process" },
      { href: "#paket", label: "Pricing" },
      { href: "#tentang", label: "About" },
      { href: "#kontak", label: "Contact" },
    ],
    navCta: "Get in touch",
    langLabel: "Language",
    hero: {
      eyebrow: "A web & AI service from Indonesia",
      title: "Websites that work, with AI inside",
      subtitle:
        "Optivdev builds fullstack websites for businesses, organizations, and communities across Indonesia — then plants AI that answers customers, reads documents, and tidies your data.",
      ctaPrimary: "Book a consultation",
      ctaSecondary: "See pricing",
      chips: ["AI chatbot", "Online store", "Dashboard", "QRIS payments"],
      pills: ["React", "Next.js", "Go", "FastAPI", "PostgreSQL", "Gemini"],
      stats: [
        { value: "Fullstack", label: "From design to server" },
        { value: "AI-first", label: "Assistants people actually use" },
        { value: "Remote", label: "Working from Indonesia" },
      ],
    },
    services: {
      eyebrow: "What we build",
      title: "What we can build for you",
      subtitle:
        "Four patterns that most often help businesses work faster and cleaner.",
      cards: [
        {
          title: "AI customer assistant",
          desc: "Answers repeat questions from your product data, then hands off to a human when needed.",
          mock: "chat",
        },
        {
          title: "Business dashboard",
          desc: "Sales, stock, and reports on one readable screen.",
          mock: "bars",
        },
        {
          title: "Store & ordering",
          desc: "Catalog, QRIS payments, and automatic notifications.",
          mock: "orders",
        },
        {
          title: "Document Q&A",
          desc: "Your team just asks, without opening files one by one.",
          mock: "docs",
        },
      ],
    },
    pillars: {
      eyebrow: "Two services",
      title: "Two services that stand alone or combine",
      subtitle: "Start with what is urgent, add the rest whenever you like.",
      items: [
        {
          title: "Fullstack website build",
          desc: "Built around your workflow, not just a filled-in template.",
          points: [
            "Company profile and landing page",
            "Online store and ordering system",
            "Dashboard and internal systems",
          ],
        },
        {
          title: "AI integration",
          desc: "Added to a new website or a system already running.",
          points: [
            "Customer service assistant",
            "Q&A over company documents",
            "Automatic summaries and data processing",
          ],
        },
      ],
    },
    tech: {
      eyebrow: "Technology",
      title: "Technology we use",
      subtitle: "Chosen for speed, safety, and ease of maintenance.",
      items: techList,
    },
    projects: {
      eyebrow: "Portfolio",
      title: "Selected work",
      subtitle: "Real work and experiments in fullstack and AI.",
      note: "Some are exploration projects and community contributions, not paid client work.",
      viewCase: "View case study",
      visitDemo: "Open demo",
      visitCode: "View code",
      role: "Role",
      stack: "Stack",
      architecture: "Architecture",
      highlights: "Highlights",
      challenge: "Challenge",
      close: "Close",
      modalNote: "Short case study",
    },
    process: {
      eyebrow: "Process",
      title: "From first chat to launch",
      subtitle: "A clear path, with no surprises along the way.",
      steps: [
        {
          title: "Consultation",
          desc: "We map the problem, users, and business goals.",
        },
        {
          title: "Design",
          desc: "Flow and look are approved before any code.",
        },
        {
          title: "Development",
          desc: "You follow progress through a testable preview.",
        },
        {
          title: "Launch & support",
          desc: "We deploy, train your team, and handle issues.",
        },
      ],
    },
    seo: {
      eyebrow: "SEO",
      title: "SEO built in from day one",
      lead: "A great website still needs to be found. We shape structure, speed, and content so search engines can read it easily.",
      note: "SEO results usually show in months, and no one can guarantee first place.",
      points: [
        {
          title: "Technical SEO",
          desc: "Load speed, mobile view, sitemap, robots.txt, and structured data.",
        },
        {
          title: "On-page",
          desc: "Titles, descriptions, heading order, and internal links on every page.",
        },
        {
          title: "Content & keywords",
          desc: "Focused on relevant keywords like web development, remote web developer, and AI integration.",
        },
      ],
    },
    pricing: {
      eyebrow: "Pricing",
      title: "Packages you can adapt",
      subtitle: "Price follows scope. The first consultation is free.",
      note: "Every package includes launch support. Hosting, domains, and AI API usage are billed separately by their providers.",
      plans: [
        {
          name: "Landing",
          tagline: "To introduce your business.",
          price: "From Rp650K",
          features: ["One responsive page", "Form and WhatsApp", "Basic SEO"],
          cta: "Choose Landing",
        },
        {
          name: "AI & Web Integration",
          tagline: "A website with an AI assistant and automation.",
          price: "From Rp1.2M",
          features: [
            "Website and integrated AI assistant",
            "Chatbot trained on your data",
            "Usage training",
          ],
          cta: "Choose AI & Web Integration",
          featured: true,
        },
        {
          name: "Custom",
          tagline:
            "Custom web or web + AI automation. Price follows your brief — consult via WhatsApp or form.",
          price: "Based on brief",
          features: [
            "Fullstack web application",
            "API and payment integration",
            "AI-powered automation",
          ],
          cta: "Consult via WA / Form",
        },
      ],
    },
    about: {
      eyebrow: "About",
      title: "About Optivdev",
      body: [
        "Optivdev is a web & AI service working remotely from Indonesia. We help businesses, organizations, and communities build digital products people actually use — not just good-looking pages.",
        "You talk directly to the people doing the work. From design, code, to server, it is handled by one team.",
      ],
      values: [
        {
          title: "One team from design to server",
          desc: "No need to be the middleman between vendors.",
        },
        {
          title: "AI only when it is useful",
          desc: "We start from the work that eats your team's time.",
        },
        {
          title: "Code and access are yours",
          desc: "Handover comes complete with documentation.",
        },
      ],
    },
    why: {
      eyebrow: "Why us",
      title: "Why choose Optivdev",
      subtitle: "Not sweet promises — this is how we work.",
      items: [
        {
          title: "Remote & responsive",
          desc: "Working remotely from Indonesia, easy to reach for businesses and communities wherever you are.",
        },
        {
          title: "Transparent pricing",
          desc: "Costs and limits are explained upfront, with no surprises.",
        },
        {
          title: "Focused on outcomes",
          desc: "Every feature points at a real problem you want solved.",
        },
        {
          title: "Support after launch",
          desc: "We deploy, train your team, and handle issues.",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Frequently asked questions",
      items: [
        {
          q: "How long does it take?",
          a: "It depends on scope. We share a schedule after the consultation.",
        },
        {
          q: "Can you add AI to my existing website?",
          a: "Yes, as long as the system can be connected. We check first before offering.",
        },
        {
          q: "Are there monthly fees?",
          a: "Hosting, domains, and AI API usage are billed periodically by their providers. We explain the details upfront.",
        },
        {
          q: "Do I own the source code?",
          a: "Yes. After full payment, code and access are handed over with documentation.",
        },
        {
          q: "Can we work together remotely?",
          a: "Yes. We work remotely from Indonesia with scheduled online sessions.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Tell us about your website needs",
      subtitle:
        "An initial consultation to understand scope, timeline, and cost.",
      whatsapp: "Chat on WhatsApp",
      form: {
        name: "Name",
        email: "Email",
        phone: "WhatsApp",
        service: "Service",
        message: "Message",
        serviceOptions: [
          "Company profile website",
          "Online store",
          "Dashboard / internal system",
          "AI integration",
          "Not sure yet, need advice",
        ],
        namePh: "Your name",
        emailPh: "name@email.com",
        phonePh: "08xx xxxx xxxx",
        messagePh: "Briefly describe what you need...",
        submit: "Send message",
        sending: "Sending...",
        success: "Thank you! Your message has been sent. We will get back to you soon.",
        error: "Sorry, the message failed to send. Please try again or reach us on WhatsApp.",
        fallback: "The form is not active yet. Please reach us on WhatsApp.",
        required: "Required",
        invalidEmail: "Invalid email format",
      },
    },
    footer: {
      tagline: "A remote web & AI service from Indonesia.",
      explore: "Explore",
      contact: "Contact",
      rights: "All rights reserved.",
      built: "Built with Next.js from Indonesia.",
    },
    chat: {
      title: "Optivdev Assistant",
      subtitle: "Ask the AI assistant about services, pricing, or process.",
      launcher: "Ask the AI Assistant",
      suggestionsLabel: "Try asking:",
      greeting:
        "Hi! I am the Optivdev AI assistant. Want to ask about website services, AI integration, or pricing?",
      placeholder: "Ask the AI assistant...",
      send: "Send",
      demoNote: "AI assistant — answers may be imperfect, confirm with the team for certainty.",
      suggestions: [
        "What services do you offer?",
        "What is the estimated cost?",
        "Can you add AI to my existing site?",
        "Can you build an online store?",
        "How long does it take?",
      ],
      thinking: "Typing...",
      error: "Sorry, the assistant is unavailable. Please reach us on WhatsApp.",
      open: "Open assistant",
      close: "Close assistant",
    },
  },
};
