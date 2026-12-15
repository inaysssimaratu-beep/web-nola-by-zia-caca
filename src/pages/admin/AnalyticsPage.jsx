
import { useMemo, useState } from "react";

import {
  Users,
  UserCheck,
  Activity,
  TrendingUp,
  BookOpen,
  GraduationCap,
  Clock,
  CalendarDays,
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";

import "./AnalyticsPage.css";

// =====================================
// DATA SIMULASI ANALYTICS
// =====================================

const analyticsData = {
  "7d": {
    users: 1250,
    activeUsers: 1080,

    activities: 845,

    growth: [
      { label: "Sen", value: 12 },
      { label: "Sel", value: 18 },
      { label: "Rab", value: 15 },
      { label: "Kam", value: 25 },
      { label: "Jum", value: 21 },
      { label: "Sab", value: 32 },
      { label: "Min", value: 28 },
    ],

    activity: [
      { label: "Grammar", value: 35 },
      { label: "Vocabulary", value: 30 },
      { label: "Speaking", value: 20 },
      { label: "Tryout", value: 15 },
    ],

    progress: [
      { label: "Grammar", value: 78 },
      { label: "Vocabulary", value: 72 },
    ],

    duration: 428,
  },

  "30d": {
    users: 1250,
    activeUsers: 1080,

    activities: 3240,

    growth: [
      { label: "Minggu 1", value: 45 },
      { label: "Minggu 2", value: 62 },
      { label: "Minggu 3", value: 55 },
      { label: "Minggu 4", value: 83 },
    ],

    activity: [
      { label: "Grammar", value: 38 },
      { label: "Vocabulary", value: 29 },
      { label: "Speaking", value: 21 },
      { label: "Tryout", value: 12 },
    ],

    progress: [
      { label: "Grammar", value: 76 },
      { label: "Vocabulary", value: 69 },
    ],

    duration: 1835,
  },

  "12m": {
    users: 1250,
    activeUsers: 1080,

    activities: 28450,

    growth: [
      { label: "Jan", value: 35 },
      { label: "Feb", value: 48 },
      { label: "Mar", value: 62 },
      { label: "Apr", value: 55 },
      { label: "Mei", value: 75 },
      { label: "Jun", value: 83 },
      { label: "Jul", value: 91 },
      { label: "Agu", value: 105 },
      { label: "Sep", value: 118 },
      { label: "Okt", value: 130 },
      { label: "Nov", value: 145 },
      { label: "Des", value: 160 },
    ],

    activity: [
      { label: "Grammar", value: 36 },
      { label: "Vocabulary", value: 31 },
      { label: "Speaking", value: 19 },
      { label: "Tryout", value: 14 },
    ],

    progress: [
      { label: "Grammar", value: 80 },
      { label: "Vocabulary", value: 74 },
    ],

    duration: 16480,
  },
};

// =====================================
// RECENT ACTIVITIES (SIMULASI)
// =====================================

const recentActivities = [
  {
    name: "Student NOLA",
    activity: "Grammar Learning",
    type: "Grammar",
    date: "Hari ini",
    status: "Selesai",
  },
  {
    name: "Student NOLA",
    activity: "Vocabulary Review",
    type: "Vocabulary",
    date: "Hari ini",
    status: "Selesai",
  },
  {
    name: "Student NOLA",
    activity: "Speaking Practice",
    type: "Speaking",
    date: "Kemarin",
    status: "Selesai",
  },
  {
    name: "Student NOLA",
    activity: "TOEFL Tryout",
    type: "Tryout",
    date: "Kemarin",
    status: "Selesai",
  },
];

// =====================================
// ANALYTICS PAGE
// =====================================

function AnalyticsPage() {
  const [period, setPeriod] = useState("30d");

  const data = useMemo(
    () => analyticsData[period],
    [period]
  );

  const growthMax = Math.max(
    ...data.growth.map((item) => item.value),
    1
  );

  const formatNumber = (number) =>
    new Intl.NumberFormat("id-ID").format(number);

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remaining = minutes % 60;

    return hours > 0
      ? `${hours} jam ${remaining} menit`
      : `${remaining} menit`;
  };

  return (
    <main className="analytics-page">
        <a
        href="/admin/dashboard"
        className="analytics-back-button"
        >
        <ArrowLeft size={19} />
        Kembali ke Dashboard
        </a>
      {/* HEADER */}
      <header className="analytics-header">
        <div>
          <span className="analytics-eyebrow">
            NOLA ADMINISTRATION
          </span>

          <h1>Analytics</h1>

          <p>
            Pantau perkembangan dan performa pembelajaran
            seluruh platform NOLA.
          </p>
        </div>

        <div className="analytics-header-icon">
          <TrendingUp size={29} />
        </div>

      </header>

      {/* FILTER PERIODE */}
      <section className="analytics-filter">

        <div>
          <CalendarDays size={18} />
          <span>Periode Laporan</span>
        </div>

        <div className="analytics-periods">

          {[
            { label: "7 Hari", value: "7d" },
            { label: "30 Hari", value: "30d" },
            { label: "12 Bulan", value: "12m" },
          ].map((item) => (
            <button
              key={item.value}
              className={
                period === item.value ? "selected" : ""
              }
              onClick={() => setPeriod(item.value)}
            >
              {item.label}
            </button>
          ))}

        </div>

      </section>

      {/* SIMULATION NOTICE */}
      <div className="analytics-demo-note">
        <Activity size={16} />
        DATA SIMULASI — Belum terhubung dengan database NOLA.
      </div>

      {/* USER STATISTICS */}
      <section className="analytics-stats">

        <article className="analytics-stat-card">

          <div className="analytics-stat-top">

            <div className="analytics-stat-icon blue">
              <Users size={21} />
            </div>

            <span className="analytics-trend positive">
              <ArrowUpRight size={14} />
              12%
            </span>

          </div>

          <span>Total Pengguna</span>

          <strong>
            {formatNumber(data.users)}
          </strong>

          <small>Seluruh akun terdaftar</small>

        </article>

        <article className="analytics-stat-card">

          <div className="analytics-stat-top">

            <div className="analytics-stat-icon green">
              <UserCheck size={21} />
            </div>

            <span className="analytics-trend positive">
              <ArrowUpRight size={14} />
              8%
            </span>

          </div>

          <span>Akun Aktif</span>

          <strong>
            {formatNumber(data.activeUsers)}
          </strong>

          <small>Status akun aktif</small>

        </article>

        <article className="analytics-stat-card">

          <div className="analytics-stat-top">

            <div className="analytics-stat-icon purple">
              <Activity size={21} />
            </div>

            <span className="analytics-trend positive">
              <ArrowUpRight size={14} />
              15%
            </span>

          </div>

          <span>Learning Activities</span>

          <strong>
            {formatNumber(data.activities)}
          </strong>

          <small>Catatan aktivitas belajar</small>

        </article>

      </section>

      {/* USER GROWTH & LEARNING ACTIVITY */}
      <section className="analytics-grid-main">

        {/* USER GROWTH */}
        <article className="analytics-card analytics-growth-card">

          <div className="analytics-card-heading">

            <div>
              <h2>User Growth</h2>
              <p>Perkembangan pengguna baru NOLA.</p>
            </div>

            <div className="analytics-card-icon">
              <TrendingUp size={19} />
            </div>

          </div>

          <div className="growth-chart">

            {data.growth.map((item) => (
              <div
                className="growth-column"
                key={item.label}
              >

                <strong>{item.value}</strong>

                <div className="growth-bar-wrapper">

                  <div
                    className="growth-bar"
                    style={{
                      height: `${(item.value / growthMax) * 100}%`,
                    }}
                  />

                </div>

                <span>{item.label}</span>

              </div>
            ))}

          </div>

          <div className="chart-legend">
            <span />
            Pengguna baru
          </div>

        </article>

        {/* LEARNING ACTIVITY */}
        <article className="analytics-card">

          <div className="analytics-card-heading">

            <div>
              <h2>Learning Activity</h2>
              <p>Distribusi aktivitas pembelajaran.</p>
            </div>

            <div className="analytics-card-icon">
              <Activity size={19} />
            </div>

          </div>

          <div className="activity-distribution">

            {data.activity.map((item, index) => (
              <div
                className="distribution-item"
                key={item.label}
              >

                <div className="distribution-info">

                  <span>
                    <i className={`module-dot dot-${index}`} />
                    {item.label}
                  </span>

                  <strong>{item.value}%</strong>

                </div>

                <div className="distribution-track">

                  <div
                    className={`distribution-fill fill-${index}`}
                    style={{
                      width: `${item.value}%`,
                    }}
                  />

                </div>

              </div>
            ))}

          </div>

          <div className="activity-total">

            <span>Total aktivitas</span>

            <strong>
              {formatNumber(data.activities)}
            </strong>

          </div>

        </article>

      </section>

      {/* LEARNING PROGRESS & DURATION */}
      <section className="analytics-grid-main">

        {/* LEARNING PROGRESS */}
        <article className="analytics-card">

          <div className="analytics-card-heading">

            <div>
              <h2>Learning Progress</h2>
              <p>Rata-rata perkembangan pembelajaran.</p>
            </div>

            <div className="analytics-card-icon">
              <BookOpen size={19} />
            </div>

          </div>

          <div className="learning-progress-list">

            {data.progress.map((item, index) => (
              <div
                className="learning-progress-item"
                key={item.label}
              >

                <div className="learning-progress-heading">

                  <div>
                    {index === 0
                      ? <BookOpen size={17} />
                      : <GraduationCap size={17} />
                    }

                    <strong>{item.label}</strong>
                  </div>

                  <strong>{item.value}%</strong>

                </div>

                <div className="learning-progress-track">

                  <div
                    className={`learning-progress-fill progress-${index}`}
                    style={{
                      width: `${item.value}%`,
                    }}
                  />

                </div>

              </div>
            ))}

          </div>

          <p className="analytics-card-footnote">
            Grammar berdasarkan mastery score.
            Vocabulary berdasarkan status penguasaan kata.
          </p>

        </article>

        {/* LEARNING DURATION */}
        <article className="analytics-card">

          <div className="analytics-card-heading">

            <div>
              <h2>Learning Duration</h2>
              <p>Total waktu belajar pengguna.</p>
            </div>

            <div className="analytics-card-icon">
              <Clock size={19} />
            </div>

          </div>

          <div className="duration-content">

            <div className="duration-icon">
              <Clock size={29} />
            </div>

            <strong>
              {formatDuration(data.duration)}
            </strong>

            <span>Total durasi pembelajaran</span>

          </div>

          <div className="duration-info">

            <span>Data sumber</span>

            <strong>learning_activity_logs</strong>

            <small>duration_seconds</small>

          </div>

        </article>

      </section>

      {/* RECENT ACTIVITIES */}
      <section className="analytics-card analytics-recent-card">

        <div className="analytics-card-heading">

          <div>
            <h2>Recent Learning Activities</h2>
            <p>Contoh catatan aktivitas pengguna NOLA.</p>
          </div>

          <div className="analytics-card-icon">
            <Activity size={19} />
          </div>

        </div>

        <div className="analytics-table-wrapper">

          <table className="analytics-table">

            <thead>
              <tr>
                <th>USER</th>
                <th>ACTIVITY</th>
                <th>MODULE</th>
                <th>DATE</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>

              {recentActivities.map((item, index) => (
                <tr key={index}>

                  <td>

                    <div className="analytics-user-cell">

                      <div className="analytics-user-avatar">
                        {item.name.charAt(0)}
                      </div>

                      {item.name}

                    </div>

                  </td>

                  <td>{item.activity}</td>

                  <td>
                    <span className="analytics-module-badge">
                      {item.type}
                    </span>
                  </td>

                  <td>{item.date}</td>

                  <td>
                    <span className="analytics-completed">
                      {item.status}
                    </span>
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

        <p className="analytics-table-note">
          Data contoh. Nantinya diambil dari learning_activity_logs.
        </p>

      </section>

      {/* FOOTER */}
      <footer className="analytics-footer">
        © 2026 NOLA Learning Platform · Analytics
      </footer>

    </main>
  );
}

export default AnalyticsPage;
