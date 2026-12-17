import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="app-sidebar bg-dark shadow">
      <div className="sidebar-brand">
        <Link href="/dashboard" className="brand-link">
          <span className="brand-text fw-light">PUSTAKA</span>
        </Link>
      </div>
      <div className="sidebar-wrapper">
        <nav className="mt-2">
          <ul className="nav sidebar-menu flex-column">
            <li className="nav-item">
              <Link href="/dashboard" className="nav-link">
                <i className="nav-icon bi bi-speedometer" />
                <p>Dashboard</p>
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/kategori" className="nav-link">
                <i className="nav-icon bi bi-tags" />
                <p>Kategori</p>
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/buku" className="nav-link">
                <i className="nav-icon bi bi-book" />
                <p>Data Buku</p>
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/anggota" className="nav-link">
                <i className="nav-icon bi bi-people" />
                <p>Anggota</p>
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/peminjaman" className="nav-link">
                <i className="nav-icon bi bi-journal-plus" />
                <p>Peminjaman</p>
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/pengembalian" className="nav-link">
                <i className="nav-icon bi bi-journal-check" />
                <p>Pengembalian</p>
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/laporan" className="nav-link">
                <i className="nav-icon bi bi-file-earmark-text" />
                <p>Laporan</p>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  );
}
