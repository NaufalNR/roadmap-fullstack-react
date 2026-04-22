import { useState } from "react";

const phases = [
  {
    id: 1,
    title: "Fondasi Kuat",
    subtitle: "Sebelum Wisuda (Semester 8)",
    duration: "0–3 Bulan",
    color: "#00D4FF",
    icon: "🎓",
    description:
      "Perkuat core skill yang sudah ada dan bangun portofolio pertama.",
    categories: [
      {
        name: "Frontend Essentials",
        icon: "🖥️",
        skills: [
          { name: "HTML5 & CSS3 Semantic", level: 90 },
          { name: "JavaScript ES6+", level: 85 },
          { name: "React.js / Vue.js", level: 75 },
          { name: "Responsive Design + Tailwind", level: 80 },
        ],
      },
      {
        name: "Backend Essentials",
        icon: "⚙️",
        skills: [
          { name: "Node.js + Express / Laravel", level: 70 },
          { name: "REST API Design", level: 75 },
          { name: "SQL (PostgreSQL / MySQL)", level: 70 },
          { name: "Git & Version Control", level: 85 },
        ],
      },
      {
        name: "Action Plan",
        icon: "🎯",
        skills: [
          {
            name: "Buat 2 proyek portofolio (fullstack)",
            level: 100,
            type: "task",
          },
          {
            name: "Aktif di GitHub — push code setiap hari",
            level: 100,
            type: "task",
          },
          {
            name: "Tulis 2-3 artikel di Medium/Hashnode",
            level: 100,
            type: "task",
          },
          { name: "Setup LinkedIn yang profesional", level: 100, type: "task" },
        ],
      },
    ],
  },
  {
    id: 2,
    title: "Siap Kerja",
    subtitle: "Memasuki Dunia Kerja",
    duration: "3–6 Bulan",
    color: "#7C3AED",
    icon: "💼",
    description:
      "Fokus pada skill yang paling dicari industri dan persiapan interview.",
    categories: [
      {
        name: "Tech Stack Pilihan",
        icon: "🔧",
        skills: [
          { name: "React + TypeScript", level: 75 },
          { name: "Next.js (SSR/SSG)", level: 65 },
          { name: "Node.js + Prisma ORM", level: 70 },
          { name: "Docker (basic)", level: 55 },
        ],
      },
      {
        name: "Soft Skills & Interview",
        icon: "🗣️",
        skills: [
          { name: "Problem Solving (LeetCode Easy-Med)", level: 70 },
          { name: "Komunikasi Teknis (diagram, dokumentasi)", level: 75 },
          { name: "Agile / Scrum dasar", level: 65 },
          { name: "Bahasa Inggris teknis", level: 70 },
        ],
      },
      {
        name: "Target Pencarian Kerja",
        icon: "🏹",
        skills: [
          { name: "Apply 10+ perusahaan per minggu", level: 100, type: "task" },
          {
            name: "Internship / freelance untuk pengalaman",
            level: 100,
            type: "task",
          },
          { name: "Ikut hackathon atau open source", level: 100, type: "task" },
          {
            name: "Network: komunitas tech lokal & Discord",
            level: 100,
            type: "task",
          },
        ],
      },
    ],
  },
  {
    id: 3,
    title: "Junior Developer",
    subtitle: "Tahun Pertama Bekerja",
    duration: "6–18 Bulan",
    color: "#10B981",
    icon: "🚀",
    description:
      "Belajar dari lingkungan profesional dan kembangkan ritme kerja yang produktif.",
    categories: [
      {
        name: "Skill Teknis Lanjutan",
        icon: "⚡",
        skills: [
          { name: "Testing (Jest, Cypress)", level: 65 },
          { name: "CI/CD (GitHub Actions)", level: 60 },
          { name: "Redis & Caching Strategy", level: 55 },
          { name: "Cloud Dasar (AWS/GCP/Vercel)", level: 60 },
        ],
      },
      {
        name: "Best Practices",
        icon: "✅",
        skills: [
          { name: "Clean Code & Code Review", level: 75 },
          { name: "Security dasar (OWASP)", level: 60 },
          { name: "Performance Optimization", level: 65 },
          { name: "Dokumentasi teknis yang baik", level: 70 },
        ],
      },
      {
        name: "Mindset Professional",
        icon: "🧠",
        skills: [
          {
            name: "Minta feedback secara aktif ke senior",
            level: 100,
            type: "task",
          },
          {
            name: "Catat progress dan buat learning log",
            level: 100,
            type: "task",
          },
          {
            name: "Jangan takut bertanya — ini waktunya belajar",
            level: 100,
            type: "task",
          },
          {
            name: "Mulai mentoring junior/teman kuliah",
            level: 100,
            type: "task",
          },
        ],
      },
    ],
  },
  {
    id: 4,
    title: "Mid-Level Developer",
    subtitle: "Membangun Keahlian Spesifik",
    duration: "18–36 Bulan",
    color: "#F59E0B",
    icon: "⭐",
    description:
      "Pilih spesialisasi, tingkatkan sistem thinking, dan mulai beri dampak lebih besar.",
    categories: [
      {
        name: "Arsitektur & Sistem",
        icon: "🏗️",
        skills: [
          { name: "System Design dasar", level: 70 },
          { name: "Microservices / Monolith tradeoffs", level: 65 },
          { name: "Database design & optimisasi query", level: 72 },
          { name: "Message Queue (RabbitMQ/Kafka)", level: 55 },
        ],
      },
      {
        name: "Spesialisasi (pilih satu jalur)",
        icon: "🎨",
        skills: [
          { name: "Full Stack → SaaS / Product", level: 80, type: "choice" },
          {
            name: "Frontend → React Ecosystem Specialist",
            level: 80,
            type: "choice",
          },
          { name: "Backend → API / Infra Engineer", level: 80, type: "choice" },
          { name: "Full Stack → Tech Lead track", level: 80, type: "choice" },
        ],
      },
      {
        name: "Karir & Finansial",
        icon: "💰",
        skills: [
          {
            name: "Negosiasi gaji dengan percaya diri",
            level: 100,
            type: "task",
          },
          {
            name: "Remote job / startup / korporat — evaluasi ulang",
            level: 100,
            type: "task",
          },
          {
            name: "Freelance side project jika memungkinkan",
            level: 100,
            type: "task",
          },
          {
            name: "Bangun personal brand (konten / talk)",
            level: 100,
            type: "task",
          },
        ],
      },
    ],
  },
];

const tips = [
  {
    icon: "🔥",
    text: "Konsistensi > Intensitas. 1 jam sehari lebih baik dari belajar 8 jam seminggu sekali.",
  },
  {
    icon: "🛠️",
    text: "Build things. Belajar teori itu perlu, tapi proyek nyata adalah guru terbaik.",
  },
  {
    icon: "🤝",
    text: "Network itu aset. Banyak lowongan kerja tidak diposting — dapat dari kenalan.",
  },
  {
    icon: "📚",
    text: "Baca dokumentasi resmi dulu sebelum tutorial YouTube. Ini bedakan junior dan senior.",
  },
  {
    icon: "🧪",
    text: "Gagal cepat, belajar cepat. Error bukan musuh, itu tanda kamu sedang berkembang.",
  },
  {
    icon: "💡",
    text: "T-shaped skill: dalam di satu hal, luas di banyak hal. Jangan jadi generalis tanpa kedalaman.",
  },
];

const SkillBar = ({ skill }) => {
  const isTask = skill.type === "task";
  const isChoice = skill.type === "choice";

  if (isTask) {
    return (
      <div className="flex items-start gap-2 py-1">
        <span style={{ color: "#10B981", fontSize: "14px", marginTop: "1px" }}>
          ✓
        </span>
        <span style={{ fontSize: "13px", color: "#CBD5E1", lineHeight: "1.4" }}>
          {skill.name}
        </span>
      </div>
    );
  }

  if (isChoice) {
    return (
      <div className="flex items-start gap-2 py-1">
        <span style={{ color: "#F59E0B", fontSize: "14px", marginTop: "1px" }}>
          ◆
        </span>
        <span style={{ fontSize: "13px", color: "#CBD5E1", lineHeight: "1.4" }}>
          {skill.name}
        </span>
      </div>
    );
  }

  return (
    <div style={{ marginBottom: "10px" }}>
      <div className="flex justify-between" style={{ marginBottom: "4px" }}>
        <span style={{ fontSize: "13px", color: "#CBD5E1" }}>{skill.name}</span>
        <span style={{ fontSize: "12px", color: "#64748B" }}>
          {skill.level}%
        </span>
      </div>
      <div
        style={{
          background: "#1E293B",
          borderRadius: "4px",
          height: "6px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${skill.level}%`,
            height: "100%",
            background: "linear-gradient(90deg, #00D4FF, #7C3AED)",
            borderRadius: "4px",
            transition: "width 1s ease",
          }}
        />
      </div>
    </div>
  );
};

export default function RoadmapApp() {
  const [activePhase, setActivePhase] = useState(0);
  const phase = phases[activePhase];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#020617",
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
        color: "#E2E8F0",
        padding: "0",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .phase-btn:hover { transform: translateY(-2px); }
        .tip-card:hover { transform: translateY(-3px); border-color: rgba(0,212,255,0.4) !important; }
        .cat-card:hover { border-color: rgba(124,58,237,0.5) !important; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0F172A; }
        ::-webkit-scrollbar-thumb { background: #334155; border-radius: 3px; }
      `}</style>

      {/* Header */}
      <div
        style={{
          background:
            "linear-gradient(135deg, #0F172A 0%, #1E1B4B 50%, #0F172A 100%)",
          padding: "48px 24px 40px",
          textAlign: "center",
          borderBottom: "1px solid #1E293B",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage:
              "radial-gradient(circle at 20% 50%, rgba(0,212,255,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(124,58,237,0.08) 0%, transparent 50%)",
          }}
        />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              display: "inline-block",
              background: "rgba(0,212,255,0.1)",
              border: "1px solid rgba(0,212,255,0.3)",
              borderRadius: "100px",
              padding: "6px 16px",
              fontSize: "12px",
              color: "#00D4FF",
              marginBottom: "16px",
              letterSpacing: "1px",
              fontWeight: 500,
            }}
          >
            🎓 UNTUK MAHASISWA SEMESTER 8
          </div>
          <h1
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(28px, 5vw, 52px)",
              fontWeight: 700,
              background:
                "linear-gradient(135deg, #FFFFFF 0%, #00D4FF 50%, #7C3AED 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              lineHeight: 1.1,
              marginBottom: "12px",
            }}
          >
            Full Stack Developer
            <br />
            Roadmap 2025
          </h1>
          <p
            style={{
              color: "#64748B",
              fontSize: "16px",
              maxWidth: "500px",
              margin: "0 auto",
            }}
          >
            Dari bangku kuliah ke dunia kerja — langkah demi langkah, realistis
            dan terukur.
          </p>
        </div>
      </div>

      {/* Phase Selector */}
      <div
        style={{ padding: "32px 24px 0", maxWidth: "1000px", margin: "0 auto" }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "12px",
            marginBottom: "32px",
          }}
        >
          {phases.map((p, i) => (
            <button
              key={p.id}
              className="phase-btn"
              onClick={() => setActivePhase(i)}
              style={{
                background:
                  activePhase === i
                    ? `linear-gradient(135deg, ${p.color}20, ${p.color}10)`
                    : "#0F172A",
                border: `1px solid ${activePhase === i ? p.color : "#1E293B"}`,
                borderRadius: "12px",
                padding: "16px",
                cursor: "pointer",
                transition: "all 0.2s ease",
                textAlign: "left",
              }}
            >
              <div style={{ fontSize: "24px", marginBottom: "8px" }}>
                {p.icon}
              </div>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: activePhase === i ? p.color : "#94A3B8",
                  marginBottom: "2px",
                }}
              >
                {p.title}
              </div>
              <div style={{ fontSize: "11px", color: "#475569" }}>
                {p.duration}
              </div>
            </button>
          ))}
        </div>

        {/* Active Phase Detail */}
        <div
          style={{
            background: "#0F172A",
            border: `1px solid ${phase.color}40`,
            borderRadius: "20px",
            padding: "28px",
            marginBottom: "32px",
          }}
        >
          <div
            className="flex items-center gap-3"
            style={{ marginBottom: "8px" }}
          >
            <span style={{ fontSize: "32px" }}>{phase.icon}</span>
            <div>
              <h2
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "22px",
                  fontWeight: 700,
                  color: phase.color,
                }}
              >
                {phase.title}
              </h2>
              <div style={{ fontSize: "13px", color: "#475569" }}>
                {phase.subtitle} · {phase.duration}
              </div>
            </div>
          </div>
          <p
            style={{
              color: "#94A3B8",
              fontSize: "14px",
              marginBottom: "24px",
              lineHeight: "1.6",
            }}
          >
            {phase.description}
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "16px",
            }}
          >
            {phase.categories.map((cat, j) => (
              <div
                key={j}
                className="cat-card"
                style={{
                  background: "#020617",
                  border: "1px solid #1E293B",
                  borderRadius: "14px",
                  padding: "20px",
                  transition: "border-color 0.2s ease",
                }}
              >
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#E2E8F0",
                    marginBottom: "16px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span>{cat.icon}</span> {cat.name}
                </div>
                {cat.skills.map((skill, k) => (
                  <SkillBar key={k} skill={skill} />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Visual */}
        <div style={{ marginBottom: "32px" }}>
          <h3
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "16px",
              fontWeight: 600,
              color: "#94A3B8",
              marginBottom: "16px",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            Timeline Overview
          </h3>
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                top: "20px",
                left: "0",
                right: "0",
                height: "2px",
                background: "#1E293B",
              }}
            />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "8px",
                position: "relative",
              }}
            >
              {phases.map((p, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div
                    onClick={() => setActivePhase(i)}
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: activePhase === i ? p.color : "#1E293B",
                      border: `2px solid ${p.color}`,
                      margin: "0 auto 12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "18px",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                      position: "relative",
                      zIndex: 1,
                    }}
                  >
                    {p.icon}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: p.color,
                      fontWeight: 600,
                      marginBottom: "2px",
                    }}
                  >
                    {p.title}
                  </div>
                  <div style={{ fontSize: "11px", color: "#475569" }}>
                    {p.duration}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tips Section */}
        <div style={{ marginBottom: "48px" }}>
          <h3
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "16px",
              fontWeight: 600,
              color: "#94A3B8",
              marginBottom: "16px",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            💡 Tips Penting
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "12px",
            }}
          >
            {tips.map((tip, i) => (
              <div
                key={i}
                className="tip-card"
                style={{
                  background: "#0F172A",
                  border: "1px solid #1E293B",
                  borderRadius: "12px",
                  padding: "16px",
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                  transition: "all 0.2s ease",
                  cursor: "default",
                }}
              >
                <span style={{ fontSize: "20px", flexShrink: 0 }}>
                  {tip.icon}
                </span>
                <span
                  style={{
                    fontSize: "13px",
                    color: "#94A3B8",
                    lineHeight: "1.5",
                  }}
                >
                  {tip.text}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            padding: "24px",
            borderTop: "1px solid #1E293B",
            color: "#334155",
            fontSize: "12px",
            marginBottom: "24px",
          }}
        >
          Roadmap ini adalah panduan umum. Sesuaikan dengan kondisi, passion,
          dan peluang yang ada di sekitarmu. 🚀
        </div>
      </div>
    </div>
  );
}
