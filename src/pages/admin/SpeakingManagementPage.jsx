
import { useMemo, useState } from "react";
import {
  BookOpen,
  Mic,
  MessageSquareText,
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  X,
  ArrowLeft,
  ChevronRight,
  Volume2,
  Headphones,
  ChartNoAxesCombined,
} from "lucide-react";

import "./SpeakingManagementPage.css";

// Data simulasi berdasarkan speaking_dummy_data.dart
const initialPassages = [
  {
    id: "demo-1",
    title: "Perkenalan",
    description: "Practice introducing yourself in English.",
    category: "Introducing Yourself",
    difficulty: "Beginner",
    passing_score: 70,
    is_active: true,
    sentences: [
      { id: "s1", sentence_text: "Hello! My name is Sarah.", translation_id: "Halo! Namaku Sarah.", audio_url: "", sentence_order: 1 },
      { id: "s2", sentence_text: "I am 17 years old.", translation_id: "Aku berusia 17 tahun.", audio_url: "", sentence_order: 2 },
      { id: "s3", sentence_text: "I live in Jakarta.", translation_id: "Aku tinggal di Jakarta.", audio_url: "", sentence_order: 3 },
      { id: "s4", sentence_text: "I am a student.", translation_id: "Aku seorang pelajar.", audio_url: "", sentence_order: 4 },
      { id: "s5", sentence_text: "I like reading and music.", translation_id: "Aku suka membaca dan musik.", audio_url: "", sentence_order: 5 },
      { id: "s6", sentence_text: "Nice to meet you!", translation_id: "Senang bertemu denganmu!", audio_url: "", sentence_order: 6 },
    ],
  },
  {
    id: "demo-2",
    title: "Keluarga",
    description: "Learn how to talk about family members.",
    category: "Talking About Family",
    difficulty: "Beginner",
    passing_score: 70,
    is_active: true,
    sentences: [
      { id: "s7", sentence_text: "I have a small family.", translation_id: "Aku memiliki keluarga kecil.", audio_url: "", sentence_order: 1 },
      { id: "s8", sentence_text: "There are four people in my family.", translation_id: "Ada empat orang di keluargaku.", audio_url: "", sentence_order: 2 },
      { id: "s9", sentence_text: "My father is a teacher.", translation_id: "Ayahku seorang guru.", audio_url: "", sentence_order: 3 },
      { id: "s10", sentence_text: "My mother is very kind.", translation_id: "Ibuku sangat baik.", audio_url: "", sentence_order: 4 },
    ],
  },
  {
    id: "demo-3",
    title: "Aktivitas Sehari-hari",
    description: "Practice describing your daily activities.",
    category: "Daily Activities",
    difficulty: "Beginner",
    passing_score: 70,
    is_active: true,
    sentences: [
      { id: "s11", sentence_text: "I wake up at six.", translation_id: "Aku bangun pukul enam.", audio_url: "", sentence_order: 1 },
      { id: "s12", sentence_text: "I take a shower every morning.", translation_id: "Aku mandi setiap pagi.", audio_url: "", sentence_order: 2 },
      { id: "s13", sentence_text: "I have breakfast with my family.", translation_id: "Aku sarapan bersama keluarga.", audio_url: "", sentence_order: 3 },
    ],
  },
  {
    id: "demo-4",
    title: "Hobi dan Kesukaan",
    description: "Talk about hobbies and personal interests.",
    category: "Hobbies and Interests",
    difficulty: "Beginner",
    passing_score: 70,
    is_active: true,
    sentences: [
      { id: "s14", sentence_text: "My hobby is playing games.", translation_id: "Hobiku adalah bermain game.", audio_url: "", sentence_order: 1 },
      { id: "s15", sentence_text: "I also enjoy listening to music.", translation_id: "Aku juga suka mendengarkan musik.", audio_url: "", sentence_order: 2 },
    ],
  },
  {
    id: "demo-5",
    title: "Makanan Favorit",
    description: "Describe your favorite food.",
    category: "Favorite Food",
    difficulty: "Intermediate",
    passing_score: 70,
    is_active: true,
    sentences: [
      { id: "s16", sentence_text: "My favorite food is fried rice.", translation_id: "Makanan favoritku adalah nasi goreng.", audio_url: "", sentence_order: 1 },
      { id: "s17", sentence_text: "It tastes delicious.", translation_id: "Rasanya lezat.", audio_url: "", sentence_order: 2 },
    ],
  },
  {
    id: "demo-6",
    title: "Cita-cita",
    description: "Talk about future plans and dreams.",
    category: "Future Plans and Dreams",
    difficulty: "Intermediate",
    passing_score: 70,
    is_active: true,
    sentences: [
      { id: "s18", sentence_text: "I have many dreams.", translation_id: "Aku memiliki banyak impian.", audio_url: "", sentence_order: 1 },
      { id: "s19", sentence_text: "I want to become a programmer.", translation_id: "Aku ingin menjadi seorang programmer.", audio_url: "", sentence_order: 2 },
    ],
  },
];

const emptyPassage = {
  title: "",
  description: "",
  category: "",
  difficulty: "Beginner",
  passing_score: 70,
  is_active: true,
};

const emptySentence = {
  sentence_text: "",
  translation_id: "",
  audio_url: "",
  sentence_order: 1,
};

function SpeakingManagementPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [passages, setPassages] = useState(initialPassages);
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [selectedPassageId, setSelectedPassageId] = useState(null);

  const [modal, setModal] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [passageForm, setPassageForm] = useState(emptyPassage);
  const [sentenceForm, setSentenceForm] = useState(emptySentence);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [selectedSentence, setSelectedSentence] = useState(null);

  const selectedPassage = passages.find(
    (item) => item.id === selectedPassageId
  );

  const totalSentences = passages.reduce(
    (total, item) => total + item.sentences.length,
    0
  );

  const filteredPassages = useMemo(() => {
    return passages.filter((item) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(keyword) ||
        (item.category || "").toLowerCase().includes(keyword);

      const matchesLevel =
        levelFilter === "all" || item.difficulty === levelFilter;

      return matchesSearch && matchesLevel;
    });
  }, [passages, search, levelFilter]);

  const openAddPassage = () => {
    setEditingId(null);
    setPassageForm(emptyPassage);
    setModal("passage");
  };

  const openEditPassage = (passage) => {
    setEditingId(passage.id);
    setPassageForm({
      title: passage.title,
      description: passage.description || "",
      category: passage.category || "",
      difficulty: passage.difficulty || "Beginner",
      passing_score: passage.passing_score ?? 70,
      is_active: passage.is_active,
    });
    setModal("passage");
  };

  const savePassage = (e) => {
    e.preventDefault();

    if (!passageForm.title.trim()) return;

    if (editingId) {
      setPassages((current) =>
        current.map((item) =>
          item.id === editingId
            ? { ...item, ...passageForm }
            : item
        )
      );
    } else {
      setPassages((current) => [
        ...current,
        {
          ...passageForm,
          id: `demo-${Date.now()}`,
          sentences: [],
        },
      ]);
    }

    setModal(null);
  };

  const openAddSentence = () => {
    setEditingId(null);
    setSentenceForm({
      ...emptySentence,
      sentence_order: selectedPassage.sentences.length + 1,
    });
    setModal("sentence");
  };

  const openEditSentence = (sentence) => {
    setEditingId(sentence.id);
    setSentenceForm({
      sentence_text: sentence.sentence_text,
      translation_id: sentence.translation_id || "",
      audio_url: sentence.audio_url || "",
      sentence_order: sentence.sentence_order,
    });
    setModal("sentence");
  };

  const saveSentence = (e) => {
    e.preventDefault();

    if (!sentenceForm.sentence_text.trim()) return;

    setPassages((current) =>
      current.map((passage) => {
        if (passage.id !== selectedPassageId) return passage;

        const sentences = editingId
          ? passage.sentences.map((item) =>
              item.id === editingId
                ? { ...item, ...sentenceForm }
                : item
            )
          : [
              ...passage.sentences,
              { ...sentenceForm, id: `sentence-${Date.now()}` },
            ];

        return {
          ...passage,
          sentences: sentences.sort(
            (a, b) => a.sentence_order - b.sentence_order
          ),
        };
      })
    );

    setModal(null);
  };

  const confirmDelete = () => {
    if (deleteTarget?.type === "passage") {
      setPassages((current) =>
        current.filter((item) => item.id !== deleteTarget.id)
      );

      if (selectedPassageId === deleteTarget.id) {
        setSelectedPassageId(null);
      }
    }

    if (deleteTarget?.type === "sentence") {
      setPassages((current) =>
        current.map((item) =>
          item.id === selectedPassageId
            ? {
                ...item,
                sentences: item.sentences.filter(
                  (sentence) => sentence.id !== deleteTarget.id
                ),
              }
            : item
        )
      );
    }

    setDeleteTarget(null);
  };

  const changeTab = (tab) => {
    setActiveTab(tab);
    setSearch("");
    setLevelFilter("all");
    setSelectedPassageId(null);
    setSelectedSentence(null);
  };

  return (
    <main className="speaking-page">

      {/* HEADER */}
      <header className="speaking-header">
        <div>
          <a href="/admin/dashboard" className="speaking-back">
            <ArrowLeft size={16} />
            Kembali ke Dashboard
          </a>

          <span className="speaking-eyebrow">
            NOLA ADMINISTRATION
          </span>

          <h1>Speaking Management</h1>

          <p>
            Kelola materi dan kalimat latihan Speaking NOLA.
          </p>
        </div>

        <div className="speaking-header-icon">
          <Mic size={28} />
        </div>
      </header>

      {/* TABS */}
      <nav className="speaking-tabs">
        {[
          { id: "overview", label: "Overview", icon: ChartNoAxesCombined },
          { id: "passages", label: "Passages", icon: BookOpen },
          { id: "attempts", label: "Attempts", icon: Headphones },
        ].map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              className={`speaking-tab ${
                activeTab === tab.id ? "active" : ""
              }`}
              onClick={() => changeTab(tab.id)}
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
          <section className="speaking-welcome">
            <div>
              <span>SPEAKING LEARNING MANAGEMENT</span>
              <h2>Find your voice. Practice with confidence.</h2>
              <p>
                Kelola materi latihan berbicara bahasa Inggris,
                kalimat, dan standar kelulusan pengguna.
              </p>

              <button
                className="speaking-primary-button"
                onClick={() => changeTab("passages")}
              >
                Kelola Passages
                <ChevronRight size={17} />
              </button>
            </div>

            <Mic size={75} className="speaking-welcome-icon" />
          </section>

          <section className="speaking-stats">
            <article className="speaking-stat-card">
              <div className="speaking-stat-icon">
                <BookOpen size={21} />
              </div>
              <span>Total Passages</span>
              <strong>{passages.length}</strong>
              <small>Materi latihan</small>
            </article>

            <article className="speaking-stat-card">
              <div className="speaking-stat-icon">
                <MessageSquareText size={21} />
              </div>
              <span>Total Sentences</span>
              <strong>{totalSentences}</strong>
              <small>Kalimat latihan</small>
            </article>

            <article className="speaking-stat-card">
              <div className="speaking-stat-icon">
                <ChartNoAxesCombined size={21} />
              </div>
              <span>Beginner</span>
              <strong>
                {passages.filter((p) => p.difficulty === "Beginner").length}
              </strong>
              <small>Passages</small>
            </article>

            <article className="speaking-stat-card">
              <div className="speaking-stat-icon">
                <GraduationIcon />
              </div>
              <span>Intermediate</span>
              <strong>
                {passages.filter((p) => p.difficulty === "Intermediate").length}
              </strong>
              <small>Passages</small>
            </article>
          </section>

          <section className="speaking-panel">
            <div className="speaking-section-heading">
              <div>
                <h2>Recent Speaking Lessons</h2>
                <p>Materi yang tersedia dalam simulasi.</p>
              </div>

              <button
                className="speaking-text-button"
                onClick={() => changeTab("passages")}
              >
                Lihat Semua <ChevronRight size={16} />
              </button>
            </div>

            <div className="speaking-preview-list">
              {passages.slice(0, 4).map((passage) => (
                <button
                  className="speaking-preview-item"
                  key={passage.id}
                  onClick={() => {
                    setSelectedPassageId(passage.id);
                    setActiveTab("passages");
                  }}
                >
                  <div className="speaking-preview-icon">
                    <Mic size={19} />
                  </div>

                  <div className="speaking-preview-info">
                    <strong>{passage.title}</strong>
                    <span>{passage.category}</span>
                  </div>

                  <span className={`speaking-level ${passage.difficulty.toLowerCase()}`}>
                    {passage.difficulty}
                  </span>

                  <ChevronRight size={17} />
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      {/* PASSAGES */}
      {activeTab === "passages" && (
        <section className="speaking-panel">
          {selectedPassage ? (
            <>
              <button
                className="speaking-detail-back"
                onClick={() => {
                  setSelectedPassageId(null);
                  setSelectedSentence(null);
                }}
              >
                <ArrowLeft size={16} /> Kembali ke daftar passages
              </button>

              {selectedSentence ? (
                <div className="speaking-sentence-detail">
                  <span className="speaking-eyebrow">SENTENCE DETAIL</span>
                  <h2>Sentence {selectedSentence.sentence_order}</h2>

                  <div className="speaking-sentence-box">
                    <span>English Sentence</span>
                    <strong>{selectedSentence.sentence_text}</strong>
                  </div>

                  <div className="speaking-sentence-box">
                    <span>Indonesian Translation</span>
                    <strong>{selectedSentence.translation_id || "Belum tersedia"}</strong>
                  </div>

                  <div className="speaking-sentence-box">
                    <span>Audio URL</span>
                    <strong>{selectedSentence.audio_url || "Belum tersedia"}</strong>
                  </div>

                  {selectedSentence.audio_url && (
                    <audio controls src={selectedSentence.audio_url} />
                  )}

                  <button
                    className="speaking-primary-button"
                    onClick={() => openEditSentence(selectedSentence)}
                  >
                    <Pencil size={16} /> Edit Sentence
                  </button>
                </div>
              ) : (
                <>
                  <div className="speaking-detail-heading">
                    <div>
                      <span className="speaking-eyebrow">PASSAGE DETAIL</span>
                      <h2>{selectedPassage.title}</h2>
                      <p>{selectedPassage.description}</p>
                    </div>

                    <button
                      className="speaking-icon-button"
                      onClick={() => openEditPassage(selectedPassage)}
                      aria-label="Edit passage"
                    >
                      <Pencil size={17} />
                    </button>
                  </div>

                  <div className="speaking-detail-meta">
                    <span className={`speaking-level ${selectedPassage.difficulty.toLowerCase()}`}>
                      {selectedPassage.difficulty}
                    </span>
                    <span>{selectedPassage.category}</span>
                    <span>Passing Score: {selectedPassage.passing_score}%</span>
                    <span>{selectedPassage.sentences.length} sentences</span>
                  </div>

                  <div className="speaking-section-heading">
                    <div>
                      <h3>Practice Sentences</h3>
                      <p>Kalimat yang digunakan dalam latihan speaking.</p>
                    </div>

                    <button
                      className="speaking-primary-button"
                      onClick={openAddSentence}
                    >
                      <Plus size={16} /> Tambah Sentence
                    </button>
                  </div>

                  <div className="speaking-sentence-list">
                    {selectedPassage.sentences
                      .slice()
                      .sort((a, b) => a.sentence_order - b.sentence_order)
                      .map((sentence) => (
                        <article
                          className="speaking-sentence-item"
                          key={sentence.id}
                        >
                          <span className="speaking-sentence-number">
                            {String(sentence.sentence_order).padStart(2, "0")}
                          </span>

                          <button
                            className="speaking-sentence-content"
                            onClick={() => setSelectedSentence(sentence)}
                          >
                            <strong>{sentence.sentence_text}</strong>
                            <span>{sentence.translation_id || "Terjemahan belum tersedia"}</span>
                          </button>

                          <div className="speaking-row-actions">
                            <button
                              onClick={() => openEditSentence(sentence)}
                              aria-label="Edit sentence"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              onClick={() => setDeleteTarget({
                                type: "sentence",
                                id: sentence.id,
                              })}
                              aria-label="Delete sentence"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </article>
                      ))}

                    {selectedPassage.sentences.length === 0 && (
                      <div className="speaking-empty">
                        Belum ada sentence. Tambahkan kalimat latihan pertama.
                      </div>
                    )}
                  </div>
                </>
              )}
            </>
          ) : (
            <>
              <div className="speaking-section-heading">
                <div>
                  <h2>Speaking Passages</h2>
                  <p>Kelola materi utama Speaking NOLA.</p>
                </div>

                <button
                  className="speaking-primary-button"
                  onClick={openAddPassage}
                >
                  <Plus size={17} /> Tambah Passage
                </button>
              </div>

              <div className="speaking-toolbar">
                <div className="speaking-search">
                  <Search size={18} />
                  <input
                    placeholder="Cari judul atau kategori..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <select
                  value={levelFilter}
                  onChange={(e) => setLevelFilter(e.target.value)}
                >
                  <option value="all">Semua Level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <div className="speaking-passage-list">
                {filteredPassages.map((passage) => (
                  <article
                    className="speaking-passage-card"
                    key={passage.id}
                  >
                    <div className="speaking-passage-icon">
                      <Mic size={22} />
                    </div>

                    <div className="speaking-passage-info">
                      <strong>{passage.title}</strong>
                      <span>{passage.category}</span>
                      <small>
                        {passage.sentences.length} sentences · Passing score {passage.passing_score}%
                      </small>
                    </div>

                    <span className={`speaking-level ${passage.difficulty.toLowerCase()}`}>
                      {passage.difficulty}
                    </span>

                    <span className={`speaking-status ${passage.is_active ? "active" : "inactive"}`}>
                      {passage.is_active ? "Aktif" : "Nonaktif"}
                    </span>

                    <div className="speaking-row-actions">
                      <button
                        onClick={() => setSelectedPassageId(passage.id)}
                        aria-label="Detail"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() => openEditPassage(passage)}
                        aria-label="Edit"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => setDeleteTarget({
                          type: "passage",
                          id: passage.id,
                        })}
                        aria-label="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </article>
                ))}

                {filteredPassages.length === 0 && (
                  <div className="speaking-empty">
                    Materi Speaking tidak ditemukan.
                  </div>
                )}
              </div>
            </>
          )}
        </section>
      )}

      {/* ATTEMPTS */}
      {activeTab === "attempts" && (
        <section className="speaking-panel">
          <div className="speaking-section-heading">
            <div>
              <h2>Speaking Attempts</h2>
              <p>
                Riwayat percobaan dan hasil latihan pengguna.
              </p>
            </div>
          </div>

          <div className="speaking-attempt-info">
            <Headphones size={27} />
            <h3>Riwayat Percobaan Speaking</h3>
            <p>
              Backend NOLA menyimpan rekaman audio, transcript,
              pronunciation score, accuracy score, fluency score,
              overall score, feedback, dan status kelulusan.
            </p>
            <span>
              Tampilan riwayat akan diisi setelah integrasi API dan autentikasi Admin.
            </span>
          </div>
        </section>
      )}

      <footer className="speaking-footer">
        © 2026 NOLA Learning Platform · Speaking Management
      </footer>

      {/* PASSAGE FORM */}
      {modal === "passage" && (
        <div className="speaking-modal-overlay" onClick={() => setModal(null)}>
          <section className="speaking-modal" onClick={(e) => e.stopPropagation()}>
            <div className="speaking-modal-heading">
              <div>
                <span className="speaking-eyebrow">SPEAKING PASSAGE</span>
                <h2>{editingId ? "Edit Passage" : "Tambah Passage"}</h2>
              </div>

              <button onClick={() => setModal(null)}>
                <X size={20} />
              </button>
            </div>

            <form className="speaking-form" onSubmit={savePassage}>
              <label>
                Title *
                <input
                  required
                  maxLength={200}
                  value={passageForm.title}
                  onChange={(e) => setPassageForm({
                    ...passageForm,
                    title: e.target.value,
                  })}
                  placeholder="Contoh: Perkenalan"
                />
              </label>

              <label>
                Description
                <textarea
                  rows="3"
                  value={passageForm.description}
                  onChange={(e) => setPassageForm({
                    ...passageForm,
                    description: e.target.value,
                  })}
                  placeholder="Deskripsi materi speaking"
                />
              </label>

              <label>
                Category
                <input
                  maxLength={100}
                  value={passageForm.category}
                  onChange={(e) => setPassageForm({
                    ...passageForm,
                    category: e.target.value,
                  })}
                  placeholder="Contoh: Introducing Yourself"
                />
              </label>

              <div className="speaking-form-two">
                <label>
                  Difficulty
                  <select
                    value={passageForm.difficulty}
                    onChange={(e) => setPassageForm({
                      ...passageForm,
                      difficulty: e.target.value,
                    })}
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </label>

                <label>
                  Passing Score (%)
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={passageForm.passing_score}
                    onChange={(e) => setPassageForm({
                      ...passageForm,
                      passing_score: Number(e.target.value),
                    })}
                  />
                </label>
              </div>

              <label className="speaking-checkbox">
                <input
                  type="checkbox"
                  checked={passageForm.is_active}
                  onChange={(e) => setPassageForm({
                    ...passageForm,
                    is_active: e.target.checked,
                  })}
                />
                Passage aktif
              </label>

              <div className="speaking-form-actions">
                <button
                  type="button"
                  className="speaking-cancel-button"
                  onClick={() => setModal(null)}
                >
                  Batal
                </button>

                <button type="submit" className="speaking-primary-button">
                  {editingId ? "Simpan Perubahan" : "Tambah Passage"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* SENTENCE FORM */}
      {modal === "sentence" && (
        <div className="speaking-modal-overlay" onClick={() => setModal(null)}>
          <section className="speaking-modal" onClick={(e) => e.stopPropagation()}>
            <div className="speaking-modal-heading">
              <div>
                <span className="speaking-eyebrow">PRACTICE SENTENCE</span>
                <h2>{editingId ? "Edit Sentence" : "Tambah Sentence"}</h2>
              </div>

              <button onClick={() => setModal(null)}>
                <X size={20} />
              </button>
            </div>

            <form className="speaking-form" onSubmit={saveSentence}>
              <label>
                Passage
                <input value={selectedPassage?.title || ""} disabled />
              </label>

              <label>
                English Sentence *
                <textarea
                  required
                  rows="3"
                  value={sentenceForm.sentence_text}
                  onChange={(e) => setSentenceForm({
                    ...sentenceForm,
                    sentence_text: e.target.value,
                  })}
                  placeholder="Write an English sentence..."
                />
              </label>

              <label>
                Indonesian Translation (translation_id)
                <input
                  value={sentenceForm.translation_id}
                  onChange={(e) => setSentenceForm({
                    ...sentenceForm,
                    translation_id: e.target.value,
                  })}
                  placeholder="Terjemahan bahasa Indonesia"
                />
              </label>

              <label>
                Audio URL
                <input
                  value={sentenceForm.audio_url}
                  onChange={(e) => setSentenceForm({
                    ...sentenceForm,
                    audio_url: e.target.value,
                  })}
                  placeholder="https://..."
                />
              </label>

              <label>
                Sentence Order
                <input
                  required
                  type="number"
                  min="1"
                  value={sentenceForm.sentence_order}
                  onChange={(e) => setSentenceForm({
                    ...sentenceForm,
                    sentence_order: Number(e.target.value),
                  })}
                />
              </label>

              <div className="speaking-form-actions">
                <button
                  type="button"
                  className="speaking-cancel-button"
                  onClick={() => setModal(null)}
                >
                  Batal
                </button>

                <button type="submit" className="speaking-primary-button">
                  {editingId ? "Simpan Perubahan" : "Tambah Sentence"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteTarget && (
        <div className="speaking-modal-overlay" onClick={() => setDeleteTarget(null)}>
          <section className="speaking-delete-modal" onClick={(e) => e.stopPropagation()}>
            <div className="speaking-delete-icon">
              <Trash2 size={25} />
            </div>

            <h2>Hapus Data?</h2>
            <p>
              Data akan dihapus dari simulasi tampilan ini.
            </p>

            <div className="speaking-form-actions">
              <button
                className="speaking-cancel-button"
                onClick={() => setDeleteTarget(null)}
              >
                Batal
              </button>

              <button
                className="speaking-delete-confirm"
                onClick={confirmDelete}
              >
                Ya, Hapus
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

function GraduationIcon() {
  return <BookOpen size={21} />;
}

export default SpeakingManagementPage;
