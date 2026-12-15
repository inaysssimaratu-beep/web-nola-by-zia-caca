
import { useMemo, useState } from "react";
import {
  Users,
  UserRound,
  UserX,
  Search,
  Eye,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  X,
  Power,
  Mail,
  CalendarDays,
  Filter,
} from "lucide-react";

import "./UserManagementPage.css";

const initialUsers = [
  {
    id: 1,
    name: "Andi Pratama",
    email: "andi@email.com",
    role: "USER",
    status: "Aktif",
    joined: "12 Des 2026",
  },
  {
    id: 2,
    name: "Siti Rahma",
    email: "siti@email.com",
    role: "USER",
    status: "Aktif",
    joined: "10 Des 2026",
  },
  {
    id: 3,
    name: "Budi Santoso",
    email: "budi@email.com",
    role: "USER",
    status: "Nonaktif",
    joined: "08 Des 2026",
  },
  {
    id: 4,
    name: "Dina Amelia",
    email: "dina@email.com",
    role: "USER",
    status: "Aktif",
    joined: "05 Des 2026",
  },
  {
    id: 5,
    name: "Rizky Ramadhan",
    email: "rizky@email.com",
    role: "USER",
    status: "Aktif",
    joined: "02 Des 2026",
  },
  {
    id: 6,
    name: "Nadia Putri",
    email: "nadia@email.com",
    role: "USER",
    status: "Nonaktif",
    joined: "28 Nov 2026",
  },
  {
    id: 7,
    name: "Fajar Maulana",
    email: "fajar@email.com",
    role: "USER",
    status: "Aktif",
    joined: "25 Nov 2026",
  },
  {
    id: 8,
    name: "Putri Maharani",
    email: "putri@email.com",
    role: "USER",
    status: "Aktif",
    joined: "20 Nov 2026",
  },
];

function UserManagementPage() {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Semua");
  const [selectedUser, setSelectedUser] = useState(null);
  const [page, setPage] = useState(1);

  const perPage = 5;

  // Statistik pengguna
  const activeCount = users.filter(
    (user) => user.status === "Aktif"
  ).length;

  const inactiveCount = users.length - activeCount;

  // Pencarian dan filter
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        user.name.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword);

      const matchesFilter =
        filter === "Semua" || user.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [users, search, filter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredUsers.length / perPage)
  );

  const visibleUsers = filteredUsers.slice(
    (page - 1) * perPage,
    page * perPage
  );

  // Mengubah status pengguna
  const toggleStatus = (id) => {
    setUsers((current) =>
      current.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Aktif"
                  ? "Nonaktif"
                  : "Aktif",
            }
          : user
      )
    );

    setSelectedUser(null);
  };

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const handleFilter = (value) => {
    setFilter(value);
    setPage(1);
  };

  return (
    <main className="users-page">

      {/* HEADER */}
      <header className="users-header">
        <div>
          <a href="/admin/dashboard" className="users-back">
            <ArrowLeft size={16} />
            Kembali ke Dashboard
          </a>

          <span className="users-eyebrow">
            NOLA ADMINISTRATION
          </span>

          <h1>Manajemen Pengguna</h1>

          <p>
            Kelola dan pantau seluruh akun pengguna NOLA.
          </p>
        </div>

        <div className="users-header-icon">
          <Users size={25} />
        </div>
      </header>

      {/* STATISTICS */}
      <section className="users-stat-grid">

        <article className="users-stat-card">
          <div className="users-stat-top">
            <span>Total Pengguna</span>
            <div className="users-stat-icon">
              <Users size={21} />
            </div>
          </div>

          <strong>{users.length}</strong>

          <small>Seluruh akun terdaftar</small>
        </article>

        <article className="users-stat-card">
          <div className="users-stat-top">
            <span>Pengguna Aktif</span>
            <div className="users-stat-icon active-icon">
              <UserRound size={21} />
            </div>
          </div>

          <strong>{activeCount}</strong>

          <small>Akun berstatus aktif</small>
        </article>

        <article className="users-stat-card">
          <div className="users-stat-top">
            <span>Pengguna Nonaktif</span>
            <div className="users-stat-icon inactive-icon">
              <UserX size={21} />
            </div>
          </div>

          <strong>{inactiveCount}</strong>

          <small>Akun berstatus nonaktif</small>
        </article>

      </section>

      {/* USER TABLE */}
      <section className="users-table-card">

        <div className="users-table-heading">
          <div>
            <h2>Daftar Pengguna</h2>
            <p>
              Informasi akun yang terdaftar pada NOLA.
            </p>
          </div>

          <span className="users-demo-label">
            DATA SIMULASI
          </span>
        </div>

        {/* SEARCH & FILTER */}
        <div className="users-toolbar">

          <div className="users-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Cari nama atau email pengguna..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => handleSearch("")}
                aria-label="Hapus pencarian"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="users-filter">
            <Filter size={16} />

            <select
              value={filter}
              onChange={(e) => handleFilter(e.target.value)}
              aria-label="Filter status"
            >
              <option value="Semua">Semua Status</option>
              <option value="Aktif">Aktif</option>
              <option value="Nonaktif">Nonaktif</option>
            </select>
          </div>

        </div>

        {/* TABLE */}
        <div className="users-table-scroll">
          <table className="users-table">

            <thead>
              <tr>
                <th>IDENTITAS PENGGUNA</th>
                <th>ROLE</th>
                <th>TANGGAL BERGABUNG</th>
                <th>STATUS</th>
                <th>AKSI</th>
              </tr>
            </thead>

            <tbody>
              {visibleUsers.map((user) => (
                <tr key={user.id}>

                  <td>
                    <div className="user-identity">
                      <div className="user-avatar">
                        {user.name.charAt(0)}
                      </div>

                      <div>
                        <strong>{user.name}</strong>
                        <span>{user.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <span className="user-role">
                      {user.role}
                    </span>
                  </td>

                  <td>{user.joined}</td>

                  <td>
                    <span
                      className={`user-status ${
                        user.status === "Aktif"
                          ? "is-active"
                          : "is-inactive"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="user-action-button"
                      onClick={() => setSelectedUser(user)}
                      aria-label={`Detail ${user.name}`}
                    >
                      <Eye size={17} />
                    </button>
                  </td>

                </tr>
              ))}

              {visibleUsers.length === 0 && (
                <tr>
                  <td colSpan="5" className="users-empty">
                    <Users size={30} />
                    <strong>Pengguna tidak ditemukan</strong>
                    <span>
                      Coba gunakan kata kunci atau filter lain.
                    </span>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="users-pagination">

          <span>
            Menampilkan{" "}
            {filteredUsers.length === 0
              ? 0
              : (page - 1) * perPage + 1}
            {" - "}
            {Math.min(page * perPage, filteredUsers.length)}
            {" dari "}
            {filteredUsers.length} pengguna
          </span>

          <div>
            <button
              onClick={() =>
                setPage((current) => Math.max(1, current - 1))
              }
              disabled={page === 1}
              aria-label="Halaman sebelumnya"
            >
              <ChevronLeft size={17} />
            </button>

            <strong>
              {page} / {totalPages}
            </strong>

            <button
              onClick={() =>
                setPage((current) =>
                  Math.min(totalPages, current + 1)
                )
              }
              disabled={page === totalPages}
              aria-label="Halaman selanjutnya"
            >
              <ChevronRight size={17} />
            </button>
          </div>

        </div>

      </section>

      {/* DETAIL MODAL */}
      {selectedUser && (
        <div
          className="user-modal-overlay"
          onClick={() => setSelectedUser(null)}
        >
          <section
            className="user-detail-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="user-modal-heading">
              <h2>Detail Pengguna</h2>

              <button
                onClick={() => setSelectedUser(null)}
                aria-label="Tutup detail"
              >
                <X size={20} />
              </button>
            </div>

            <div className="user-modal-avatar">
              {selectedUser.name.charAt(0)}
            </div>

            <h3>{selectedUser.name}</h3>

            <p className="user-modal-email">
              <Mail size={15} />
              {selectedUser.email}
            </p>

            <div className="user-detail-info">

              <div>
                <span>Role</span>
                <strong>{selectedUser.role}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{selectedUser.status}</strong>
              </div>

              <div>
                <span>Tanggal Bergabung</span>
                <strong>{selectedUser.joined}</strong>
              </div>

            </div>

            <button
              className={`user-toggle-button ${
                selectedUser.status === "Aktif"
                  ? "deactivate"
                  : "activate"
              }`}
              onClick={() => toggleStatus(selectedUser.id)}
            >
              <Power size={17} />

              {selectedUser.status === "Aktif"
                ? "Nonaktifkan Pengguna"
                : "Aktifkan Pengguna"}
            </button>

          </section>
        </div>
      )}

    </main>
  );
}

export default UserManagementPage;
