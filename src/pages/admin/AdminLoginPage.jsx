
import { ShieldCheck, ArrowLeft } from "lucide-react";
import "./AdminLoginPage.css";

function AdminLoginPage() {
  return (
    <main className="admin-login-page">
      <a href="/" className="admin-back">
        <ArrowLeft size={17} />
        Kembali ke NOLA
      </a>

      <section className="admin-login-card">
        <div className="admin-logo">
          NOLA<span>.</span>
        </div>

        <div className="admin-icon">
          <ShieldCheck size={30} />
        </div>

        <p className="admin-eyebrow">
          ADMINISTRATION PORTAL
        </p>

        <h1>
          Selamat Datang!
        </h1>

        <p className="admin-description">
          Masuk ke portal administrator NOLA
          untuk mengelola platform pembelajaran.
        </p>

        <a
          href="/admin/dashboard"
          className="admin-google-button"
        >
          <span className="google-letter">G</span>
          Masuk dengan Google
        </a>

        <div className="admin-security">
          <ShieldCheck size={15} />
          <span>Akses khusus administrator NOLA</span>
        </div>

        <p className="admin-footer">
          © 2026 NOLA Learning Platform
        </p>
      </section>
    </main>
  );
}

export default AdminLoginPage;
