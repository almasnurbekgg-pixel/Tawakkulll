import { useState } from 'react';
import { BotSettings as BotSettingsType } from '../types';

interface BotSettingsProps {
  settings: BotSettingsType;
  onUpdate: (updates: Partial<BotSettingsType>) => void;
}

export default function BotSettings({ settings, onUpdate }: BotSettingsProps) {
  const [saved, setSaved] = useState(false);
  const [local, setLocal] = useState(settings);

  const handleSave = () => {
    onUpdate(local);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex-1 p-8 overflow-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Настройки бота</h1>
        <p className="text-white/40 text-sm mt-1">Тексты, кнопки и конфигурация</p>
      </div>

      <div className="max-w-2xl space-y-5">
        {/* Bot identity */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <div className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">Идентификация бота</div>
          <div className="space-y-4">
            <div>
              <label className="text-white/50 text-xs mb-1.5 block">Имя бота (отображается в TG)</label>
              <input
                type="text"
                value={local.botName}
                onChange={e => setLocal(p => ({ ...p, botName: e.target.value }))}
                className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-white/50 text-xs mb-1.5 block">Канал бренда</label>
              <input
                type="text"
                value={local.brandChannel}
                onChange={e => setLocal(p => ({ ...p, brandChannel: e.target.value }))}
                placeholder="@yourbrand"
                className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/50 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Current password */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="text-white/60 text-xs font-semibold uppercase tracking-widest">Текущий пароль дропа</div>
            {local.currentPassword && (
              <button
                onClick={() => setLocal(p => ({ ...p, currentPassword: null }))}
                className="text-red-400/60 text-xs hover:text-red-400 transition-colors"
              >
                Сбросить
              </button>
            )}
          </div>
          {local.currentPassword ? (
            <div className="flex items-center gap-4 p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
              <span className="text-3xl">🔑</span>
              <div>
                <div className="text-white font-black text-2xl tracking-widest">{local.currentPassword}</div>
                <div className="text-green-400 text-xs mt-0.5">Пароль активен</div>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-white/5 border border-white/10 rounded-xl text-white/30 text-sm text-center">
              Пароль не установлен. Отправьте рассылку с паролем.
            </div>
          )}
          <div className="mt-3">
            <label className="text-white/50 text-xs mb-1.5 block">Установить пароль вручную</label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="UMMAH2025"
                className="flex-1 bg-black/40 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/50 tracking-widest uppercase"
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    const val = (e.target as HTMLInputElement).value.trim().toUpperCase();
                    if (val) setLocal(p => ({ ...p, currentPassword: val }));
                    (e.target as HTMLInputElement).value = '';
                  }
                }}
              />
              <button
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white text-sm hover:bg-white/20 transition-colors"
                onClick={(e) => {
                  const input = (e.currentTarget.previousSibling as HTMLInputElement);
                  const val = input.value.trim().toUpperCase();
                  if (val) { setLocal(p => ({ ...p, currentPassword: val })); input.value = ''; }
                }}
              >
                Сохранить
              </button>
            </div>
          </div>
        </div>

        {/* Welcome text */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <div className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">Приветственное сообщение (/start)</div>
          <textarea
            value={local.welcomeText}
            onChange={e => setLocal(p => ({ ...p, welcomeText: e.target.value }))}
            rows={4}
            className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/50 transition-colors resize-none"
          />
        </div>

        {/* Password info text */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <div className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">Текст кнопки «ЧТО ТАКОЕ ПАРОЛЬ?»</div>
          <textarea
            value={local.passwordText}
            onChange={e => setLocal(p => ({ ...p, passwordText: e.target.value }))}
            rows={10}
            className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/50 transition-colors resize-none"
          />
        </div>

        {/* Drop toggle */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-semibold text-sm">Режим дропа</div>
              <div className="text-white/40 text-xs mt-0.5">Когда активен — бот показывает кнопку «Забрать пароль»</div>
            </div>
            <button
              onClick={() => setLocal(p => ({ ...p, dropActive: !p.dropActive }))}
              className={`relative w-12 h-6 rounded-full transition-colors ${local.dropActive ? 'bg-green-500' : 'bg-white/20'}`}
            >
              <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-all ${local.dropActive ? 'left-6' : 'left-0.5'}`} />
            </button>
          </div>
        </div>

        {/* Save */}
        <button
          onClick={handleSave}
          className="w-full py-4 rounded-2xl bg-white text-black font-bold text-sm hover:bg-white/90 transition-colors"
        >
          {saved ? '✅ Сохранено!' : '💾 Сохранить настройки'}
        </button>
      </div>
    </div>
  );
}
