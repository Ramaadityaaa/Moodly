export default function CardKonseling({ title, icon, onClick }) {
  return (
    <div className="flex-1 border border-blue-200 rounded-xl p-3 bg-white shadow-sm">
      <div className="text-3xl">{icon}</div>
      <p className="text-sm font-medium mt-2">{title}</p>
      <button
        onClick={onClick}
        className="mt-3 w-full bg-blue-600 text-white rounded-lg py-2 text-sm"
      >
        Book →
      </button>
    </div>
  );
}
