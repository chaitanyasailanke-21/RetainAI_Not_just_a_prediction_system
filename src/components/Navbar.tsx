import React from 'react';
import { Search, Sparkles, Bell, Upload, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onOpenUpload: () => void;
  onOpenNotifications: () => void;
  unreadNotificationsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchTerm,
  setSearchTerm,
  onOpenUpload,
  onOpenNotifications,
  unreadNotificationsCount,
}) => {
  return (
    <header className="h-16 bg-[#181818]/90 backdrop-blur-md border-b border-[#262626] px-6 flex items-center justify-between sticky top-0 z-10">
      {/* Search Bar */}
      <div className="relative w-80">
        <Search className="w-4 h-4 text-[#777573] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search customer, ID, or company..."
          className="w-full bg-[#202020] border border-[#2e2e2e] focus:border-[#4d8eff] rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-[#777573] focus:outline-none transition-colors"
        />
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        {/* Model Status Pill */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#202020] border border-[#2b2b2b] text-xs font-semibold text-[#b8b5b0]">
          <Sparkles className="w-3.5 h-3.5 text-[#6ffbbe]" />
          <span>Model: <strong className="text-white font-medium">Gemini 3.6 Flash</strong></span>
        </div>

        {/* Upload Dataset Button */}
        <button
          onClick={onOpenUpload}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#252525] hover:bg-[#303030] border border-[#353535] text-white text-xs font-semibold transition-all cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5 text-[#4d8eff]" />
          <span>Upload Dataset</span>
        </button>

        {/* Notifications Icon */}
        <button
          onClick={onOpenNotifications}
          className="relative p-2 rounded-xl bg-[#202020] hover:bg-[#282828] border border-[#2b2b2b] text-[#a3a19e] hover:text-white transition-colors cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          {unreadNotificationsCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center border border-[#181818]">
              {unreadNotificationsCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
