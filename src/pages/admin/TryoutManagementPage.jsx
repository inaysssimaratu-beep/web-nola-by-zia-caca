
import { useMemo, useState } from "react";
import {
  GraduationCap,
  ClipboardList,
  FileQuestion,
  Users,
  Search,
  Plus,
  Pencil,
  Trash2,
  Eye,
  ArrowLeft,
  Clock,
  CheckCircle2,
  X,
  ToggleLeft,
} from "lucide-react";

import "./TryoutManagementPage.css";

// DATA SIMULASI
// Field mengikuti model toefl_tests dan toefl_questions.
// attemptsCount hanya untuk preview jumlah percobaan.

const initialTests = [
  {
    id: "demo-1",
    title: "TOEFL Practice Test 1",
    description: "Latihan TOEFL untuk mengukur kemampuan bahasa Inggris.",
    duration_minutes: 60,
    passing_score: 70,
    is_active: true,
    attemptsCount: 24,
    questions: [
      {
        id: "q1",
        question_text: "Choose the correct sentence.",
        option_a: "She go to school every day.",
        option_b: "She goes to school every day.",
        option_c: "She going to school every day.",
        option_d: "She gone to school every day.",
        correct_option: "B",
        explanation: "Subject she menggunakan verb goes.",
        question_order: 1,
        points: 1,
      },
      {
        id: "q2",
        question_text: "What is the synonym of Abundant?",
        option_a: "Scarce",
        option_b: "Limited",
        option_c: "Plentiful",
        option_d: "Rare",
        correct_option: "C",
        explanation: "Abundant berarti plentiful atau berlimpah.",
        question_order: 2,
        points: 1,
      },
    ],
  },
  {
    id: "demo-2",
    title: "TOEFL Practice Test 2",
    description: "Latihan lanjutan untuk persiapan TOEFL.",
    duration_minutes: 90,
    passing_score: 75,
    is_active: true,
    attemptsCount: 15,
    questions: [],
  },
  {
    id: "demo-3",
    title: "TOEFL Practice Test 3",
    description: "Simulasi ujian TOEFL.",
    duration_minutes: 120,
    passing_score: 80,
    is_active: false,
    attemptsCount: 8,
    questions: [],
  },
];

const emptyTest = {
  title: "",
  description: "",
  duration_minutes: 60,
  passing_score: 70,
  is_active: true,
};

const emptyQuestion = {
  question_text: "",
  option_a: "",
  option_b: "",
  option_c: "",
  option_d: "",
  correct_option: "A",
  explanation: "",
  question_order: 1,
  points: 1,
};

function TryoutManagementPage() {
  const [tests, setTests] = useState(initialTests);
  const [search, setSearch] = useState("");
  const [selectedTestId, setSelectedTestId] = useState(null);

  const [modal, setModal] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [testForm, setTestForm] = useState(emptyTest);
  const [questionForm, setQuestionForm] = useState(emptyQuestion);

  const selectedTest = tests.find(
    (test) => test.id === selectedTestId
  );

  const totalQuestions = tests.reduce(
    (total, test) => total + test.questions.length,
    0
  );

  const totalAttempts = tests.reduce(
    (total, test) => total + test.attemptsCount,
    0
  );

  const activeTests = tests.filter(
    (test) => test.is_active
  ).length;

  const filteredTests = useMemo(
    () =>
      tests.filter((test) =>
        test.title.toLowerCase().includes(search.toLowerCase())
      ),
    [tests, search]
  );

  // =========================
  // TEST CRUD
  // =========================

  const openAddTest = () => {
    setEditingId(null);
    setTestForm({ ...emptyTest });
    setModal("test");
  };

  const openEditTest = (test) => {
    setEditingId(test.id);

    setTestForm({
      title: test.title,
      description: test.description || "",
      duration_minutes: test.duration_minutes,
      passing_score: test.passing_score,
      is_active: test.is_active,
    });

    setModal("test");
  };

  const saveTest = (e) => {
    e.preventDefault();

    if (!testForm.title.trim()) return;

    if (editingId) {
      setTests((current) =>
        current.map((test) =>
          test.id === editingId
            ? { ...test, ...testForm }
            : test
        )
      );
    } else {
      setTests((current) => [
        ...current,
        {
          ...testForm,
          id: `demo-${Date.now()}`,
          attemptsCount: 0,
          questions: [],
        },
      ]);
    }

    setModal("");
  };

  // =========================
  // QUESTION CRUD
  // =========================

  const openAddQuestion = () => {
    setEditingId(null);

    setQuestionForm({
      ...emptyQuestion,
      question_order: selectedTest.questions.length + 1,
    });

    setModal("question");
  };

  const openEditQuestion = (question) => {
    setEditingId(question.id);

    setQuestionForm({
      question_text: question.question_text,
      option_a: question.option_a,
      option_b: question.option_b,
      option_c: question.option_c,
      option_d: question.option_d,
      correct_option: question.correct_option,
      explanation: question.explanation || "",
      question_order: question.question_order,
      points: Number(question.points),
    });

    setModal("question");
  };

  const saveQuestion = (e) => {
    e.preventDefault();

    if (!questionForm.question_text.trim()) return;

    const duplicateOrder = selectedTest.questions.some(
      (question) =>
        question.question_order === Number(questionForm.question_order) &&
        question.id !== editingId
    );

    if (duplicateOrder) {
      alert("Nomor urutan soal sudah digunakan.");
      return;
    }

    setTests((current) =>
      current.map((test) => {
        if (test.id !== selectedTestId) return test;

        const questions = editingId
          ? test.questions.map((question) =>
              question.id === editingId
                ? { ...question, ...questionForm }
                : question
            )
          : [
              ...test.questions,
              {
                ...questionForm,
                id: `q-${Date.now()}`,
              },
            ];

        return {
          ...test,
          questions: questions.sort(
            (a, b) => a.question_order - b.question_order
          ),
        };
      })
    );

    setModal("");
  };

  // =========================
  // DELETE / DEACTIVATE
  // =========================

  const deactivateTest = (test) => {
    if (!window.confirm(
      `Nonaktifkan ${test.title}? Paket tidak akan dihapus permanen.`
    )) return;

    setTests((current) =>
      current.map((item) =>
        item.id === test.id
          ? { ...item, is_active: false }
          : item
      )
    );
  };

  const deleteQuestion = (question) => {
    if (!window.confirm("Hapus pertanyaan ini dari simulasi?")) return;

    setTests((current) =>
      current.map((test) =>
        test.id === selectedTestId
          ? {
              ...test,
              questions: test.questions.filter(
                (item) => item.id !== question.id
              ),
            }
          : test
      )
    );
  };

  const changeTab = () => {
    setSelectedTestId(null);
    setSearch("");
  };

  return (
    <main className="tryout-page">

      {/* HEADER */}
      <header className="tryout-header">
        <div>
          <a href="/admin/dashboard" className="tryout-back">
            <ArrowLeft size={16} />
            Kembali ke Dashboard
          </a>

          <span className="tryout-eyebrow">
            NOLA ADMINISTRATION
          </span>

          <h1>Tryout Management</h1>

          <p>
            Kelola paket Tryout dan pertanyaan ujian NOLA.
          </p>
        </div>

        <div className="tryout-header-icon">
          <GraduationCap size={30} />
        </div>
      </header>

      {/* OVERVIEW */}
      {!selectedTest && (
        <>
          <section className="tryout-welcome">
            <div>
              <span>TRYOUT LEARNING MANAGEMENT</span>

              <h2>Manage your Tryout tests.</h2>

              <p>
                Kelola paket ujian, pertanyaan, dan
                aktivitas Tryout dalam satu tempat.
              </p>

              <button
                className="tryout-primary-button"
                onClick={openAddTest}
              >
                <Plus size={17} />
                Tambah Paket Tryout
              </button>
            </div>

            <GraduationCap size={85} />
          </section>

          <section className="tryout-stats">
            <article className="tryout-stat-card">
              <div><ClipboardList size={21} /></div>
              <span>Total Paket Tryout</span>
              <strong>{tests.length}</strong>
              <small>Semua paket</small>
            </article>

            <article className="tryout-stat-card">
              <div><CheckCircle2 size={21} /></div>
              <span>Active Tests</span>
              <strong>{activeTests}</strong>
              <small>Paket aktif</small>
            </article>

            <article className="tryout-stat-card">
              <div><FileQuestion size={21} /></div>
              <span>Total Questions</span>
              <strong>{totalQuestions}</strong>
              <small>Semua pertanyaan</small>
            </article>

            <article className="tryout-stat-card">
              <div><Users size={21} /></div>
              <span>Total Attempts</span>
              <strong>{totalAttempts}</strong>
              <small>Jumlah percobaan</small>
            </article>
          </section>
        </>
      )}

      {/* CONTENT PANEL */}
      <section className="tryout-panel">

        {selectedTest ? (
          <>
            {/* DETAIL TEST */}
            <button
              className="tryout-detail-back"
              onClick={changeTab}
            >
              <ArrowLeft size={16} />
              Kembali ke daftar paket
            </button>

            <div className="tryout-detail-heading">
              <div>
                <span className="tryout-eyebrow">
                  TRYOUT TEST DETAILS
                </span>

                <h2>{selectedTest.title}</h2>

                <p>{selectedTest.description}</p>
              </div>

              <button
                className="tryout-icon-button"
                onClick={() => openEditTest(selectedTest)}
                aria-label="Edit test"
              >
                <Pencil size={17} />
              </button>
            </div>

            <div className="tryout-meta">
              <span>
                <Clock size={14} />
                {selectedTest.duration_minutes} Menit
              </span>

              <span>
                Passing Score: {selectedTest.passing_score}
              </span>

              <span>
                {selectedTest.questions.length} Questions
              </span>

              <span className={
                selectedTest.is_active
                  ? "tryout-active"
                  : "tryout-inactive"
              }>
                {selectedTest.is_active ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="tryout-section-heading">
              <div>
                <h3>Question Management</h3>
                <p>Kelola pertanyaan dalam paket Tryout ini.</p>
              </div>

              <button
                className="tryout-primary-button"
                onClick={openAddQuestion}
                disabled={!selectedTest.is_active}
              >
                <Plus size={16} />
                Tambah Soal
              </button>
            </div>

            <div className="tryout-question-list">
              {selectedTest.questions
                .slice()
                .sort(
                  (a, b) => a.question_order - b.question_order
                )
                .map((question) => (
                  <article
                    className="tryout-question-card"
                    key={question.id}
                  >
                    <div className="tryout-question-number">
                      {String(question.question_order).padStart(2, "0")}
                    </div>

                    <div className="tryout-question-content">
                      <strong>{question.question_text}</strong>

                      <div className="tryout-options">
                        {["a", "b", "c", "d"].map((option) => (
                          <span
                            key={option}
                            className={
                              question.correct_option === option.toUpperCase()
                                ? "correct"
                                : ""
                            }
                          >
                            {option.toUpperCase()}.{" "}
                            {question[`option_${option}`]}
                          </span>
                        ))}
                      </div>

                      <small>
                        Jawaban benar: {question.correct_option}
                        {" · "}
                        {question.points} Points
                      </small>

                      {question.explanation && (
                        <p className="tryout-explanation">
                          {question.explanation}
                        </p>
                      )}
                    </div>

                    <div className="tryout-actions">
                      <button
                        onClick={() => openEditQuestion(question)}
                        aria-label="Edit question"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => deleteQuestion(question)}
                        aria-label="Delete question"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </article>
                ))}

              {selectedTest.questions.length === 0 && (
                <div className="tryout-empty">
                  <FileQuestion size={35} />
                  <p>Belum ada pertanyaan dalam paket ini.</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* TEST LIST */}
            <div className="tryout-section-heading">
              <div>
                <h2>Daftar Paket Tryout</h2>
                <p>Kelola semua paket ujian NOLA.</p>
              </div>

              <button
                className="tryout-primary-button"
                onClick={openAddTest}
              >
                <Plus size={16} />
                Tambah Tryout
              </button>
            </div>

            <div className="tryout-toolbar">
              <div className="tryout-search">
                <Search size={18} />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari paket Tryout..."
                />
              </div>
            </div>

            <div className="tryout-test-list">
              {filteredTests.map((test) => (
                <article className="tryout-test-card" key={test.id}>
                  <div className="tryout-test-icon">
                    <GraduationCap size={24} />
                  </div>

                  <div className="tryout-test-info">
                    <strong>{test.title}</strong>

                    <span>{test.description}</span>

                    <small>
                      {test.questions.length} Questions
                      {" · "}
                      {test.duration_minutes} Minutes
                      {" · "}
                      Passing Score {test.passing_score}
                      {" · "}
                      {test.attemptsCount} Attempts
                    </small>
                  </div>

                  <span className={
                    `tryout-status ${
                      test.is_active ? "active" : "inactive"
                    }`
                  }>
                    {test.is_active ? "Active" : "Inactive"}
                  </span>

                  <div className="tryout-actions">
                    <button
                      onClick={() => setSelectedTestId(test.id)}
                      aria-label="View details"
                    >
                      <Eye size={16} />
                    </button>

                    <button
                      onClick={() => openEditTest(test)}
                      aria-label="Edit test"
                    >
                      <Pencil size={16} />
                    </button>

                    {test.is_active && (
                      <button
                        onClick={() => deactivateTest(test)}
                        aria-label="Deactivate test"
                      >
                        <ToggleLeft size={17} />
                      </button>
                    )}
                  </div>
                </article>
              ))}

              {filteredTests.length === 0 && (
                <div className="tryout-empty">
                  <Search size={32} />
                  <p>Paket Tryout tidak ditemukan.</p>
                </div>
              )}
            </div>
          </>
        )}
      </section>

      <footer className="tryout-footer">
        © 2026 NOLA Learning Platform · Tryout Management
      </footer>

      {/* TEST MODAL */}
      {modal === "test" && (
        <div
          className="tryout-overlay"
          onClick={() => setModal("")}
        >
          <section
            className="tryout-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="tryout-modal-heading">
              <div>
                <span className="tryout-eyebrow">TRYOUT TEST</span>
                <h2>
                  {editingId ? "Edit Paket Tryout" : "Tambah Paket Tryout"}
                </h2>
              </div>

              <button onClick={() => setModal("")}>
                <X size={20} />
              </button>
            </div>

            <form className="tryout-form" onSubmit={saveTest}>
              <label>
                Nama Paket *
                <input
                  required
                  maxLength={200}
                  value={testForm.title}
                  onChange={(e) => setTestForm({
                    ...testForm,
                    title: e.target.value,
                  })}
                  placeholder="Contoh: TOEFL Practice Test 1"
                />
              </label>

              <label>
                Deskripsi
                <textarea
                  rows="3"
                  value={testForm.description}
                  onChange={(e) => setTestForm({
                    ...testForm,
                    description: e.target.value,
                  })}
                  placeholder="Deskripsi paket Tryout..."
                />
              </label>

              <div className="tryout-form-two">
                <label>
                  Durasi (Menit) *
                  <input
                    type="number"
                    min="1"
                    max="600"
                    required
                    value={testForm.duration_minutes}
                    onChange={(e) => setTestForm({
                      ...testForm,
                      duration_minutes: Number(e.target.value),
                    })}
                  />
                </label>

                <label>
                  Passing Score *
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="0.01"
                    required
                    value={testForm.passing_score}
                    onChange={(e) => setTestForm({
                      ...testForm,
                      passing_score: Number(e.target.value),
                    })}
                  />
                </label>
              </div>

              <label className="tryout-checkbox">
                <input
                  type="checkbox"
                  checked={testForm.is_active}
                  onChange={(e) => setTestForm({
                    ...testForm,
                    is_active: e.target.checked,
                  })}
                />
                Paket Tryout aktif
              </label>

              <div className="tryout-form-actions">
                <button
                  type="button"
                  className="tryout-cancel"
                  onClick={() => setModal("")}
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="tryout-primary-button"
                >
                  {editingId ? "Simpan Perubahan" : "Tambah Paket"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* QUESTION MODAL */}
      {modal === "question" && (
        <div
          className="tryout-overlay"
          onClick={() => setModal("")}
        >
          <section
            className="tryout-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="tryout-modal-heading">
              <div>
                <span className="tryout-eyebrow">QUESTION MANAGEMENT</span>
                <h2>
                  {editingId ? "Edit Pertanyaan" : "Tambah Pertanyaan"}
                </h2>
              </div>

              <button onClick={() => setModal("")}>
                <X size={20} />
              </button>
            </div>

            <form className="tryout-form" onSubmit={saveQuestion}>
              <label>
                Pertanyaan *
                <textarea
                  required
                  rows="3"
                  value={questionForm.question_text}
                  onChange={(e) => setQuestionForm({
                    ...questionForm,
                    question_text: e.target.value,
                  })}
                  placeholder="Tuliskan pertanyaan..."
                />
              </label>

              {["a", "b", "c", "d"].map((option) => (
                <label key={option}>
                  Option {option.toUpperCase()} *
                  <input
                    required
                    value={questionForm[`option_${option}`]}
                    onChange={(e) => setQuestionForm({
                      ...questionForm,
                      [`option_${option}`]: e.target.value,
                    })}
                    placeholder={`Pilihan ${option.toUpperCase()}`}
                  />
                </label>
              ))}

              <label>
                Jawaban Benar *
                <select
                  value={questionForm.correct_option}
                  onChange={(e) => setQuestionForm({
                    ...questionForm,
                    correct_option: e.target.value,
                  })}
                >
                  {["A", "B", "C", "D"].map((option) => (
                    <option key={option} value={option}>
                      Option {option}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Explanation
                <textarea
                  rows="3"
                  value={questionForm.explanation}
                  onChange={(e) => setQuestionForm({
                    ...questionForm,
                    explanation: e.target.value,
                  })}
                  placeholder="Pembahasan jawaban..."
                />
              </label>

              <div className="tryout-form-two">
                <label>
                  Question Order *
                  <input
                    type="number"
                    min="1"
                    max="32767"
                    required
                    value={questionForm.question_order}
                    onChange={(e) => setQuestionForm({
                      ...questionForm,
                      question_order: Number(e.target.value),
                    })}
                  />
                </label>

                <label>
                  Points *
                  <input
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={questionForm.points}
                    onChange={(e) => setQuestionForm({
                      ...questionForm,
                      points: Number(e.target.value),
                    })}
                  />
                </label>
              </div>

              <div className="tryout-form-actions">
                <button
                  type="button"
                  className="tryout-cancel"
                  onClick={() => setModal("")}
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="tryout-primary-button"
                >
                  {editingId ? "Simpan Perubahan" : "Tambah Pertanyaan"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

export default TryoutManagementPage;
