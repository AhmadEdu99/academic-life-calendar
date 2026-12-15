import React, { useEffect, useRef } from 'react';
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
  const activeBtnRef = useRef<HTMLButtonElement | null>(null);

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
      <div className="lg:hidden px-4 pt-6 pb-2 relative z-20 text-center">
        <button
          type="button"
          onClick={() => onSelectTab('dashboard')}
          className="inline-flex items-baseline justify-center select-none cursor-pointer"
          aria-label="TakwimMY Utama"
        >
          <span className="takwim-sf-display text-[34px] font-bold leading-none tracking-[-0.04em]">
            <span className="text-[#8C4730] dark:text-[#DF9B80]">Takwim</span>
            <span className="text-[#1D1D1F] dark:text-[#F4F5F7]">MY</span>
          </span>
        </button>

        <div className="mt-2 flex items-center justify-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-[#B65148] dark:text-[#DF9B80]" />
          <select
            value={selectedStateId}
            onChange={(e) => onSelectState(e.target.value)}
            aria-label="Pilih Negeri"
            className="takwim-state-select bg-transparent border-0 p-0 text-[13px] font-medium tracking-[-0.01em] text-[#4B4F56] dark:text-[#D1D5DB] focus:outline-none focus:ring-0 cursor-pointer"
          >
            {states.map((st) => (
              <option
                key={st.id}
                value={st.id}
                className="bg-white text-[#1D1D1F] dark:bg-[#1E2026] dark:text-[#F4F5F7]"
              >
                {st.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <nav
        aria-label="Navigasi Fungsi TakwimMY"
        className="lg:hidden sticky top-0 z-30 takwim-float-nav pt-1 pb-1"
      >
        <div className="flex items-center gap-6 overflow-x-auto terra-no-scrollbar px-5 py-2 snap-x snap-mandatory touch-pan-x">
          {MOBILE_FUNCTION_BUBBLES.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            const showDot = item.id === 'reminders' && unreadReminders > 0;

            return (
              <button
                key={item.id}
                ref={isActive ? activeBtnRef : null}
                type="button"
                data-active={isActive}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => onSelectTab(item.id)}
                className="takwim-float-item snap-center shrink-0 flex flex-col items-center gap-1 pb-2 text-[12px] font-semibold bg-transparent border-0 cursor-pointer"
              >
                <span className="relative">
                  <Icon
                    className={`w-[18px] h-[18px] transition-transform ${
                      isActive ? 'scale-110' : ''
                    }`}
                  />
                  {showDot && (
                    <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-[#B65148]" />
                  )}
                </span>
                <span className="whitespace-nowrap">{item.label}</span>
                <span className="takwim-float-indicator" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </nav>

      <button
        type="button"
        onClick={onToggleDarkMode}
        aria-label={darkMode ? 'Tukar ke Mod Cerah' : 'Tukar ke Mod Gelap'}
        className="lg:hidden fixed right-4 z-40 w-12 h-12 rounded-full inline-flex items-center justify-center cursor-pointer takwim-fab-theme print:hidden"
        style={{ bottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
      >
        {darkMode ? (
          <Sun className="w-5 h-5 text-[#DF9B80]" />
        ) : (
          <Moon className="w-5 h-5 text-[#8C4730]" />
        )}
      </button>
    </>
  );
};
