import { useState } from 'react';
import { Subscriber } from '../types';

interface SubscribersProps {
  subscribers: Subscriber[];
  onRemove: (id: number) => void;
  onAdd: (sub: Omit<Subscriber, 'id' | 'joinedAt' | 'receivedMessages'>) => void;
}

export default function Subscribers({ subscribers, onRemove, onAdd }: SubscribersProps) {
  const [search, setSearch] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [newFirstName, setNewFirstName] = useState('');
  const [newTelegramId, setNewTelegramId] = useState('');
  const [confirmRemove, setConfirmRemove] = useState<number | null>(null);

  const filtered = subscribers.filter(s =>
    s.username.toLowerCase().includes(search.toLowerCase()) ||
    s.firstName.toLowerCase().includes(search.toLowerCase()) ||
    s.telegramId.includes(search)
  );

  const handleAdd = () => {
    if (!newUsername.trim()) return;
    onAdd({
      username: newUsername.replace('@', ''),
      firstName: newFirstName || newUsername,
      telegramId: newTelegramId || String(Math.floor(Math.random() * 9e8 + 1e8)),
    });
    setNewUsername('');
    setNewFirstName('');
    setNewTelegramId('');
    setAddOpen(false);
  };

  return (
    <div className="flex-1 p-8 overflow-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Подписчики</h1>
          <p className="text-white/40 text-sm mt-1">Вайтлист · {subscribers.length} человек</p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-white text-black rounded-xl text-sm font-bold hover:bg-white/90 transition-colors"
        >
          <span>+</span> Добавить
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-5">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">🔍</span>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Поиск по нику, имени или ID..."
          className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/30 transition-colors"
        />
        {search && (
          <button onClick={() => setSearch('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white">✕</button>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
          <div className="text-2xl font-black text-white">{subscribers.length}</div>
          <div className="text-white/40 text-xs mt-0.5">Всего</div>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
          <div className="text-2xl font-black text-white">
            {subscribers.filter(s => s.receivedMessages > 0).length}
          </div>
          <div className="text-white/40 text-xs mt-0.5">Получили рассылку</div>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
          <div className="text-2xl font-black text-white">
            {subscribers.filter(s => s.receivedMessages === 0).length}
          </div>
          <div className="text-white/40 text-xs mt-0.5">Новые</div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-0 text-xs text-white/30 font-semibold uppercase tracking-widest px-5 py-3 border-b border-white/10">
          <span className="w-8">#</span>
          <span>Пользователь</span>
          <span>Вступил</span>
          <span className="text-center w-20">Получено</span>
          <span className="w-8"></span>
        </div>
        <div className="divide-y divide-white/5">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-white/20 text-sm">Никого не найдено</div>
          ) : (
            filtered.map((sub, i) => (
              <div key={sub.id} className="grid grid-cols-[auto_1fr_1fr_auto_auto] gap-0 items-center px-5 py-3.5 hover:bg-white/5 transition-colors">
                <span className="w-8 text-white/20 text-sm">{i + 1}</span>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-white/20 to-white/5 rounded-lg flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                    {sub.firstName[0]}
                  </div>
                  <div>
                    <div className="text-white text-sm font-medium">@{sub.username}</div>
                    <div className="text-white/30 text-xs">{sub.firstName} · {sub.telegramId}</div>
                  </div>
                </div>
                <div className="text-white/40 text-sm">{sub.joinedAt}</div>
                <div className="w-20 flex justify-center">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium
                    ${sub.receivedMessages > 0 ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white/30'}`}>
                    {sub.receivedMessages} сообщ.
                  </span>
                </div>
                <div className="w-8 flex justify-end">
                  <button
                    onClick={() => setConfirmRemove(sub.id)}
                    className="text-white/20 hover:text-red-400 transition-colors text-sm"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Add modal */}
      {addOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={() => setAddOpen(false)}>
          <div className="bg-[#111] border border-white/20 rounded-2xl p-6 max-w-sm w-full" onClick={e => e.stopPropagation()}>
            <h3 className="text-white font-bold text-lg mb-4">Добавить подписчика</h3>
            <div className="space-y-3">
              <div>
                <label className="text-white/50 text-xs mb-1.5 block">Telegram username *</label>
                <input
                  type="text"
                  value={newUsername}
                  onChange={e => setNewUsername(e.target.value)}
                  placeholder="@username"
                  className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/50"
                />
              </div>
              <div>
                <label className="text-white/50 text-xs mb-1.5 block">Имя</label>
                <input
                  type="text"
                  value={newFirstName}
                  onChange={e => setNewFirstName(e.target.value)}
                  placeholder="Имя пользователя"
                  className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/50"
                />
              </div>
              <div>
                <label className="text-white/50 text-xs mb-1.5 block">Telegram ID (опционально)</label>
                <input
                  type="text"
                  value={newTelegramId}
                  onChange={e => setNewTelegramId(e.target.value)}
                  placeholder="123456789"
                  className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/50"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setAddOpen(false)} className="flex-1 py-3 rounded-xl border border-white/20 text-white/60 text-sm font-semibold hover:bg-white/5 transition-colors">
                Отмена
              </button>
              <button onClick={handleAdd} disabled={!newUsername.trim()} className="flex-1 py-3 rounded-xl bg-white text-black text-sm font-bold hover:bg-white/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                Добавить
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Remove confirm */}
      {confirmRemove !== null && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={() => setConfirmRemove(null)}>
          <div className="bg-[#111] border border-white/20 rounded-2xl p-6 max-w-sm w-full" onClick={e => e.stopPropagation()}>
            <h3 className="text-white font-bold text-lg mb-2">Удалить подписчика?</h3>
            <p className="text-white/50 text-sm mb-5">Пользователь будет удалён из вайтлиста и больше не будет получать рассылки.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmRemove(null)} className="flex-1 py-3 rounded-xl border border-white/20 text-white/60 text-sm font-semibold hover:bg-white/5 transition-colors">
                Отмена
              </button>
              <button onClick={() => { onRemove(confirmRemove!); setConfirmRemove(null); }} className="flex-1 py-3 rounded-xl bg-red-500/80 text-white text-sm font-bold hover:bg-red-500 transition-colors">
                Удалить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
