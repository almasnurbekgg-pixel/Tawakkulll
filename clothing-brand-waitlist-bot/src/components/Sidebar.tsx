import { TabType } from '../types';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  subscriberCount: number;
  dropActive: boolean;
}

const navItems: { id: TabType; label: string; icon: string; desc: string }[] = [
  { id: 'dashboard', label: 'Дашборд', icon: '📊', desc: 'Обзор' },
  { id: 'broadcast', label: 'Рассылка', icon: '📨', desc: 'Отправить' },
  { id: 'subscribers', label: 'Подписчики', icon: '👥', desc: 'Вайтлист' },
  { id: 'bot', label: 'Настройки бота', icon: '⚙️', desc: 'Тексты, пароль' },
  { id: 'preview', label: 'Превью бота', icon: '📱', desc: 'Как выглядит' },
  { id: 'setup', label: 'Подключение', icon: '🛠️', desc: 'Как запустить' },
];

export default function Sidebar({ activeTab, setActiveTab, subscriberCount, dropActive }: SidebarProps) {
  return (
    <aside className="w-64 bg-[#0d0d0d] border-r border-white/10 flex flex-col min-h-screen">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
            <span className="text-black font-black text-sm">TW</span>
          </div>
          <div>
            <div className="text-white font-bold text-sm leading-tight">TAWAKKUL</div>
            <div className="text-white/40 text-xs">Bot Admin</div>
          </div>
        </div>
      </div>

      {/* Status */}
      <div className="px-4 py-3 mx-4 mt-4 rounded-xl bg-white/5 border border-white/10">
        <div className="flex items-center justify-between mb-1">
          <span className="text-white/50 text-xs">Статус дропа</span>
          <div className={`w-2 h-2 rounded-full ${dropActive ? 'bg-green-400 shadow-[0_0_6px_#4ade80]' : 'bg-white/20'}`} />
        </div>
        <div className={`text-sm font-semibold ${dropActive ? 'text-green-400' : 'text-white/40'}`}>
          {dropActive ? '🟢 ДРОП АКТИВЕН' : '⚫ Ожидание дропа'}
        </div>
        <div className="text-white/40 text-xs mt-1">{subscriberCount} подписчиков</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all text-left group
              ${activeTab === item.id
                ? 'bg-white text-black'
                : 'text-white/60 hover:text-white hover:bg-white/8'
              }`}
          >
            <span className="text-lg">{item.icon}</span>
            <div>
              <div className={`text-sm font-semibold leading-tight ${activeTab === item.id ? 'text-black' : ''}`}>
                {item.label}
              </div>
              <div className={`text-xs leading-tight ${activeTab === item.id ? 'text-black/50' : 'text-white/30'}`}>
                {item.desc}
              </div>
            </div>
          </button>
        ))}
      </nav>

      {/* Bot link */}
      <div className="px-4 pb-6">
        <a
          href="https://t.me/twkklpassword_bot"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#229ED9]/10 border border-[#229ED9]/30 text-[#229ED9] text-sm hover:bg-[#229ED9]/20 transition-colors"
        >
          <span>✈️</span>
          <span className="font-medium">Открыть бота</span>
        </a>
      </div>
    </aside>
  );
}
