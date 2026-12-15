
import { useMemo, useState } from "react";
import {
  BookOpen,
  Layers,
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  X,
  ArrowLeft,
  Volume2,
  ChevronRight,
  FolderOpen,
  GraduationCap,
  Filter,
  BookMarked,
} from "lucide-react";

import "./VocabularyManagementPage.css";

// Kategori berdasarkan kelompok pada dummy_vocabularies.dart
const initialCategories = [
  { id: 1, name: "Daily Life", slug: "daily-life", description: "Kosakata kehidupan sehari-hari", icon_url: "", is_active: true },
  { id: 2, name: "Education", slug: "education", description: "Kosakata pendidikan dan pembelajaran", icon_url: "", is_active: true },
  { id: 3, name: "Food & Drink", slug: "food-drink", description: "Kosakata makanan dan minuman", icon_url: "", is_active: true },
  { id: 4, name: "Travel", slug: "travel", description: "Kosakata perjalanan dan wisata", icon_url: "", is_active: true },
  { id: 5, name: "Technology", slug: "technology", description: "Kosakata teknologi", icon_url: "", is_active: true },
  { id: 6, name: "Work", slug: "work", description: "Kosakata pekerjaan", icon_url: "", is_active: true },
  { id: 7, name: "Health", slug: "health", description: "Kosakata kesehatan", icon_url: "", is_active: true },
  { id: 8, name: "Nature", slug: "nature", description: "Kosakata alam dan lingkungan", icon_url: "", is_active: true },
];

// Contoh kata mengikuti dummy_vocabularies.dart
const initialWords = [
  { id: 1, category_id: 1, word: "Routine", part_of_speech: "Noun", meaning: "Rutinitas", pronunciation: "/ruːˈtiːn/", example_sentence: "I have a morning routine.", example_translation: "Saya memiliki rutinitas pagi.", difficulty: "Easy", audio_url: "", is_active: true },
  { id: 2, category_id: 1, word: "Deadline", part_of_speech: "Noun", meaning: "Batas waktu", pronunciation: "/ˈded.laɪn/", example_sentence: "The deadline is tomorrow.", example_translation: "Batas waktunya besok.", difficulty: "Medium", audio_url: "", is_active: true },
  { id: 3, category_id: 1, word: "Habit", part_of_speech: "Noun", meaning: "Kebiasaan", pronunciation: "/ˈhæb.ɪt/", example_sentence: "Reading is a good habit.", example_translation: "Membaca adalah kebiasaan yang baik.", difficulty: "Easy", audio_url: "", is_active: true },
  { id: 4, category_id: 2, word: "Assignment", part_of_speech: "Noun", meaning: "Tugas", pronunciation: "/əˈsaɪn.mənt/", example_sentence: "I finished my assignment.", example_translation: "Saya menyelesaikan tugas saya.", difficulty: "Medium", audio_url: "", is_active: true },
  { id: 5, category_id: 2, word: "Knowledge", part_of_speech: "Noun", meaning: "Pengetahuan", pronunciation: "/ˈnɑː.lɪdʒ/", example_sentence: "Knowledge is important.", example_translation: "Pengetahuan itu penting.", difficulty: "Medium", audio_url: "", is_active: true },
  { id: 6, category_id: 3, word: "Ingredient", part_of_speech: "Noun", meaning: "Bahan makanan", pronunciation: "/ɪnˈɡriː.di.ənt/", example_sentence: "What are the ingredients?", example_translation: "Apa saja bahan-bahannya?", difficulty: "Medium", audio_url: "", is_active: true },
  { id: 7, category_id: 3, word: "Delicious", part_of_speech: "Adjective", meaning: "Lezat", pronunciation: "/dɪˈlɪʃ.əs/", example_sentence: "This food is delicious.", example_translation: "Makanan ini lezat.", difficulty: "Easy", audio_url: "", is_active: true },
  { id: 8, category_id: 4, word: "Destination", part_of_speech: "Noun", meaning: "Tujuan", pronunciation: "/ˌdes.tɪˈneɪ.ʃən/", example_sentence: "Bali is my next destination.", example_translation: "Bali adalah tujuan saya berikutnya.", difficulty: "Medium", audio_url: "", is_active: true },
  { id: 9, category_id: 4, word: "Journey", part_of_speech: "Noun", meaning: "Perjalanan", pronunciation: "/ˈdʒɝː.ni/", example_sentence: "Have a safe journey.", example_translation: "Semoga perjalananmu aman.", difficulty: "Easy", audio_url: "", is_active: true },
  { id: 10, category_id: 5, word: "Device", part_of_speech: "Noun", meaning: "Perangkat", pronunciation: "/dɪˈvaɪs/", example_sentence: "This device is very useful.", example_translation: "Perangkat ini sangat berguna.", difficulty: "Easy", audio_url: "", is_active: true },
  { id: 11, category_id: 6, word: "Colleague", part_of_speech: "Noun", meaning: "Rekan kerja", pronunciation: "/ˈkɑː.liːɡ/", example_sentence: "She is my colleague.", example_translation: "Dia adalah rekan kerja saya.", difficulty: "Medium", audio_url: "", is_active: true },
  { id: 12, category_id: 7, word: "Healthy", part_of_speech: "Adjective", meaning: "Sehat", pronunciation: "/ˈhel.θi/", example_sentence: "Eating vegetables is healthy.", example_translation: "Makan sayuran itu sehat.", difficulty: "Easy", audio_url: "", is_active: true },
  { id: 13, category_id: 8, word: "Environment", part_of_speech: "Noun", meaning: "Lingkungan", pronunciation: "/ɪnˈvaɪ.rən.mənt/", example_sentence: "We should protect the environment.", example_translation: "Kita harus melindungi lingkungan.", difficulty: "Medium", audio_url: "", is_active: true },
];

const emptyWord = {
  word: "",
  category_id: 1,
  part_of_speech: "",
  meaning: "",
  pronunciation: "",
  example_sentence: "",
  example_translation: "",
  difficulty: "Easy",
  audio_url: "",
  is_active: true,
};

const emptyCategory = {
  name: "",
  slug: "",
  description: "",
  icon_url: "",
  is_active: true,
};

function VocabularyManagementPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [categories, setCategories] = useState(initialCategories);
  const [words, setWords] = useState(initialWords);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");

  const [modal, setModal] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [wordForm, setWordForm] = useState(emptyWord);
  const [categoryForm, setCategoryForm] = useState(emptyCategory);
  const [selectedWord, setSelectedWord] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const getCategoryName = (id) =>
    categories.find((category) => category.id === Number(id))?.name || "Unknown";

  const activeWords = words.filter((word) => word.is_active);
  const activeCategories = categories.filter((category) => category.is_active);

  const filteredWords = useMemo(() => {
    return words.filter((word) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        word.word.toLowerCase().includes(keyword) ||
        (word.meaning || "").toLowerCase().includes(keyword);

      const matchesCategory =
        categoryFilter === "all" ||
        String(word.category_id) === categoryFilter;

      const matchesDifficulty =
        difficultyFilter === "all" ||
        word.difficulty === difficultyFilter;

      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [words, search, categoryFilter, difficultyFilter]);

  const filteredCategories = categories.filter((category) =>
    `${category.name} ${category.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const openAddWord = () => {
    setEditingId(null);
    setWordForm({
      ...emptyWord,
      category_id: categories[0]?.id || 1,
    });
    setModal("word");
  };

  const openEditWord = (word) => {
    setEditingId(word.id);
    setWordForm({ ...word });
    setModal("word");
  };

  const saveWord = (e) => {
    e.preventDefault();

    if (!wordForm.word.trim() || !wordForm.meaning.trim()) return;

    if (editingId !== null) {
      setWords((current) =>
        current.map((word) =>
          word.id === editingId ? { ...wordForm, id: editingId } : word
        )
      );
    } else {
      setWords((current) => [
        ...current,
        { ...wordForm, id: Date.now() },
      ]);
    }

    setModal(null);
  };

  const openAddCategory = () => {
    setEditingId(null);
    setCategoryForm(emptyCategory);
    setModal("category");
  };

  const openEditCategory = (category) => {
    setEditingId(category.id);
    setCategoryForm({ ...category });
    setModal("category");
  };

  const saveCategory = (e) => {
    e.preventDefault();

    if (!categoryForm.name.trim()) return;

    const slug = categoryForm.slug.trim() ||
      categoryForm.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

    if (editingId !== null) {
      setCategories((current) =>
        current.map((category) =>
          category.id === editingId
            ? { ...categoryForm, slug, id: editingId }
            : category
        )
      );
    } else {
      setCategories((current) => [
        ...current,
        { ...categoryForm, slug, id: Date.now() },
      ]);
    }

    setModal(null);
  };

  const confirmDelete = () => {
    if (deleteTarget?.type === "word") {
      setWords((current) =>
        current.filter((word) => word.id !== deleteTarget.id)
      );
    }

    if (deleteTarget?.type === "category") {
      const hasWords = words.some(
        (word) => word.category_id === deleteTarget.id
      );

      if (hasWords) {
        window.alert("Kategori masih memiliki kosakata. Pindahkan atau hapus kosakata terlebih dahulu.");
        setDeleteTarget(null);
        return;
      }

      setCategories((current) =>
        current.filter((category) => category.id !== deleteTarget.id)
      );
    }

    setDeleteTarget(null);
  };

  const changeTab = (tab) => {
    setActiveTab(tab);
    setSearch("");
    setCategoryFilter("all");
    setDifficultyFilter("all");
    setSelectedWord(null);
  };

  return (
    <main className="vocab-page">

      {/* HEADER */}
      <header className="vocab-header">
        <div>
          <a href="/admin/dashboard" className="vocab-back">
            <ArrowLeft size={16} />
            Kembali ke Dashboard
          </a>

          <span className="vocab-eyebrow">NOLA ADMINISTRATION</span>
          <h1>Vocabulary Management</h1>
          <p>Kelola kategori dan kosakata pembelajaran NOLA.</p>
        </div>

        <div className="vocab-header-icon">
          <BookOpen size={27} />
        </div>
      </header>

      {/* TABS */}
      <nav className="vocab-tabs">
        {[
          { id: "overview", label: "Overview", icon: Layers },
          { id: "categories", label: "Categories", icon: FolderOpen },
          { id: "words", label: "Words", icon: BookOpen },
        ].map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              className={`vocab-tab ${activeTab === tab.id ? "active" : ""}`}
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
          <section className="vocab-welcome">
            <div>
              <span>VOCABULARY LEARNING MANAGEMENT</span>
              <h2>Every word opens a new world.</h2>
              <p>
                Kelola kategori dan kosakata untuk membantu
                pengguna memperluas kemampuan bahasa Inggris.
              </p>

              <button
                className="vocab-primary-button"
                onClick={() => changeTab("words")}
              >
                Kelola Kosakata
                <ChevronRight size={17} />
              </button>
            </div>

            <BookOpen size={75} className="vocab-welcome-icon" />
          </section>

          <section className="vocab-stats">
            <article className="vocab-stat-card">
              <div className="vocab-stat-icon">
                <FolderOpen size={21} />
              </div>
              <span>Total Kategori</span>
              <strong>{categories.length}</strong>
              <small>{activeCategories.length} kategori aktif</small>
            </article>

            <article className="vocab-stat-card">
              <div className="vocab-stat-icon">
                <BookOpen size={21} />
              </div>
              <span>Total Kosakata</span>
              <strong>{words.length}</strong>
              <small>{activeWords.length} kosakata aktif</small>
            </article>

            <article className="vocab-stat-card">
              <div className="vocab-stat-icon">
                <GraduationCap size={21} />
              </div>
              <span>Easy</span>
              <strong>{words.filter((w) => w.difficulty === "Easy").length}</strong>
              <small>Tingkat mudah</small>
            </article>

            <article className="vocab-stat-card">
              <div className="vocab-stat-icon">
                <BookMarked size={21} />
              </div>
              <span>Medium</span>
              <strong>{words.filter((w) => w.difficulty === "Medium").length}</strong>
              <small>Tingkat menengah</small>
            </article>
          </section>

          <section className="vocab-content-card">
            <div className="vocab-section-heading">
              <div>
                <h2>Kategori Vocabulary</h2>
                <p>Kelompok kosakata pada aplikasi NOLA.</p>
              </div>

              <button
                className="vocab-text-button"
                onClick={() => changeTab("categories")}
              >
                Lihat Semua <ChevronRight size={16} />
              </button>
            </div>

            <div className="vocab-category-grid">
              {categories.map((category) => (
                <button
                  className="vocab-category-card"
                  key={category.id}
                  onClick={() => {
                    setCategoryFilter(String(category.id));
                    setActiveTab("words");
                  }}
                >
                  <div className="vocab-category-icon">
                    <BookOpen size={20} />
                  </div>
                  <strong>{category.name}</strong>
                  <span>
                    {words.filter((w) => w.category_id === category.id).length} kosakata
                  </span>
                  <ChevronRight size={16} />
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      {/* CATEGORIES */}
      {activeTab === "categories" && (
        <section className="vocab-content-card">
          <div className="vocab-section-heading">
            <div>
              <h2>Vocabulary Categories</h2>
              <p>Kelola kelompok materi kosakata.</p>
            </div>

            <button className="vocab-primary-button" onClick={openAddCategory}>
              <Plus size={17} /> Tambah Kategori
            </button>
          </div>

          <div className="vocab-search">
            <Search size={18} />
            <input
              placeholder="Cari kategori..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="vocab-category-table">
            <div className="vocab-category-table-head">
              <span>KATEGORI</span>
              <span>SLUG</span>
              <span>JUMLAH KATA</span>
              <span>STATUS</span>
              <span>AKSI</span>
            </div>

            {filteredCategories.map((category) => (
              <div className="vocab-category-table-row" key={category.id}>
                <div className="vocab-category-name">
                  <div className="vocab-category-icon">
                    <BookOpen size={18} />
                  </div>
                  <strong>{category.name}</strong>
                </div>

                <span className="vocab-muted">{category.slug}</span>

                <span>
                  {words.filter((w) => w.category_id === category.id).length}
                </span>

                <span className={`vocab-status ${category.is_active ? "active" : "inactive"}`}>
                  {category.is_active ? "Aktif" : "Nonaktif"}
                </span>

                <div className="vocab-row-actions">
                  <button onClick={() => openEditCategory(category)} aria-label="Edit kategori">
                    <Pencil size={16} />
                  </button>
                  <button onClick={() => setDeleteTarget({ type: "category", id: category.id })} aria-label="Hapus kategori">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}

            {filteredCategories.length === 0 && (
              <div className="vocab-empty">Kategori tidak ditemukan.</div>
            )}
          </div>
        </section>
      )}

      {/* WORDS */}
      {activeTab === "words" && (
        <section className="vocab-content-card">
          {selectedWord ? (
            <div className="vocab-word-detail">
              <button className="vocab-detail-back" onClick={() => setSelectedWord(null)}>
                <ArrowLeft size={16} /> Kembali ke daftar
              </button>

              <div className="vocab-word-detail-top">
                <div>
                  <span className="vocab-eyebrow">VOCABULARY DETAIL</span>
                  <h2>{selectedWord.word}</h2>
                  <span className="vocab-pronunciation">
                    {selectedWord.pronunciation || "Pronunciation belum tersedia"}
                  </span>
                </div>

                <button
                  className="vocab-audio-button"
                  title="Audio belum dihubungkan"
                  onClick={() => {
                    if (selectedWord.audio_url) {
                      const audio = new Audio(selectedWord.audio_url);
                      audio.play().catch(() => window.alert("Audio tidak dapat diputar."));
                    } else {
                      window.alert("Audio belum tersedia untuk kosakata ini.");
                    }
                  }}
                >
                  <Volume2 size={21} />
                </button>
              </div>

              <div className="vocab-detail-grid">
                <div>
                  <span>Arti / Meaning</span>
                  <strong>{selectedWord.meaning || "—"}</strong>
                </div>
                <div>
                  <span>Part of Speech</span>
                  <strong>{selectedWord.part_of_speech || "—"}</strong>
                </div>
                <div>
                  <span>Kategori</span>
                  <strong>{getCategoryName(selectedWord.category_id)}</strong>
                </div>
                <div>
                  <span>Difficulty</span>
                  <strong>{selectedWord.difficulty || "—"}</strong>
                </div>
                <div className="full">
                  <span>Example Sentence</span>
                  <strong>{selectedWord.example_sentence || "—"}</strong>
                </div>
                <div className="full">
                  <span>Example Translation</span>
                  <strong>{selectedWord.example_translation || "—"}</strong>
                </div>
                <div className="full">
                  <span>Audio URL</span>
                  <strong>{selectedWord.audio_url || "Belum tersedia"}</strong>
                </div>
              </div>

              <button
                className="vocab-primary-button"
                onClick={() => openEditWord(selectedWord)}
              >
                <Pencil size={16} /> Edit Kosakata
              </button>
            </div>
          ) : (
            <>
              <div className="vocab-section-heading">
                <div>
                  <h2>Vocabulary Words</h2>
                  <p>Daftar kosakata dan informasi pembelajaran.</p>
                </div>

                <button className="vocab-primary-button" onClick={openAddWord}>
                  <Plus size={17} /> Tambah Kosakata
                </button>
              </div>

              <div className="vocab-toolbar">
                <div className="vocab-search">
                  <Search size={18} />
                  <input
                    placeholder="Cari kata atau artinya..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>

                <div className="vocab-filter">
                  <Filter size={16} />
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                  >
                    <option value="all">Semua Kategori</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="vocab-filter">
                  <select
                    value={difficultyFilter}
                    onChange={(e) => setDifficultyFilter(e.target.value)}
                  >
                    <option value="all">Semua Level</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
              </div>

              <div className="vocab-word-table-wrap">
                <table className="vocab-word-table">
                  <thead>
                    <tr>
                      <th>WORD</th>
                      <th>MEANING</th>
                      <th>CATEGORY</th>
                      <th>DIFFICULTY</th>
                      <th>STATUS</th>
                      <th>AKSI</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredWords.map((word) => (
                      <tr key={word.id}>
                        <td>
                          <strong className="vocab-word-name">{word.word}</strong>
                          <span className="vocab-word-pronunciation">
                            {word.pronunciation}
                          </span>
                        </td>

                        <td>{word.meaning}</td>
                        <td>{getCategoryName(word.category_id)}</td>

                        <td>
                          <span className={`vocab-difficulty ${word.difficulty?.toLowerCase()}`}>
                            {word.difficulty || "—"}
                          </span>
                        </td>

                        <td>
                          <span className={`vocab-status ${word.is_active ? "active" : "inactive"}`}>
                            {word.is_active ? "Aktif" : "Nonaktif"}
                          </span>
                        </td>

                        <td>
                          <div className="vocab-row-actions">
                            <button onClick={() => setSelectedWord(word)} aria-label="Detail">
                              <Eye size={16} />
                            </button>
                            <button onClick={() => openEditWord(word)} aria-label="Edit">
                              <Pencil size={16} />
                            </button>
                            <button onClick={() => setDeleteTarget({ type: "word", id: word.id })} aria-label="Hapus">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredWords.length === 0 && (
                      <tr>
                        <td colSpan="6" className="vocab-empty">
                          Kosakata tidak ditemukan.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="vocab-table-footer">
                Menampilkan {filteredWords.length} dari {words.length} kosakata
              </div>
            </>
          )}
        </section>
      )}

      <footer className="vocab-footer">
        © 2026 NOLA Learning Platform · Vocabulary Management
      </footer>

      {/* WORD / CATEGORY FORM MODAL */}
      {(modal === "word" || modal === "category") && (
        <div className="vocab-modal-overlay" onClick={() => setModal(null)}>
          <section className="vocab-modal" onClick={(e) => e.stopPropagation()}>
            <div className="vocab-modal-heading">
              <div>
                <span className="vocab-eyebrow">NOLA ADMINISTRATION</span>
                <h2>
                  {modal === "word"
                    ? editingId !== null ? "Edit Kosakata" : "Tambah Kosakata"
                    : editingId !== null ? "Edit Kategori" : "Tambah Kategori"}
                </h2>
              </div>
              <button onClick={() => setModal(null)} aria-label="Tutup">
                <X size={20} />
              </button>
            </div>

            {modal === "word" ? (
              <form onSubmit={saveWord} className="vocab-form">
                <label>
                  Word *
                  <input required value={wordForm.word} onChange={(e) => setWordForm({ ...wordForm, word: e.target.value })} placeholder="Contoh: Beautiful" />
                </label>

                <label>
                  Category *
                  <select required value={wordForm.category_id} onChange={(e) => setWordForm({ ...wordForm, category_id: Number(e.target.value) })}>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                  </select>
                </label>

                <div className="vocab-form-two">
                  <label>
                    Part of Speech
                    <input value={wordForm.part_of_speech} onChange={(e) => setWordForm({ ...wordForm, part_of_speech: e.target.value })} placeholder="Noun / Verb / Adjective" />
                  </label>

                  <label>
                    Difficulty
                    <select value={wordForm.difficulty} onChange={(e) => setWordForm({ ...wordForm, difficulty: e.target.value })}>
                      <option>Easy</option>
                      <option>Medium</option>
                      <option>Hard</option>
                    </select>
                  </label>
                </div>

                <label>
                  Meaning *
                  <textarea required rows="2" value={wordForm.meaning || ""} onChange={(e) => setWordForm({ ...wordForm, meaning: e.target.value })} placeholder="Arti dalam Bahasa Indonesia" />
                </label>

                <label>
                  Pronunciation
                  <input value={wordForm.pronunciation || ""} onChange={(e) => setWordForm({ ...wordForm, pronunciation: e.target.value })} placeholder="/prəˌnʌn.siˈeɪ.ʃən/" />
                </label>

                <label>
                  Example Sentence
                  <textarea rows="2" value={wordForm.example_sentence || ""} onChange={(e) => setWordForm({ ...wordForm, example_sentence: e.target.value })} placeholder="Example sentence in English" />
                </label>

                <label>
                  Example Translation
                  <textarea rows="2" value={wordForm.example_translation || ""} onChange={(e) => setWordForm({ ...wordForm, example_translation: e.target.value })} placeholder="Terjemahan contoh kalimat" />
                </label>

                <label>
                  Audio URL
                  <input value={wordForm.audio_url || ""} onChange={(e) => setWordForm({ ...wordForm, audio_url: e.target.value })} placeholder="https://..." />
                </label>

                <label className="vocab-checkbox-label">
                  <input type="checkbox" checked={wordForm.is_active} onChange={(e) => setWordForm({ ...wordForm, is_active: e.target.checked })} />
                  Kosakata aktif
                </label>

                <div className="vocab-form-actions">
                  <button type="button" className="vocab-cancel-button" onClick={() => setModal(null)}>
                    Batal
                  </button>
                  <button type="submit" className="vocab-primary-button">
                    {editingId !== null ? "Simpan Perubahan" : "Tambah Kosakata"}
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={saveCategory} className="vocab-form">
                <label>
                  Nama Kategori *
                  <input required value={categoryForm.name} onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })} placeholder="Contoh: Business English" />
                </label>

                <label>
                  Slug
                  <input value={categoryForm.slug} onChange={(e) => setCategoryForm({ ...categoryForm, slug: e.target.value })} placeholder="business-english (otomatis jika kosong)" />
                </label>

                <label>
                  Deskripsi
                  <textarea rows="3" value={categoryForm.description || ""} onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })} placeholder="Deskripsi kategori" />
                </label>

                <label>
                  Icon URL
                  <input value={categoryForm.icon_url || ""} onChange={(e) => setCategoryForm({ ...categoryForm, icon_url: e.target.value })} placeholder="https://..." />
                </label>

                <label className="vocab-checkbox-label">
                  <input type="checkbox" checked={categoryForm.is_active} onChange={(e) => setCategoryForm({ ...categoryForm, is_active: e.target.checked })} />
                  Kategori aktif
                </label>

                <div className="vocab-form-actions">
                  <button type="button" className="vocab-cancel-button" onClick={() => setModal(null)}>
                    Batal
                  </button>
                  <button type="submit" className="vocab-primary-button">
                    {editingId !== null ? "Simpan Perubahan" : "Tambah Kategori"}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      {deleteTarget && (
        <div className="vocab-modal-overlay" onClick={() => setDeleteTarget(null)}>
          <section className="vocab-delete-modal" onClick={(e) => e.stopPropagation()}>
            <div className="vocab-delete-icon">
              <Trash2 size={25} />
            </div>
            <h2>Hapus Data?</h2>
            <p>
              Data akan dihapus dari tampilan simulasi. Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="vocab-form-actions">
              <button className="vocab-cancel-button" onClick={() => setDeleteTarget(null)}>
                Batal
              </button>
              <button className="vocab-delete-confirm" onClick={confirmDelete}>
                Ya, Hapus
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default VocabularyManagementPage;
