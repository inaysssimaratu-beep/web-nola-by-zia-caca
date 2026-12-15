
import { useState } from "react";

import {
  ArrowLeft,
  Bell,
  UserRound,
  ShieldCheck,
  Info,
  Save,
  LockKeyhole,
} from "lucide-react";

import "./SettingsPage.css";

function SettingsPage() {
  const [profile, setProfile] = useState({
    name: "Administrator",
    email: "",
  });

  const [password, setPassword] = useState({
    current: "",
    newPassword: "",
    confirm: "",
  });

  const [notifications, setNotifications] = useState({
    newUser: true,
    activity: true,
    content: false,
  });

  const [message, setMessage] = useState("");

  // SIMPAN PROFIL
  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setMessage("Profil berhasil disimpan (simulasi).");
  };

  // UBAH PASSWORD
  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if (password.newPassword !== password.confirm) {
      setMessage("Konfirmasi password tidak cocok.");
      return;
    }

    if (!password.current || !password.newPassword) {
      setMessage("Lengkapi semua kolom password.");
      return;
    }

    setMessage("Password berhasil diperbarui (simulasi).");

    setPassword({
      current: "",
      newPassword: "",
      confirm: "",
    });
  };

  // NOTIFICATION SETTINGS
  const handleNotification = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <main className="settings-page">

      {/* BACK TO DASHBOARD */}
      <a
        href="/admin/dashboard"
        className="settings-back-button"
      >
        <ArrowLeft size={19} />
        Kembali ke Dashboard
      </a>

      {/* HEADER */}
      <header className="settings-page-header">

        <div>
          <span className="settings-eyebrow">
            NOLA ADMINISTRATION
          </span>

          <h1>Settings</h1>

          <p>
            Kelola akun dan pengaturan administrator NOLA.
          </p>
        </div>

        <div className="settings-header-actions">

          <button
            className="settings-notification-button"
            aria-label="Notifikasi"
            type="button"
          >
            <Bell size={20} />
          </button>

          <div className="settings-header-avatar">
            A
          </div>

        </div>

      </header>

      {/* SUCCESS / ERROR MESSAGE */}
      {message && (
        <div className="settings-message" role="status">
          {message}

          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Tutup pesan"
          >
            ×
          </button>
        </div>
      )}

      {/* =================================
          ADMIN PROFILE
      ================================= */}

      <section className="settings-section">

        <div className="settings-section-heading">

          <div className="settings-heading-icon">
            <UserRound size={21} />
          </div>

          <div>
            <h2>Admin Profile</h2>
            <p>Informasi akun administrator.</p>
          </div>

        </div>

        <form
          className="settings-card"
          onSubmit={handleProfileSubmit}
        >

          <div className="settings-avatar">
            A
          </div>

          <div className="settings-form-grid">

            <div className="settings-field">

              <label>Nama Administrator</label>

              <input
                type="text"
                value={profile.name}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    name: e.target.value,
                  })
                }
                placeholder="Masukkan nama"
                required
              />

            </div>

            <div className="settings-field">

              <label>Email Administrator</label>

              <input
                type="email"
                value={profile.email}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    email: e.target.value,
                  })
                }
                placeholder="Masukkan email"
              />

            </div>

          </div>

          <button
            type="submit"
            className="settings-save-button"
          >
            <Save size={17} />
            Simpan Profil
          </button>

        </form>

      </section>

      {/* =================================
          SECURITY
      ================================= */}

      <section className="settings-section">

        <div className="settings-section-heading">

          <div className="settings-heading-icon">
            <ShieldCheck size={21} />
          </div>

          <div>
            <h2>Security</h2>
            <p>Kelola keamanan akun administrator.</p>
          </div>

        </div>

        <form
          className="settings-card"
          onSubmit={handlePasswordSubmit}
        >

          <div className="settings-field">

            <label>Password Saat Ini</label>

            <input
              type="password"
              value={password.current}
              onChange={(e) =>
                setPassword({
                  ...password,
                  current: e.target.value,
                })
              }
              placeholder="Masukkan password saat ini"
              required
            />

          </div>

          <div className="settings-form-grid">

            <div className="settings-field">

              <label>Password Baru</label>

              <input
                type="password"
                value={password.newPassword}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    newPassword: e.target.value,
                  })
                }
                placeholder="Masukkan password baru"
                minLength={8}
                required
              />

            </div>

            <div className="settings-field">

              <label>Konfirmasi Password</label>

              <input
                type="password"
                value={password.confirm}
                onChange={(e) =>
                  setPassword({
                    ...password,
                    confirm: e.target.value,
                  })
                }
                placeholder="Ulangi password baru"
                minLength={8}
                required
              />

            </div>

          </div>

          <button
            type="submit"
            className="settings-save-button"
          >
            <LockKeyhole size={17} />
            Perbarui Password
          </button>

        </form>

      </section>

      {/* =================================
          NOTIFICATIONS
      ================================= */}

      <section className="settings-section">

        <div className="settings-section-heading">

          <div className="settings-heading-icon">
            <Bell size={21} />
          </div>

          <div>
            <h2>Notifications</h2>
            <p>Atur pemberitahuan untuk administrator.</p>
          </div>

        </div>

        <div className="settings-card">

          {/* NEW USER */}
          <div className="notification-setting">

            <div>
              <strong>Pengguna Baru</strong>

              <p>
                Notifikasi ketika pengguna baru mendaftar.
              </p>
            </div>

            <label className="settings-switch">

              <input
                type="checkbox"
                checked={notifications.newUser}
                onChange={() => handleNotification("newUser")}
              />

              <span></span>

            </label>

          </div>

          {/* LEARNING ACTIVITY */}
          <div className="notification-setting">

            <div>
              <strong>Aktivitas Pembelajaran</strong>

              <p>
                Pemberitahuan aktivitas pengguna NOLA.
              </p>
            </div>

            <label className="settings-switch">

              <input
                type="checkbox"
                checked={notifications.activity}
                onChange={() => handleNotification("activity")}
              />

              <span></span>

            </label>

          </div>

          {/* CONTENT UPDATE */}
          <div className="notification-setting">

            <div>
              <strong>Pembaruan Materi</strong>

              <p>
                Notifikasi ketika materi pembelajaran diperbarui.
              </p>
            </div>

            <label className="settings-switch">

              <input
                type="checkbox"
                checked={notifications.content}
                onChange={() => handleNotification("content")}
              />

              <span></span>

            </label>

          </div>

        </div>

      </section>

      {/* =================================
          ABOUT NOLA
      ================================= */}

      <section className="settings-section">

        <div className="settings-section-heading">

          <div className="settings-heading-icon">
            <Info size={21} />
          </div>

          <div>
            <h2>About NOLA</h2>
            <p>Informasi platform pembelajaran NOLA.</p>
          </div>

        </div>

        <div className="settings-card about-settings">

          <div className="about-logo">
            NOLA<span>.</span>
          </div>

          <div>
            <h3>NOLA Learning Platform</h3>

            <p>
              Your world, your words. Your way.
            </p>
          </div>

          <div className="about-version">

            <span>Admin Portal</span>

            <strong>Version 1.0.0 (Demo)</strong>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="settings-footer">
        © 2026 NOLA Learning Platform · Admin Workspace
      </footer>

    </main>
  );
}

export default SettingsPage;
