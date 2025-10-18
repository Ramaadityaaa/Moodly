import { Link, useLocation } from "react-router-dom";

function BottomNav() {
  const { pathname } = useLocation();
  const activeStyle = (path) =>
    pathname === path
      ? "text-blue-600 font-semibold"
      : "text-gray-500";

  return (
    <nav className="fixed left-0 right-0 bottom-0 bg-white border-t border-gray-300 py-2">
      <div className="max-w-lg mx-auto flex justify-around">
        <Link to="/" className={`flex flex-col items-center text-xs ${activeStyle("/")}`}>
          🏠
          <span>Beranda</span>
        </Link>
        <Link to="/konseling" className={`flex flex-col items-center text-xs ${activeStyle("/konseling")}`}>
          💬
          <span>Konseling</span>
        </Link>
        <Link to="/riwayat" className={`flex flex-col items-center text-xs ${activeStyle("/riwayat")}`}>
          🕒
          <span>Riwayat</span>
        </Link>
        <Link to="/profil" className={`flex flex-col items-center text-xs ${activeStyle("/profil")}`}>
          👤
          <span>Profile</span>
        </Link>
      </div>
    </nav>
  );
}

export default BottomNav;
