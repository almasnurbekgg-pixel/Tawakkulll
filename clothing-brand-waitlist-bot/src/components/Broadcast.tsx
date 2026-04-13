import { useState } from 'react';
import { BroadcastMessage, Subscriber } from '../types';

interface BroadcastProps {
  subscribers: Subscriber[];
  messages: BroadcastMessage[];
  onSend: (type: BroadcastMessage['type'], content: string, emoji?: string) => void;
}

type MsgType = 'password' | 'announcement' | 'custom';

const TEMPLATES = [
  {
    id: 'password',
    label: '🔑 Отправить пароль',
    type: 'password' as MsgType,
    emoji: '🔑',
    placeholder: 'Введите пароль (например: UMMAH2025)',
    prefix: '🔑 Пароль для дропа: ',
    suffix: '\n\nДействует 24 часа. Используй на сайте при оформлении заказа.\n\nЦена в первые 20 минут — 3600 ₽. Потом — 4000 ₽.\nПервым 10 — секретный подарок! 🎁',
  },
  {
    id: 'announcement',
    label: '📢 Анонс дропа',
    type: 'announcement' as MsgType,
    emoji: '🔥',
    placeholder: 'Текст анонса...',
    prefix: '',
    suffix: '',
  },
  {
    id: 'custom',
    label: '💬 Своё сообщение',
    type: 'custom' as MsgType,
    emoji: '💬',
    placeholder: 'Любой текст для рассылки...',
    prefix: '',
    suffix: '',
  },
];

export default function Broadcast({ subscribers, messages, onSend }: BroadcastProps) {
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [inputValue, setInputValue] = useState('');
  const [customEmoji, setCustomEmoji] = useState('💬');
  const [sent, setSent] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const previewText = selectedTemplate.id === 'password'
    ? `${selectedTemplate.prefix}${inputValue || 'XXXXXX'}${selectedTemplate.suffix}`
    : inputValue || 'Введите текст сообщения...';

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const content = selectedTemplate.id === 'password'
      ? `${selectedTemplate.prefix}${inputValue}${selectedTemplate.suffix}`
      : inputValue;
    const emoji = selectedTemplate.id === 'custom' ? customEmoji : selectedTemplate.emoji;
    onSend(selectedTemplate.type, content, emoji);
    setInputValue('');
    setSent(true);
    setConfirmOpen(false);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="flex-1 p-8 overflow-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Рассылка</h1>
        <p className="text-white/40 text-sm mt-1">Отправить сообщение всем {subscribers.length} подписчикам</p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Left — compose */}
        <div className="space-y-5">
          {/* Type selector */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <div className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">Тип сообщения</div>
            <div className="space-y-2">
              {TEMPLATES.map(tpl => (
                <button
                  key={tpl.id}
                  onClick={() => { setSelectedTemplate(tpl); setInputValue(''); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all text-left
                    ${selectedTemplate.id === tpl.id
                      ? 'bg-white text-black border-white'
                      : 'bg-white/5 text-white/60 border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                >
                  <span className="text-xl">{tpl.label.split(' ')[0]}</span>
                  <span className="font-semibold text-sm">{tpl.label.split(' ').slice(1).join(' ')}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <div className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">
              {selectedTemplate.id === 'password' ? 'Введите пароль' : 'Текст сообщения'}
            </div>

            {selectedTemplate.id === 'custom' && (
              <div className="flex gap-2 mb-3">
                {['💬', '🔥', '📢', '🎁', '⚡', '🖤', '✨', '💎'].map(e => (
                  <button
                    key={e}
                    onClick={() => setCustomEmoji(e)}
                    className={`w-9 h-9 rounded-lg text-lg transition-all
                      ${customEmoji === e ? 'bg-white/20 ring-2 ring-white/40' : 'bg-white/5 hover:bg-white/10'}`}
                  >
                    {e}
                  </button>
                ))}
              </div>
            )}

            {selectedTemplate.id === 'password' ? (
              <input
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value.toUpperCase())}
                placeholder={selectedTemplate.placeholder}
                className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-3 text-white text-xl font-black tracking-widest placeholder-white/20 focus:outline-none focus:border-white/50 transition-colors"
              />
            ) : (
              <textarea
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                placeholder={selectedTemplate.placeholder}
                rows={5}
                className="w-full bg-black/40 border border-white/20 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-white/50 transition-colors resize-none"
              />
            )}

            {selectedTemplate.id === 'password' && inputValue && (
              <div className="mt-2 text-white/30 text-xs">
                Полный текст будет сформирован автоматически
              </div>
            )}
          </div>

          {/* Send button */}
          <button
            onClick={() => inputValue.trim() && setConfirmOpen(true)}
            disabled={!inputValue.trim()}
            className={`w-full py-4 rounded-2xl font-bold text-base transition-all
              ${inputValue.trim()
                ? 'bg-white text-black hover:bg-white/90 active:scale-98'
                : 'bg-white/10 text-white/20 cursor-not-allowed'
              }`}
          >
            📨 Отправить {subscribers.length} подписчикам
          </button>

          {sent && (
            <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400">
              <span className="text-xl">✅</span>
              <div>
                <div className="font-semibold text-sm">Рассылка отправлена!</div>
                <div className="text-green-400/70 text-xs">Доставлено {subscribers.length} подписчикам</div>
              </div>
            </div>
          )}
        </div>

        {/* Right — preview + history */}
        <div className="space-y-5">
          {/* Preview */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <div className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">Превью сообщения</div>
            <div className="bg-[#1a1a1a] rounded-xl p-4 border border-white/5">
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black font-black text-xs flex-shrink-0 mt-0.5">
                  TW
                </div>
                <div className="flex-1">
                  <div className="text-white/80 font-semibold text-xs mb-1">ПАРОЛЬ — TAWAKKUL.</div>
                  <div className="bg-[#2a2a2a] rounded-2xl rounded-tl-sm px-4 py-3 max-w-xs">
                    <pre className="text-white text-xs whitespace-pre-wrap font-sans leading-relaxed">
                      {previewText}
                    </pre>
                  </div>
                  <div className="text-white/20 text-xs mt-1">сейчас</div>
                </div>
              </div>
            </div>
          </div>

          {/* History */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
            <div className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-3">История рассылок</div>
            <div className="space-y-2">
              {messages.map(msg => (
                <div key={msg.id} className="p-3 bg-black/20 rounded-xl border border-white/5">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{msg.emoji || '💬'}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium
                        ${msg.type === 'password' ? 'bg-green-500/20 text-green-400' :
                          msg.type === 'announcement' ? 'bg-amber-500/20 text-amber-400' :
                          'bg-white/10 text-white/50'}`}>
                        {msg.type === 'password' ? 'Пароль' : msg.type === 'announcement' ? 'Анонс' : 'Сообщение'}
                      </span>
                    </div>
                    <span className="text-white/20 text-xs">{msg.sentAt}</span>
                  </div>
                  <div className="text-white/60 text-xs line-clamp-2 ml-6">{msg.content.split('\n')[0]}</div>
                  <div className="text-white/20 text-xs ml-6 mt-1">Отправлено: {msg.sentTo} чел.</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Confirm modal */}
      {confirmOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={() => setConfirmOpen(false)}>
          <div className="bg-[#111] border border-white/20 rounded-2xl p-6 max-w-sm w-full" onClick={e => e.stopPropagation()}>
            <div className="text-2xl mb-3">📨</div>
            <h3 className="text-white font-bold text-lg mb-2">Подтвердить рассылку?</h3>
            <p className="text-white/50 text-sm mb-1">
              Сообщение будет отправлено <span className="text-white font-semibold">{subscribers.length} подписчикам</span> вайтлиста.
            </p>
            {selectedTemplate.id === 'password' && (
              <div className="my-3 p-3 bg-green-500/10 border border-green-500/20 rounded-xl">
                <div className="text-green-400 text-xs font-semibold mb-1">Пароль дропа:</div>
                <div className="text-white font-black text-xl tracking-widest">{inputValue}</div>
              </div>
            )}
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => setConfirmOpen(false)}
                className="flex-1 py-3 rounded-xl border border-white/20 text-white/60 text-sm font-semibold hover:bg-white/5 transition-colors"
              >
                Отмена
              </button>
              <button
                onClick={handleSend}
                className="flex-1 py-3 rounded-xl bg-white text-black text-sm font-bold hover:bg-white/90 transition-colors"
              >
                Отправить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
