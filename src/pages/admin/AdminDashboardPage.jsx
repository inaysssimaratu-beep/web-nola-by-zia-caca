
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Mic,
  GraduationCap,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  Bell,
} from "lucide-react";

import "./AdminDashboardPage.css";

// MENU SIDEBAR
const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "User Management", icon: Users },
  { label: "Grammar", icon: BookOpen },
  { label: "Vocabulary", icon: BookOpen },
  { label: "Speaking", icon: Mic },
  { label: "Tryout Management", icon: GraduationCap },
  { label: "Analytics", icon: ChartNoAxesCombined },
  { label: "Settings", icon: Settings },
];

// ROUTE SETIAP MENU
const menuRoutes = {
  Dashboard: "/admin/dashboard",
  "User Management": "/admin/users",
  Grammar: "/admin/grammar",
  Vocabulary: "/admin/vocabulary",
  Speaking: "/admin/speaking",
  "Tryout Management": "/admin/tryout",
  Analytics: "/admin/analytics",
  Settings: "/admin/settings",
};

// STATISTIK DASHBOARD
const statistics = [
  {
    label: "Total Pengguna",
    value: "1.250",
    change: "+12% bulan ini",
    icon: Users,
  },
  {
    label: "Materi Pembelajaran",
    value: "86",
    change: "Semua materi",
    icon: BookOpen,
  },
  {
    label: "Paket Tryout",
    value: "3",
    change: "Semua paket tes",
    icon: GraduationCap,
  },
  {
    label: "Speaking Lessons",
    value: "28",
    change: "Materi tersedia",
    icon: Mic,
  },
];

function AdminDashboardPage() {
  return (
    <div className="admin-dashboard">

      {/* SIDEBAR */}
      <aside className="admin-sidebar">

        <a href="/" className="dashboard-brand">
          NOLA<span>.</span>
          <small>ADMIN PORTAL</small>
        </a>

        <p className="sidebar-heading">
          MENU UTAMA
        </p>

        <nav className="sidebar-menu">

          {menuItems.map((item) => {
            const Icon = item.icon;
            const route = menuRoutes[item.label];

            return (
              <a
                href={route || "#"}
                key={item.label}
                className={`sidebar-link ${
                  item.label === "Dashboard" ? "selected" : ""
                }`}
                onClick={(e) => {
                  if (!route) {
                    e.preventDefault();
                  }
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </a>
            );
          })}

        </nav>

        {/* PROFILE & LOGOUT */}
        <div className="sidebar-bottom">

          <div className="admin-profile">

            <div className="profile-avatar">
              A
            </div>

            <div>
              <strong>Administrator</strong>
              <span>Super Admin</span>
            </div>

          </div>

          <a href="/admin" className="logout-link">
            <LogOut size={18} />
            Keluar
          </a>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main">

        {/* HEADER */}
        <header className="dashboard-header">

          <div>
            <span className="dashboard-eyebrow">
              NOLA ADMINISTRATION
            </span>

            <h1>Dashboard</h1>

            <p>
              Selamat datang kembali, Administrator!
            </p>
          </div>

          <div className="header-actions">

            <button
              className="notification-button"
              aria-label="Notifikasi"
            >
              <Bell size={20} />
            </button>

            <div className="header-avatar">
              A
            </div>

          </div>
        </header>

        {/* WELCOME BANNER */}
        <section className="dashboard-welcome">

          <div>
            <span>ADMIN OVERVIEW</span>

            <h2>
              Kelola NOLA dengan lebih mudah.
            </h2>

            <p>
              Pantau pengguna dan aktivitas platform
              pembelajaran NOLA.
            </p>
          </div>

          <GraduationCap size={76} />

        </section>

        {/* STATISTICS */}
        <section className="dashboard-section">

          <div className="section-heading">

            <div>
              <h2>Ringkasan Platform</h2>

              <p>
                Gambaran umum data NOLA.
              </p>
            </div>

            <span className="demo-label">
              DATA SIMULASI
            </span>

          </div>

          <div className="statistics-grid">

            {statistics.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="stat-card"
                  key={item.label}
                >

                  <div className="stat-top">

                    <span>{item.label}</span>

                    <div className="stat-icon">
                      <Icon size={21} />
                    </div>

                  </div>

                  <strong className="stat-value">
                    {item.value}
                  </strong>

                  <span className="stat-change">
                    {item.change}
                  </span>

                </article>
              );
            })}

          </div>
        </section>

        {/* RECENT ACTIVITIES */}
        <section className="dashboard-section">

          <div className="section-heading">

            <div>
              <h2>Aktivitas Terbaru</h2>

              <p>
                Contoh tampilan aktivitas administrator.
              </p>
            </div>

            <button className="view-all-button">
              Lihat Semua
            </button>

          </div>

          <div className="activity-table">

            <div className="activity-row activity-head">
              <span>AKTIVITAS</span>
              <span>PENGGUNA</span>
              <span>STATUS</span>
            </div>

            <div className="activity-row">
              <span>Pengguna baru terdaftar</span>
              <span>Student NOLA</span>
              <span className="status-badge">
                Selesai
              </span>
            </div>

            <div className="activity-row">
              <span>Materi Grammar diperbarui</span>
              <span>Administrator</span>
              <span className="status-badge">
                Selesai
              </span>
            </div>

            <div className="activity-row">
              <span>Paket Tryout baru ditambahkan</span>
              <span>Administrator</span>
              <span className="status-badge">
                Selesai
              </span>
            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="dashboard-footer">
          © 2026 NOLA Learning Platform · Admin Workspace
        </footer>

      </main>
    </div>
  );
}

export default AdminDashboardPage;
