import { Bell } from "lucide-react";

export default function Header() {
  return (
    <div className="flex justify-between items-center p-4">
      <div className="flex items-center gap-3">
        <img
          src="/images/1.png"
          alt="avatar"
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <p className="text-xs text-gray-500">Hi, Indira</p>
          <p className="text-sm font-medium text-gray-700">Yogyakarta, Indonesia</p>
        </div>
      </div>
      <Bell className="text-gray-600" size={20} />
    </div>
  );
}
