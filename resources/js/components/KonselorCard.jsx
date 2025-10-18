export default function KonselorCard() {
  return (
    <div className="flex items-center border rounded-xl p-3 bg-white shadow-sm">
      <img
        src="/images/2.png"
        alt="konselor"
        className="w-20 h-20 rounded-xl object-cover"
      />
      <div className="ml-3">
        <h4 className="font-semibold text-gray-800">Vina Amalia, M.Psi., Psikolog</h4>
        <p className="text-sm text-gray-500">Universitas Padjadjaran</p>
        <p className="text-sm text-blue-600">99% Terbantu</p>
        <p className="text-sm text-gray-600">Spesialisasi: Konseling anak</p>
      </div>
    </div>
  );
}
