import {
  Bell,
  ChevronDown,
  Home,
  MessageCircle,
  Clock3,
  User,
  Wallet,
  QrCode,
  EllipsisVertical,
  CheckCircle,
  Star,
} from "lucide-react";

/* ===================== Sub-komponen ===================== */

function KategoriCard({ src, alt, title, onBook }) {
  return (
    <div className="relative w-[180px] rounded-xl border-2 border-[#6EC1FF] bg-white p-4 shadow-sm">
      {/* Isi kartu: ikon + judul */}
      <div className="flex items-center gap-3">
        <img src={src} alt={alt} className="h-10 w-10" />
        <p className="text-[13px] font-semibold text-gray-800 leading-snug">
          {title}
        </p>
      </div>

      {/* Tombol Book — pill krem, mengambang di tengah bawah */}
      <button
        onClick={onBook}
        className="absolute left-1/2 -translate-x-1/2 bottom-[-14px] flex items-center gap-2 rounded-full
                   bg-[#FFF4E8] px-4 py-1.5 text-[12px] font-medium text-gray-800
                   shadow-[0_4px_10px_rgba(0,0,0,0.12)] border border-[#E7D8C8] hover:bg-[#FFECD9]"
      >
        Book <span className="text-gray-500">→</span>
      </button>
    </div>
  );
}

function KonselorCard() {
  return (
    <div className="relative flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <img
        src="/images/konselor.png"
        alt="konselor"
        className="h-20 w-20 rounded-xl object-cover"
      />
      <div className="flex-1">
        <p className="text-[13px] font-semibold text-gray-900">
          Vina Amalia, M.Psi., Psikolog
        </p>
        <div className="mt-2 flex items-center gap-2 text-[11px] text-gray-700">
          <CheckCircle className="h-3.5 w-3.5" />
          <span>Universitas Padjadjaran</span>
        </div>
        <div className="mt-1 flex items-center gap-2 text-[11px] text-gray-700">
          <Star className="h-3.5 w-3.5" />
          <span>99% Terbantu</span>
        </div>
        <p className="mt-1 text-[11px] text-gray-600">
          Spesialisasi : Konseling anak
        </p>
      </div>
      <EllipsisVertical className="absolute right-3 top-3 h-5 w-5 text-gray-400" />
    </div>
  );
}

function Header() {
  return (
    <div className="flex items-center justify-between px-4 pt-4">
      <div className="flex items-center gap-3">
        <img
          src="/images/avatar.png"
          alt="Indira"
          className="h-9 w-9 rounded-full object-cover"
        />
        <div className="leading-tight">
          <p className="text-[12px] text-gray-500">Hi, Indira</p>
          <div className="flex items-center gap-1 text-[12px] text-gray-900">
            <span>Yogyakarta, Indonesia</span>
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>
      </div>
      <button className="rounded-full p-2 hover:bg-gray-100">
        <Bell className="h-5 w-5 text-gray-700" />
      </button>
    </div>
  );
}

/* ===================== Halaman ===================== */

export default function HomePage() {
  return (
    <div className="mx-auto min-h-screen max-w-md bg-white pb-24">
      <Header />
      {/* BANNER — tombol putih kanan-bawah */}
      <div className="relative mx-4 mt-4 h-40 overflow-hidden rounded-2xl bg-gradient-to-r from-[#00AEEF] to-[#1C75FF] shadow-lg">
        {/* Foto dokter: kiri-bawah */}
        <img
          src="/images/5.png"
          alt="dokter"
          className="absolute left-4 bottom-0 h-32 w-auto object-contain drop-shadow-sm"
        />

        {/* Teks: tengah-kiri, beri ruang kanan agar tak tabrak tombol */}
        <div className="absolute left-[120px] top-1/2 -translate-y-1/2 pr-40">
          <p className="text-white text-[14px] leading-snug font-semibold">
            Tumpahkan isi hatimu, <span className="font-extrabold">MOODLY</span><br />
            <span className="font-semibold">temukan solusi dari masalahmu.</span>
          </p>
        </div>

        {/* SATU-SATUNYA tombol Book Now — kanan-bawah */}
        <button
          className="absolute right-4 bottom-4 rounded-full bg-white px-5 py-2
               text-[12px] font-semibold text-[#1F6FE5] shadow-md
               ring-1 ring-white/60 hover:shadow-lg active:scale-[0.98] transition"
        >
          Book Now
        </button>
      </div>


      {/* Wallet gradasi */}
      <div className="mx-4 mt-3 flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#A7D3FF] to-[#2D85FF] p-4 text-white shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
            <Wallet className="h-5 w-5 text-white" />
          </div>
          <p className="text-[18px] font-semibold">Rp 300.000</p>
        </div>
        <button className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
          <QrCode className="h-5 w-5 text-white" />
        </button>
      </div>

      {/* Online */}
      <section className="mx-4 mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[14px] font-semibold text-gray-800">Online</h3>
          <button className="text-[12px] font-medium text-gray-400">
            Lihat Semua
          </button>
        </div>

        <div className="flex flex-wrap justify-between gap-5">
          <KategoriCard
            src="/images/pernikahan.png"
            alt="konseling pernikahan"
            title="Konseling Pernikahan"
          />
          <KategoriCard
            src="/images/individu.png"
            alt="konseling individu"
            title="Konseling Individu"
          />
        </div>
      </section>

      {/* Tatap Muka */}
      <section className="mx-4 mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[14px] font-semibold text-gray-800">Tatap Muka</h3>
          <button className="text-[12px] font-medium text-gray-400">
            Lihat Semua
          </button>
        </div>

        <div className="flex flex-wrap justify-between gap-5">
          <KategoriCard
            src="/images/pernikahan.png"
            alt="konseling pernikahan"
            title="Konseling Pernikahan"
          />
          <KategoriCard
            src="/images/individu.png"
            alt="konseling individu"
            title="Konseling Individu"
          />
        </div>
      </section>

      {/* Konselor */}
      <section className="mx-4 mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-[14px] font-semibold text-gray-800">Konselor</h3>
          <button className="text-[12px] font-medium text-gray-400">
            Lihat Semua
          </button>
        </div>
        <KonselorCard />
      </section>

      {/* Bottom Nav */}
      <nav
        className="fixed inset-x-0 bottom-0 z-50 mx-auto w-full max-w-md border-t border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-[0_-2px_12px_rgba(16,24,40,0.06)]"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="grid grid-cols-4 place-items-center py-2.5">
          <button
            aria-current="page"
            className="flex flex-col items-center gap-1 text-[12px] font-medium text-blue-600"
          >
            <Home className="h-5 w-5" />
            <span>Beranda</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-[12px] text-gray-500">
            <MessageCircle className="h-5 w-5" />
            <span>Konseling</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-[12px] text-gray-500">
            <Clock3 className="h-5 w-5" />
            <span>Riwayat</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-[12px] text-gray-500">
            <User className="h-5 w-5" />
            <span>Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
