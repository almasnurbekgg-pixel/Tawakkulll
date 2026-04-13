import { useState } from 'react';

interface Step {
  num: number;
  title: string;
  desc: string;
  code?: string;
  icon: string;
}

const STEPS: Step[] = [
  {
    num: 1,
    icon: '🤖',
    title: 'Создать бота в BotFather',
    desc: 'Напишите @BotFather в Telegram → /newbot → введите название и username бота',
    code: 'Название: ПАРОЛЬ — TAWAKKUL.\nUsername: twkklpassword_bot',
  },
  {
    num: 2,
    icon: '🔑',
    title: 'Получить токен бота',
    desc: 'BotFather выдаст токен вида:',
    code: '7xxxxxxxxx:AAH_xxxxxxxxxxxxxxxxxxxxxxxxxxx',
  },
  {
    num: 3,
    icon: '💻',
    title: 'Развернуть бота',
    desc: 'Используйте готовый Python-код для бота (python-telegram-bot). Установите токен в переменную среды BOT_TOKEN.',
    code: 'pip install python-telegram-bot\nexport BOT_TOKEN="ваш_токен"',
  },
  {
    num: 4,
    icon: '🗄️',
    title: 'База данных пользователей',
    desc: 'Бот сохраняет chat_id каждого пользователя нажавшего /start. Эти ID используются для рассылки.',
    code: 'users.db → таблица: chat_id, username, joined_at',
  },
  {
    num: 5,
    icon: '📨',
    title: 'Рассылка через API',
    desc: 'Для массовой рассылки используйте Telegram Bot API sendMessage по всем chat_id.',
    code: 'POST /bot{TOKEN}/sendMessage\n{"chat_id": id, "text": "🔑 Пароль: XXXXXX"}',
  },
  {
    num: 6,
    icon: '☁️',
    title: 'Хостинг',
    desc: 'Разместите бота на сервере: Railway, Render, VPS — любой вариант подойдёт.',
    code: 'railway.app (бесплатно) или любой VPS',
  },
];

export default function SetupGuide() {
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleCopy = (text: string, idx: number) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="flex-1 p-8 overflow-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Как подключить бота</h1>
        <p className="text-white/40 text-sm mt-1">Пошаговая инструкция по запуску Telegram-бота</p>
      </div>

      <div className="max-w-2xl space-y-4">
        {STEPS.map((step, i) => (
          <div key={step.num} className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <div className="flex items-start gap-4">
              <div className="flex flex-col items-center gap-2">
                <div className="w-9 h-9 bg-white text-black rounded-xl flex items-center justify-center font-black text-sm flex-shrink-0">
                  {step.num}
                </div>
                {i < STEPS.length - 1 && <div className="w-0.5 h-4 bg-white/10" />}
              </div>
              <div className="flex-1 pt-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{step.icon}</span>
                  <div className="text-white font-semibold text-sm">{step.title}</div>
                </div>
                <div className="text-white/50 text-sm mb-3">{step.desc}</div>
                {step.code && (
                  <div className="relative">
                    <pre className="bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-green-400 text-xs font-mono whitespace-pre-wrap">
                      {step.code}
                    </pre>
                    <button
                      onClick={() => handleCopy(step.code!, i)}
                      className="absolute top-2 right-2 px-2 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-white/40 hover:text-white text-xs transition-colors"
                    >
                      {copiedIdx === i ? '✓ Скопировано' : 'Копировать'}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5">
          <div className="flex items-start gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <div className="text-amber-400 font-bold text-sm mb-1">Эта панель — интерфейс управления</div>
              <div className="text-white/50 text-sm">
                Данный дашборд является визуальным интерфейсом для управления ботом. 
                Для реального Telegram-бота нужно подключить backend с python-telegram-bot 
                или node-telegram-bot-api и связать API с этим интерфейсом.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
