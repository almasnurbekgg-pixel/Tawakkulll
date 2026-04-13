import { Subscriber, BroadcastMessage, BotSettings } from '../types';

interface DashboardProps {
  subscribers: Subscriber[];
  messages: BroadcastMessage[];
  settings: BotSettings;
  onTabChange: (tab: 'broadcast' | 'subscribers') => void;
  onToggleDrop: () => void;
}

export default function Dashboard({ subscribers, messages, settings, onTabChange, onToggleDrop }: DashboardProps) {
  const totalMessages = messages.reduce((acc, m) => acc + m.sentTo, 0);
  const lastMessage = messages[0];

  const stats = [
    { label: 'Подписчиков', value: subscribers.length, icon: '👥', color: 'from-blue-500/20 to-blue-600/10', border: 'border-blue-500/30' },
    { label: 'Рассылок отправлено', value: messages.length, icon: '📨', color: 'from-purple-500/20 to-purple-600/10', border: 'border-purple-500/30' },
    { label: 'Охват сообщений', value: totalMessages, icon: '📊', color: 'from-amber-500/20 to-amber-600/10', border: 'border-amber-500/30' },
    { label: 'Активных паролей', value: settings.currentPassword ? 1 : 0, icon: '🔑', color: 'from-green-500/20 to-green-600/10', border: 'border-green-500/30' },
  ];

  return (
    <div className="flex-1 p-8 overflow-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Дашборд</h1>
          <p className="text-white/40 text-sm mt-1">Управление вайтлистом и рассылками</p>
        </div>
        <button
          onClick={onToggleDrop}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all
            ${settings.dropActive
              ? 'bg-red-500/20 border border-red-500/40 text-red-400 hover:bg-red-500/30'
              : 'bg-green-500/20 border border-green-500/40 text-green-400 hover:bg-green-500/30'
            }`}
        >
          <span>{settings.dropActive ? '⏹' : '▶'}</span>
          {settings.dropActive ? 'Остановить дроп' : 'Запустить дроп'}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className={`bg-gradient-to-br ${stat.color} border ${stat.border} rounded-2xl p-5`}>
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
            <div className="text-white/50 text-xs">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Drop status banner */}
      {settings.currentPassword ? (
        <div className="bg-green-500/10 border border-green-500/30 rounded-2xl p-5 mb-6 flex items-center justify-between">
          <div>
            <div className="text-green-400 font-bold text-sm mb-1">🔑 Активный пароль</div>
            <div className="text-white font-black text-2xl tracking-wider">{settings.currentPassword}</div>
            <div className="text-white/40 text-xs mt-1">Последняя рассылка: {lastMessage?.sentAt}</div>
          </div>
          <div className="text-5xl opacity-20">🔑</div>
        </div>
      ) : (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6 flex items-center justify-between">
          <div>
            <div className="text-white/60 font-bold text-sm mb-1">Пароль не установлен</div>
            <div className="text-white/30 text-xs">Отправьте рассылку с паролем, чтобы активировать дроп</div>
          </div>
          <button
            onClick={() => onTabChange('broadcast')}
            className="px-4 py-2 bg-white text-black rounded-xl text-sm font-bold hover:bg-white/90 transition-colors"
          >
            Отправить пароль
          </button>
        </div>
      )}

      {/* Quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent messages */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold">Последние рассылки</h2>
            <button onClick={() => onTabChange('broadcast')} className="text-white/40 text-xs hover:text-white transition-colors">
              Все →
            </button>
          </div>
          <div className="space-y-3">
            {messages.slice(0, 4).map(msg => (
              <div key={msg.id} className="flex items-start gap-3 p-3 bg-white/5 rounded-xl">
                <span className="text-xl">{msg.emoji || (msg.type === 'password' ? '🔑' : msg.type === 'announcement' ? '📢' : '💬')}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-white/80 text-sm leading-tight line-clamp-1">{msg.content.split('\n')[0]}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-white/30 text-xs">{msg.sentAt}</span>
                    <span className="text-white/20">·</span>
                    <span className="text-white/40 text-xs">отправлено {msg.sentTo} чел.</span>
                  </div>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium
                  ${msg.type === 'password' ? 'bg-green-500/20 text-green-400' :
                    msg.type === 'announcement' ? 'bg-amber-500/20 text-amber-400' :
                    'bg-white/10 text-white/40'}`}>
                  {msg.type === 'password' ? 'Пароль' : msg.type === 'announcement' ? 'Анонс' : 'Сообщение'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent subscribers */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold">Новые подписчики</h2>
            <button onClick={() => onTabChange('subscribers')} className="text-white/40 text-xs hover:text-white transition-colors">
              Все →
            </button>
          </div>
          <div className="space-y-3">
            {[...subscribers].reverse().slice(0, 5).map(sub => (
              <div key={sub.id} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                <div className="w-8 h-8 bg-gradient-to-br from-white/20 to-white/5 rounded-lg flex items-center justify-center text-sm font-bold text-white">
                  {sub.firstName[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-white text-sm font-medium">@{sub.username}</div>
                  <div className="text-white/30 text-xs">{sub.joinedAt}</div>
                </div>
                <div className="text-white/30 text-xs">{sub.receivedMessages} сообщ.</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
