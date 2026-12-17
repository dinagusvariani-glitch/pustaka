import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="app-wrapper">
      <Header />
      <Sidebar />
      <main className="app-main">
        <div className="app-content">
          <div className="container-fluid p-3">{children}</div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
