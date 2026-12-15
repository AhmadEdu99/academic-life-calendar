import React, { useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  Bell,
  Calendar as CalendarIcon,
  Flag,
  GraduationCap,
  LayoutDashboard,
  MapPin,
  Moon,
  Palmtree,
  Plane,
  Settings,
  Sun,
} from 'lucide-react';

interface StateOption {
  id: string;
  name: string;
}

interface MobileTakwimHeaderProps {
  activeTab: string;
  onSelectTab: (tab: string) => void;
  states: StateOption[];
  selectedStateId: string;
  onSelectState: (id: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  unreadReminders: number;
}

const MOBILE_FUNCTION_BUBBLES = [
  { id: 'dashboard', label: 'Utama', icon: LayoutDashboard },
  { id: 'calendar', label: 'Kalendar', icon: CalendarIcon },
  { id: 'academic', label: 'Akademik', icon: GraduationCap },
  { id: 'holidays', label: 'Cuti', icon: Flag },
  { id: 'flights', label: 'Penerbangan', icon: Plane },
  { id: 'vacations', label: 'Percutian', icon: Palmtree },
  { id: 'reminders', label: 'Peringatan', icon: Bell },
  { id: 'reports', label: 'Laporan', icon: BarChart3 },
  { id: 'settings', label: 'Tetapan', icon: Settings },
];

export const MobileTakwimHeader: React.FC<MobileTakwimHeaderProps> = ({
  activeTab,
  onSelectTab,
  states,
  selectedStateId,
  onSelectState,
  darkMode,
  onToggleDarkMode,
  unreadReminders,
}) => {
  const [isPinned, setIsPinned] = useState(false);
  const activeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsPinned(window.scrollY > 38);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (activeBtnRef.current) {
      activeBtnRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [activeTab]);

  return (
    <>
      {/* 1. Bar Jenama Paling Atas: Takwim (Coklat) + MY (Hitam) dirapatkan */}
      <div
        className="lg:hidden px-4 pt-3.5 pb-2 flex items-center justify-between gap-2"
        style={{ backgroundColor: 'var(--terra-bg)' }}
      >
        <button
          type="button"
          onClick={() => onSelectTab('dashboard')}
          className="inline-flex items-baseline select-none cursor-pointer"
          aria-label="TakwimMY Utama"
        >
          <span className="text-[24px] font-black leading-none tracking-[-0.055em]">
            <span className="text-[#7C4A2D] dark:text-[#C98A55]">Takwim</span>
            <span className="text-[#111111] dark:text-[#F4F5F7]">MY</span>
          </span>
        </button>

        {/* Kawalan Ringkas (Tiada 2027, Tiada Sandaran) */}
        <div className="flex items-center gap-1.5">
          <label
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border text-[11px] font-semibold max-w-[138px]"
            style={{
              backgroundColor: 'var(--terra-surface)',
              borderColor: 'var(--terra-border)',
              color: 'var(--terra-text)',
            }}
          >
            <MapPin className="w-3 h-3 shrink-0 text-[#7C4A2D] dark:text-[#C98A55]" />
            <select
              value={selectedStateId}
              onChange={(e) => onSelectState(e.target.value)}
              aria-label="Pilih Negeri"
              className="bg-transparent outline-none truncate text-[11px] font-semibold pr-0.5 cursor-pointer"
            >
              {states.map((st) => (
                <option key={st.id} value={st.id} className="text-black">
                  {st.name}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={onToggleDarkMode}
            aria-label="Tukar Tema"
            className="w-8 h-8 rounded-full border inline-flex items-center justify-center cursor-pointer transition"
            style={{
              backgroundColor: 'var(--terra-surface)',
              borderColor: 'var(--terra-border)',
              color: 'var(--terra-text)',
            }}
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-[#DF9B80]" /> : <Moon className="w-3.5 h-3.5 text-[#7C4A2D]" />}
          </button>
        </div>
      </div>

      {/* 2. Bar Fungsi Bubble Boleh Slide — Kekal Melekat di Atas Bila Scroll Bawah */}
      <nav
        aria-label="Navigasi Fungsi TakwimMY"
        className={`lg:hidden sticky top-0 z-30 transition-all duration-200 ${
          isPinned
            ? 'backdrop-blur-xl shadow-sm border-b'
            : 'border-b border-transparent'
        }`}
        style={{
          backgroundColor: isPinned
            ? darkMode
              ? 'rgba(20, 22, 27, 0.88)'
              : 'rgba(248, 246, 242, 0.90)'
            : 'var(--terra-bg)',
          borderColor: isPinned ? 'var(--terra-border)' : 'transparent',
        }}
      >
        <div className="flex items-center gap-2 overflow-x-auto terra-no-scrollbar px-3.5 py-2.5 snap-x">
          {MOBILE_FUNCTION_BUBBLES.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const showDot = item.id === 'reminders' && unreadReminders > 0;

            return (
              <button
                key={item.id}
                ref={isActive ? activeBtnRef : null}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`snap-start shrink-0 relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#7C4A2D] text-white border-[#7C4A2D] shadow-md scale-[1.02]'
                    : 'bg-white/90 dark:bg-[#1E2128] text-[#2D2A26] dark:text-[#E5E7EB] border-[#E5E1D8] dark:border-[#2E323C] hover:border-[#7C4A2D]/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{item.label}</span>
                {showDot && (
                  <span
                    className={`ml-0.5 min-w-[16px] h-4 px-1 rounded-full text-[9px] font-extrabold inline-flex items-center justify-center terra-tabular ${
                      isActive ? 'bg-white text-[#7C4A2D]' : 'bg-[#B65148] text-white'
                    }`}
                  >
                    {unreadReminders}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
