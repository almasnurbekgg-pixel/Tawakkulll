import { useState } from 'react';
import { BotSettings } from '../types';

interface BotPreviewProps {
  settings: BotSettings;
}

type Screen = 'start' | 'what_is_password' | 'get_password' | 'why_password';

interface ChatMessage {
  from: 'bot' | 'user';
  text: string;
  time: string;
  button?: string[];
}

export default function BotPreview({ settings }: BotPreviewProps) {
  const [screen, setScreen] = useState<Screen>('start');

  const now = () => {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const screens: Record<Screen, ChatMessage[]> = {
    start: [
      {
        from: 'user',
        text: '/start',
        time: now(),
      },
      {
        from: 'bot',
        text: settings.welcomeText,
        time: now(),
        button: ['ЧТО ТАКОЕ ПАРОЛЬ?'],
      },
    ],
    what_is_password: [
      {
        from: 'user',
        text: '/start',
        time: now(),
      },
      {
        from: 'bot',
        text: settings.welcomeText,
        time: now(),
        button: ['ЧТО ТАКОЕ ПАРОЛЬ?'],
      },
      {
        from: 'bot',
        text: settings.passwordText,
        time: now(),
        button: ['ЗАБРАТЬ ПАРОЛЬ'],
      },
    ],
    get_password: [
      {
        from: 'user',
        text: '/start',
        time: now(),
      },
      {
        from: 'bot',
        text: settings.welcomeText,
        time: now(),
        button: ['ЧТО ТАКОЕ ПАРОЛЬ?'],
      },
      {
        from: 'bot',
        text: settings.passwordText,
        time: now(),
        button: ['ЗАБРАТЬ ПАРОЛЬ'],
      },
      ...(settings.dropActive && settings.currentPassword ? [{
        from: 'bot' as const,
        text: `🔑 Пароль для дропа: ${settings.currentPassword}\n\nДействует 24 часа. Используй на сайте при оформлении заказа.\n\nЦена в первые 20 минут — 3600 ₽. Потом — 4000 ₽.\nПервым 10 — секретный подарок! 🎁`,
        time: now(),
        button: ['А ЗАЧЕМ ПАРОЛЬ?'],
      }] : [{
        from: 'bot' as const,
        text: `🔒 Пароль ещё не выдан.\n\nВ день дропа этот бот автоматически отправит вам пароль от сайта.\n\nНа 2-3 минуты раньше пароль присылается в канал бренда:\n\n${settings.brandChannel}\n${settings.brandChannel}\n${settings.brandChannel}`,
        time: now(),
        button: ['А ЗАЧЕМ ПАРОЛЬ?'],
      }]),
    ],
    why_password: [
      {
        from: 'bot',
        text: `🤫 Пароль — это знак уважения к тем, кто следит за нами.\n\nМы делаем дропы для своих.\nНе для всех — для тех, кто понимает.\n\nЕсли ты здесь — ты уже в списке.\n\n${settings.brandChannel}`,
        time: now(),
      },
    ],
  };

  const messages = screens[screen];

  return (
    <div className="flex-1 p-8 overflow-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Превью бота</h1>
        <p className="text-white/40 text-sm mt-1">Как видит бота пользователь в Telegram</p>
      </div>

      <div className="flex gap-8 items-start">
        {/* Phone mockup */}
        <div className="flex-1 max-w-sm">
          {/* Phone frame */}
          <div className="bg-[#1a1a1a] border border-white/20 rounded-[2.5rem] overflow-hidden shadow-2xl" style={{ boxShadow: '0 0 60px rgba(255,255,255,0.05)' }}>
            {/* Status bar */}
            <div className="bg-[#212121] px-6 py-2 flex items-center justify-between">
              <span className="text-white/60 text-xs">9:41</span>
              <div className="flex gap-1">
                <div className="w-4 h-1.5 bg-white/40 rounded-sm" />
                <div className="w-1 h-1.5 bg-white/20 rounded-sm" />
              </div>
            </div>

            {/* TG Header */}
            <div className="bg-[#212121] px-4 py-3 flex items-center gap-3 border-b border-white/10">
              <button className="text-white/50 text-lg">←</button>
              <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center">
                <span className="text-black font-black text-xs">TW</span>
              </div>
              <div>
                <div className="text-white font-semibold text-sm leading-tight">{settings.botName}</div>
                <div className="text-white/40 text-xs">бот</div>
              </div>
              <div className="ml-auto flex gap-3 text-white/40">
                <span>🔍</span>
                <span>⋮</span>
              </div>
            </div>

            {/* Chat area */}
            <div className="bg-[#181818] min-h-[500px] max-h-[600px] overflow-y-auto p-3 space-y-2">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] ${msg.from === 'user' ? '' : ''}`}>
                    {/* Message bubble */}
                    <div className={`rounded-2xl px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap
                      ${msg.from === 'user'
                        ? 'bg-[#2b5fad] text-white rounded-br-sm'
                        : 'bg-[#2a2a2a] text-white/90 rounded-bl-sm'
                      }`}
                    >
                      {msg.text}
                      <div className={`text-right text-[10px] mt-1 ${msg.from === 'user' ? 'text-white/50' : 'text-white/30'}`}>
                        {msg.time} {msg.from === 'user' && '✓✓'}
                      </div>
                    </div>

                    {/* Buttons */}
                    {msg.button && msg.button.map((btn, bi) => (
                      <button
                        key={bi}
                        onClick={() => {
                          if (btn === 'ЧТО ТАКОЕ ПАРОЛЬ?') setScreen('what_is_password');
                          else if (btn === 'ЗАБРАТЬ ПАРОЛЬ') setScreen('get_password');
                          else if (btn === 'А ЗАЧЕМ ПАРОЛЬ?') setScreen('why_password');
                        }}
                        className="w-full mt-1 py-2 rounded-xl bg-[#2a2a2a] text-[#5ba3e0] text-xs font-semibold border border-white/10 hover:bg-[#333] transition-colors"
                      >
                        {btn}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Input bar */}
            <div className="bg-[#212121] px-3 py-2 flex items-center gap-2 border-t border-white/10">
              <div className="flex-1 bg-[#2a2a2a] rounded-full px-4 py-2 text-white/20 text-xs">
                Сообщение...
              </div>
              <button className="w-8 h-8 bg-[#2b5fad] rounded-full flex items-center justify-center text-white text-xs">
                ▶
              </button>
            </div>
          </div>
        </div>

        {/* Navigation guide */}
        <div className="flex-1 space-y-4">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <div className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">Сценарии бота</div>
            <div className="space-y-2">
              {[
                { id: 'start' as Screen, label: '/start', desc: 'Приветствие + кнопка «Что такое пароль?»', icon: '🚀' },
                { id: 'what_is_password' as Screen, label: 'ЧТО ТАКОЕ ПАРОЛЬ?', desc: 'Объяснение системы паролей', icon: '🔑' },
                { id: 'get_password' as Screen, label: 'ЗАБРАТЬ ПАРОЛЬ', desc: settings.dropActive && settings.currentPassword ? 'Выдать пароль пользователю' : 'Сообщить что пароль ещё не выдан', icon: settings.dropActive && settings.currentPassword ? '✅' : '⏳' },
                { id: 'why_password' as Screen, label: 'А ЗАЧЕМ ПАРОЛЬ?', desc: 'Философия бренда', icon: '🖤' },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => setScreen(item.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all border
                    ${screen === item.id
                      ? 'bg-white/10 border-white/30 text-white'
                      : 'bg-white/3 border-white/8 text-white/50 hover:bg-white/8 hover:text-white'
                    }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <div>
                    <div className="text-xs font-bold">{item.label}</div>
                    <div className="text-xs opacity-60 mt-0.5">{item.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4">
            <div className="text-amber-400 font-bold text-sm mb-2">⚡ Статус дропа</div>
            <div className="text-white/60 text-sm">
              {settings.dropActive && settings.currentPassword
                ? `✅ Дроп активен. Пароль: ${settings.currentPassword}`
                : settings.dropActive
                ? '⚠️ Дроп активен, но пароль не установлен'
                : '⏳ Дроп не активен. Пользователи ждут.'}
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <div className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-2">Кнопки в боте</div>
            <div className="space-y-2 text-sm text-white/50">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-white/30 rounded-full" />
                <span><span className="text-white">ЧТО ТАКОЕ ПАРОЛЬ?</span> — объясняет систему</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-white/30 rounded-full" />
                <span><span className="text-white">ЗАБРАТЬ ПАРОЛЬ</span> — выдаёт или ставит в ожидание</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-white/30 rounded-full" />
                <span><span className="text-white">А ЗАЧЕМ ПАРОЛЬ?</span> — философия бренда</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
