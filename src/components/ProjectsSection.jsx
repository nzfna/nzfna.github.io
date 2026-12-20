import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Images, X } from "lucide-react";

const nexaShots = [
  ["/works/nexa-web.png", "Lecturer dashboard — web"],
  ["/works/nexa-mobile/01_splash_mark.png", "Splash — mark"],
  ["/works/nexa-mobile/02_splash_wordmark.png", "Splash — wordmark"],
  ["/works/nexa-mobile/03_login.png", "Login"],
  ["/works/nexa-mobile/04_forgot_password.png", "Lupa password"],
  ["/works/nexa-mobile/04b_forgot_password_step2.png", "Lupa password — step 2"],
  ["/works/nexa-mobile/04c_forgot_password_step3.png", "Lupa password — step 3"],
  ["/works/nexa-mobile/05_dashboard.png", "Dashboard mahasiswa"],
  ["/works/nexa-mobile/06_dashboard_courses.png", "Mata kuliah"],
  ["/works/nexa-mobile/07_grade_list.png", "Daftar nilai"],
  ["/works/nexa-mobile/08_grade_detail.png", "Detail nilai"],
  ["/works/nexa-mobile/09_attend_list.png", "Daftar presensi"],
  ["/works/nexa-mobile/10_attend_detail.png", "Detail presensi"],
  ["/works/nexa-mobile/11_feedback_list.png", "Daftar feedback"],
  ["/works/nexa-mobile/12_feedback_detail.png", "Detail feedback"],
  ["/works/nexa-mobile/13_chatbot.png", "Chatbot"],
  ["/works/nexa-mobile/14_chatbot_commands.png", "Perintah chatbot"],
  ["/works/nexa-mobile/15_chatbot_reply.png", "Balasan chatbot"],
].map(([src, label]) => ({ src, label }));

const projects = [
  {
    id: "01",
    name: "NEXA",
    role: "Full-Stack · Team",
    year: "2026",
    featured: true,
    status: "Live",
    tags: ["Node.js", "Sequelize", "Flutter", "React", "WebSocket"],
    desc: "Academic assistant monorepo: Express/MySQL API, Flutter app for students and a React dashboard for lecturers. Grades, attendance, feedback and chatbot, synced in real time.",
    live: "https://nexaacademik.web.id",
    href: "https://github.com/KurokiTora/NEXA-/tree/nzfa-work",
    img: "/works/nexa-web.png",
    gallery: nexaShots,
  },
  {
    id: "02",
    name: "Pandan Jogja",
    role: "Web App",
    year: "2026",
    featured: true,
    status: "Live",
    tags: ["Next.js 16", "Tailwind", "Neon", "JWT"],
    desc: "Homestay booking with a playful door-picker: choose a room, see the details, schedule a survey, then chat the owner on WhatsApp. Owner dashboard with JWT login.",
    live: "https://pandanjogja.vercel.app",
    href: "https://github.com/nzfna/pandanjogja",
    img: "/works/pandan-jogja.png",
  },
  {
    id: "03",
    name: "WarungFlow",
    role: "Web App",
    year: "2026",
    featured: true,
    status: "Live",
    tags: ["Next.js", "Express", "Neon", "JWT", "Monorepo"],
    desc: "Warung finance tracker that separates money into four pockets — modal, operasional, gaji owner and tumbuh — with stock, checkout and daily close. pnpm monorepo on Vercel.",
    live: "https://warungflow-cybq.vercel.app",
    href: "https://github.com/nzfna/warungflow",
    img: "/works/warungflow.png",
  },
  {
    id: "04",
    name: "PinjamKita",
    role: "Web App",
    year: "2026",
    status: "Live",
    tags: ["Next.js 15", "Neon", "Google OAuth", "Tailwind"],
    desc: "Borrow, don't buy: students search and reserve tents, projectors and cameras. Google login, an order-status workflow and WhatsApp pickup coordination.",
    live: "https://pinjamkita.vercel.app",
    href: "https://github.com/nzfna/pinjamkita",
    img: "/works/pinjamkita.png",
  },
  {
    id: "05",
    name: "SengEling",
    role: "Android App",
    year: "2026",
    status: "Android",
    tags: ["Kotlin", "Jetpack Compose", "Room", "WorkManager"],
    desc: "Offline-first daily planner: focus tasks, recurring agenda reminders, prayer/health trackers, finance and stock notes, with notifications that survive reboot.",
    img: "/works/seng-eling.jpeg",
  },
  {
    id: "06",
    name: "Thrift Mania SmartStore",
    role: "Web App",
    year: "2026",
    status: "Live",
    tags: ["Next.js", "Dashboard", "Inventory"],
    desc: "Thrift-store operations dashboard: stock, purchasing, sorting & barcode, price grading, profit simulation, suppliers, aging alerts and reports.",
    live: "https://smartstore-ebon.vercel.app",
    img: "/works/smartstore.png",
  },
  {
    id: "07",
    name: "Sholat Tracker Bot",
    role: "Telegram Bot",
    year: "2026",
    status: "Bot",
    tags: ["Telegram", "Reminder", "Scheduler"],
    desc: "Telegram bot for prayer tracking: daily schedule, reminder ticks, a /status health check and gentle follow-ups so the sholat log stays on track.",
    img: "/works/sholat-tracker.jpeg",
  },
  {
    id: "08",
    name: "Customer Care Ticketing System",
    role: "Full-Stack · Solo",
    year: "2026",
    tags: ["Spring Boot 3.5", "Angular 17", "MySQL", "JWT", "JPQL"],
    desc: "Aplikasi web ticketing end-to-end dengan arsitektur Controller → Service → Repository, JWT auth, role-based access (Customer/Agent), dan JPQL query dinamis.",
    href: "https://github.com/nzfna/custemer-care",
    img: "/custemer-care.png",
  },
  {
    id: "09",
    name: "Greenvest.co",
    role: "Lead Dev · Team of 3",
    year: "2026",
    tags: ["Laravel 11", "Alpine.js", "Tailwind", "Pest", "Playwright"],
    desc: "Platform edukasi investasi hijau dengan device fingerprinting anti-spam (12+ signals SHA-256), gamifikasi literasi mingguan, dan simulasi compound interest.",
    href: "https://github.com/nzfna/Greenvest",
    img: "/greenvest.co.png",
  },
];

const ProjectsSection = () => {
  const [openProject, setOpenProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const gallery = openProject?.gallery ?? [];

  useEffect(() => {
    if (!openProject) return;

    const onKey = (e) => {
      if (e.key === "Escape") setOpenProject(null);
      if (e.key === "ArrowRight") {
        setActiveImage((i) => (i + 1) % openProject.gallery.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveImage((i) => (i - 1 + openProject.gallery.length) % openProject.gallery.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [openProject]);

  const openGallery = (p) => {
    setActiveImage(0);
    setOpenProject(p);
  };

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 px-6 md:px-12 border-t border-app"
      data-testid="projects-section"
    >
      <div className="flex items-center justify-between mb-6">
        <span className="section-label">04 · Works</span>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted hidden md:block">/ 2024 — 2026</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14 md:mb-20">
        <h2 className="font-display uppercase tracking-tighter leading-[0.95] text-3xl md:text-5xl">
          Things I <span className="text-accent">shipped.</span>
        </h2>
        <p className="text-muted text-sm md:text-base max-w-md">
          Real projects, live on the web — plus a few older experiments at the bottom of the stack.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {projects.map((p, idx) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: (idx % 3) * 0.1, ease: [0.76, 0, 0.24, 1] }}
            className={`group flex flex-col border border-app bg-surface hover:border-accent transition-colors duration-500 ${
              p.featured ? "md:col-span-2 lg:col-span-1" : ""
            }`}
            data-testid={`project-row-${p.id}`}
          >
            <button
              type="button"
              onClick={() => (p.gallery ? openGallery(p) : p.live && window.open(p.live, "_blank", "noreferrer"))}
              aria-label={p.gallery ? `Lihat galeri ${p.name}` : `Buka ${p.name}`}
              className={`relative block w-full overflow-hidden border-b border-app ${
                p.featured ? "h-56 md:h-64" : "h-52"
              }`}
            >
              <img
                src={p.img}
                alt={`Tampilan ${p.name}`}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.2em] bg-black/70 text-white px-2 py-1">
                {p.status || "Source"}
              </span>
              {p.gallery && (
                <span className="absolute bottom-3 right-3 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] bg-black/70 text-white px-2 py-1">
                  <Images size={12} /> {p.gallery.length} shots
                </span>
              )}
            </button>

            <div className="flex flex-col flex-1 p-5 md:p-6">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display uppercase tracking-tighter leading-none text-2xl md:text-3xl group-hover:text-accent transition-colors">
                  {p.name}
                </h3>
                <span className="font-mono text-xs text-muted pt-1">{p.id}</span>
              </div>

              <p className="mt-4 text-muted text-sm leading-relaxed flex-1">{p.desc}</p>

              <div className="flex flex-wrap gap-2 mt-5">
                {p.tags.map((t) => (
                  <span key={t} className="font-mono text-[10px] uppercase tracking-widest border border-app px-2 py-1">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-app flex items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-muted">{p.role}</div>
                  <div className="font-mono text-sm">{p.year}</div>
                </div>
                <div className="flex items-center gap-2">
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest border border-app px-2 py-1.5 hover:bg-accent hover:border-accent hover:text-white transition-colors"
                      aria-label={`Live demo ${p.name}`}
                    >
                      Live <ArrowUpRight size={12} />
                    </a>
                  )}
                  {p.href && (
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest border border-app px-2 py-1.5 hover:bg-accent hover:border-accent hover:text-white transition-colors"
                      aria-label={`Source code ${p.name}`}
                    >
                      <Github size={12} /> Code
                    </a>
                  )}
                  {p.gallery && (
                    <button
                      type="button"
                      onClick={() => openGallery(p)}
                      className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest border border-app px-2 py-1.5 hover:bg-accent hover:border-accent hover:text-white transition-colors"
                      aria-label={`Buka galeri ${p.name}`}
                    >
                      <Images size={12} /> Gallery
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <AnimatePresence>
        {openProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-sm"
            onClick={() => setOpenProject(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Galeri ${openProject.name}`}
            data-testid="works-gallery"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
              className="w-full max-w-5xl text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <div>
                  <div className="font-display uppercase tracking-tighter text-xl md:text-2xl">{openProject.name}</div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 mt-1">
                    {activeImage + 1} / {gallery.length} · {gallery[activeImage]?.label}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenProject(null)}
                  className="w-10 h-10 border border-white/25 flex items-center justify-center hover:bg-accent hover:border-accent transition-colors"
                  aria-label="Tutup galeri"
                  data-testid="gallery-close"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="relative h-[50vh] md:h-[62vh] border border-white/15 bg-[#0a0a0a] flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={gallery[activeImage].src}
                    src={gallery[activeImage].src}
                    alt={gallery[activeImage].label}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="max-h-full max-w-full object-contain"
                  />
                </AnimatePresence>
                <button
                  type="button"
                  onClick={() => setActiveImage((i) => (i - 1 + gallery.length) % gallery.length)}
                  className="absolute left-2 md:left-4 w-10 h-10 border border-white/25 bg-black/60 flex items-center justify-center hover:bg-accent hover:border-accent transition-colors"
                  aria-label="Screenshot sebelumnya"
                  data-testid="gallery-prev"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImage((i) => (i + 1) % gallery.length)}
                  className="absolute right-2 md:right-4 w-10 h-10 border border-white/25 bg-black/60 flex items-center justify-center hover:bg-accent hover:border-accent transition-colors"
                  aria-label="Screenshot berikutnya"
                  data-testid="gallery-next"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="flex gap-2 overflow-x-auto py-3">
                {gallery.map((shot, i) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`shrink-0 w-16 h-14 border-2 overflow-hidden transition-colors ${
                      i === activeImage ? "border-accent" : "border-white/20 hover:border-white/60"
                    }`}
                    aria-label={`Lihat ${shot.label}`}
                  >
                    <img src={shot.src} alt="" className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
                <span>← → untuk navigasi · Esc untuk tutup</span>
                {openProject.live && (
                  <a href={openProject.live} target="_blank" rel="noreferrer" className="hover:text-accent">
                    Live demo ↗
                  </a>
                )}
                {openProject.href && (
                  <a href={openProject.href} target="_blank" rel="noreferrer" className="hover:text-accent">
                    Source ↗
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
