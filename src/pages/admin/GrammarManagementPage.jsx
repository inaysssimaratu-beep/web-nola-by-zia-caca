
import { useMemo, useState } from "react";
import {
  BookOpen,
  Layers,
  FileText,
  ClipboardList,
  Search,
  ChevronRight,
  ArrowLeft,
  X,
  GraduationCap,
  BookMarked,
  ListFilter,
  Eye,
} from "lucide-react";

import "./GrammarManagementPage.css";

// Topik asli dari dummy_grammar.dart Flutter NOLA
const grammarTopics = [
  {
    id: "basic_sentence",
    title: "Basic Sentence",
    description: "Learn the basics of English sentences.",
    icon: "sentence",
  },
  {
    id: "to_be",
    title: "To Be",
    description: "Learn how to use am, is, and are.",
    icon: "to_be",
  },
  {
    id: "simple_present",
    title: "Simple Present",
    description: "Talk about habits, routines, and general facts.",
    icon: "present",
  },
  {
    id: "present_continuous",
    title: "Present Continuous",
    description: "Talk about actions happening now.",
    icon: "continuous",
  },
  {
    id: "simple_past",
    title: "Simple Past",
    description: "Talk about actions that happened in the past.",
    icon: "past",
  },
  {
    id: "future_tense",
    title: "Future Tense",
    description: "Talk about future plans and events.",
    icon: "future",
  },
  {
    id: "past_continuous",
    title: "Past Continuous",
    description: "Talk about actions happening in the past.",
    icon: "continuous",
  },
  {
    id: "present_perfect",
    title: "Present Perfect",
    description: "Talk about experiences and past actions.",
    icon: "present",
  },
  {
    id: "modal_verbs",
    title: "Modal Verbs",
    description: "Learn how to use can, could, should, and must.",
    icon: "to_be",
  },
  {
    id: "comparative_superlative",
    title: "Comparative & Superlative",
    description: "Compare people, places, and things.",
    icon: "future",
  },
];

const tabs = [
  { id: "overview", label: "Overview", icon: Layers },
  { id: "topics", label: "Topics", icon: BookOpen },
  { id: "terms", label: "Terms", icon: BookMarked },
  { id: "questions", label: "Questions", icon: ClipboardList },
];

function GrammarManagementPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [selectedTopic, setSelectedTopic] = useState(null);

  const filteredTopics = useMemo(() => {
    const keyword = search.toLowerCase();

    return grammarTopics.filter(
      (topic) =>
        topic.title.toLowerCase().includes(keyword) ||
        topic.description.toLowerCase().includes(keyword)
    );
  }, [search]);

  const openTopics = () => {
    setActiveTab("topics");
    setSelectedTopic(null);
  };

  return (
    <main className="grammar-page">

      {/* HEADER */}
      <header className="grammar-header">
        <div>
          <a href="/admin/dashboard" className="grammar-back">
            <ArrowLeft size={16} />
            Kembali ke Dashboard
          </a>

          <span className="grammar-eyebrow">
            NOLA ADMINISTRATION
          </span>

          <h1>Grammar Management</h1>

          <p>
            Kelola kurikulum, topik, istilah, dan soal Grammar NOLA.
          </p>
        </div>

        <div className="grammar-header-icon">
          <GraduationCap size={27} />
        </div>
      </header>

      {/* NAVIGATION TABS */}
      <nav className="grammar-tabs">
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              className={`grammar-tab ${
                activeTab === tab.id ? "active" : ""
              }`}
              onClick={() => {
                setActiveTab(tab.id);
                setSelectedTopic(null);
                setSearch("");
              }}
            >
              <Icon size={17} />
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* OVERVIEW */}
      {activeTab === "overview" && (
        <>
          <section className="grammar-welcome">
            <div>
              <span>GRAMMAR LEARNING MANAGEMENT</span>
              <h2>Build better English foundations.</h2>
              <p>
                Kelola materi Grammar untuk mendukung perjalanan
                belajar bahasa Inggris pengguna NOLA.
              </p>

              <button
                className="grammar-primary-button"
                onClick={openTopics}
              >
                Lihat Daftar Topik
                <ChevronRight size={17} />
              </button>
            </div>

            <div className="grammar-welcome-icon">
              <BookOpen size={76} />
            </div>
          </section>

          <section className="grammar-stats">
            <article className="grammar-stat-card">
              <div className="grammar-stat-icon">
                <BookOpen size={21} />
              </div>
              <span>Total Topik</span>
              <strong>10</strong>
              <small>Topik dari aplikasi Flutter</small>
            </article>

            <article className="grammar-stat-card">
              <div className="grammar-stat-icon">
                <BookMarked size={21} />
              </div>
              <span>Grammar Terms</span>
              <strong>—</strong>
              <small>Data dari database</small>
            </article>

            <article className="grammar-stat-card">
              <div className="grammar-stat-icon">
                <ClipboardList size={21} />
              </div>
              <span>Grammar Questions</span>
              <strong>—</strong>
              <small>Data dari database</small>
            </article>

            <article className="grammar-stat-card">
              <div className="grammar-stat-icon">
                <Layers size={21} />
              </div>
              <span>Curriculum Levels</span>
              <strong>—</strong>
              <small>Data dari database</small>
            </article>
          </section>

          <section className="grammar-content-card">
            <div className="grammar-section-heading">
              <div>
                <h2>Topik Grammar</h2>
                <p>Daftar topik yang digunakan aplikasi NOLA.</p>
              </div>

              <button
                className="grammar-text-button"
                onClick={openTopics}
              >
                Lihat Semua
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="grammar-topic-preview">
              {grammarTopics.slice(0, 4).map((topic, index) => (
                <button
                  key={topic.id}
                  className="grammar-preview-item"
                  onClick={() => {
                    setSelectedTopic(topic);
                    setActiveTab("topics");
                  }}
                >
                  <span className="grammar-topic-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div>
                    <strong>{topic.title}</strong>
                    <span>{topic.description}</span>
                  </div>

                  <ChevronRight size={18} />
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      {/* TOPICS */}
      {activeTab === "topics" && (
        <section className="grammar-content-card">
          {selectedTopic ? (
            <div className="grammar-topic-detail">

              <button
                className="grammar-detail-back"
                onClick={() => setSelectedTopic(null)}
              >
                <ArrowLeft size={16} />
                Kembali ke daftar topik
              </button>

              <div className="grammar-detail-icon">
                <BookOpen size={30} />
              </div>

              <span className="grammar-eyebrow">
                GRAMMAR TOPIC DETAIL
              </span>

              <h2>{selectedTopic.title}</h2>

              <p>{selectedTopic.description}</p>

              <div className="grammar-detail-information">
                <div>
                  <span>Topic ID</span>
                  <strong>{selectedTopic.id}</strong>
                </div>

                <div>
                  <span>Icon Identifier</span>
                  <strong>{selectedTopic.icon}</strong>
                </div>

                <div>
                  <span>Sumber</span>
                  <strong>Flutter Dummy Grammar</strong>
                </div>
              </div>

              <div className="grammar-detail-note">
                <BookMarked size={18} />
                <div>
                  <strong>Materi pembelajaran</strong>
                  <p>
                    Detail materi dan Grammar Terms dapat
                    ditampilkan setelah data database dimuat.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="grammar-section-heading">
                <div>
                  <h2>Daftar Topik Grammar</h2>
                  <p>
                    10 topik berdasarkan source code aplikasi Flutter NOLA.
                  </p>
                </div>

                <span className="grammar-count">
                  {filteredTopics.length} Topik
                </span>
              </div>

              <div className="grammar-search">
                <Search size={18} />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari topik Grammar..."
                />

                {search && (
                  <button
                    onClick={() => setSearch("")}
                    aria-label="Hapus pencarian"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="grammar-topic-list">
                {filteredTopics.map((topic, index) => (
                  <button
                    className="grammar-topic-row"
                    key={topic.id}
                    onClick={() => setSelectedTopic(topic)}
                  >
                    <div className="grammar-topic-number">
                      {String(
                        grammarTopics.indexOf(topic) + 1
                      ).padStart(2, "0")}
                    </div>

                    <div className="grammar-topic-info">
                      <strong>{topic.title}</strong>
                      <span>{topic.description}</span>
                    </div>

                    <span className="grammar-topic-code">
                      {topic.id}
                    </span>

                    <ChevronRight size={19} />
                  </button>
                ))}

                {filteredTopics.length === 0 && (
                  <div className="grammar-empty">
                    <Search size={30} />
                    <strong>Topik tidak ditemukan</strong>
                    <span>Coba kata kunci lainnya.</span>
                  </div>
                )}
              </div>
            </>
          )}
        </section>
      )}

      {/* TERMS */}
      {activeTab === "terms" && (
        <section className="grammar-content-card">
          <div className="grammar-section-heading">
            <div>
              <h2>Grammar Terms</h2>
              <p>
                Pengelolaan istilah Grammar yang tersedia di database.
              </p>
            </div>
            <BookMarked size={25} className="grammar-heading-icon" />
          </div>

          <div className="grammar-information-banner">
            <BookMarked size={22} />
            <div>
              <strong>Struktur Grammar Terms tersedia</strong>
              <p>
                Backend menyediakan daftar istilah, detail istilah,
                dan relasi istilah dengan topik Grammar.
              </p>
            </div>
          </div>

          <div className="grammar-empty-state">
            <FileText size={38} />
            <h3>Data istilah belum dimuat</h3>
            <p>
              Tampilan daftar istilah akan diisi dari endpoint
              GET /grammar/terms ketika integrasi backend dilakukan.
            </p>
          </div>
        </section>
      )}

      {/* QUESTIONS */}
      {activeTab === "questions" && (
        <section className="grammar-content-card">
          <div className="grammar-section-heading">
            <div>
              <h2>Grammar Questions</h2>
              <p>
                Pengelolaan latihan soal Grammar NOLA.
              </p>
            </div>
            <ClipboardList size={25} className="grammar-heading-icon" />
          </div>

          <div className="grammar-information-banner">
            <ClipboardList size={22} />
            <div>
              <strong>Struktur soal tersedia di backend</strong>
              <p>
                Backend menyediakan kode soal, CEFR, difficulty,
                question type, pertanyaan, pilihan A–D, dan explanation.
              </p>
            </div>
          </div>

          <div className="grammar-empty-state">
            <ListFilter size={38} />
            <h3>Data soal belum dimuat</h3>
            <p>
              Daftar soal akan diisi dari endpoint
              GET /grammar/questions ketika integrasi backend dilakukan.
            </p>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="grammar-footer">
        © 2026 NOLA Learning Platform · Grammar Management
      </footer>
    </main>
  );
}

export default GrammarManagementPage;
