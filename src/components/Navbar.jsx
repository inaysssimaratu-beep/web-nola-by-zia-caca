
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import "./Navbar.css";

const menuItems = [
  { key: "home", label: "Beranda", path: "/", anchor: "#home" },
  { key: "features", label: "Fitur", path: "/fitur", anchor: "#fitur-top" },
  { key: "about", label: "Tentang", path: "/tentang", anchor: "#about-top" },
];

function Navbar({ activePage = "home" }) {
  const current = menuItems.find((item) => item.key === activePage);

  return (
    <nav className="navbar" aria-label="Navigasi utama">
      <a href={current ? current.anchor : "/"} className="navbar-logo">
        NOLA<span>.</span>
      </a>

      <div className="navbar-menu">
        {menuItems.map((item) => (
          <a
            key={item.key}
            href={activePage === item.key ? item.anchor : item.path}
            className={activePage === item.key ? "active" : ""}
            aria-current={activePage === item.key ? "page" : undefined}
          >
            {item.label}
          </a>
        ))}
      </div>

      <div className="navbar-actions">
        <a href="/admin" className="navbar-admin-button">
          <ShieldCheck size={17} />
          Login Admin
        </a>

        <a href="#download" className="navbar-button">
          Download Sekarang
          <ArrowUpRight size={18} />
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
