import { useState } from 'react';
import { Subscriber, BroadcastMessage, BotSettings } from './types';

const INITIAL_SUBSCRIBERS: Subscriber[] = [
  { id: 1, telegramId: '123456789', username: 'amir_khanov', firstName: 'Амир', joinedAt: '2025-02-10 14:23', receivedMessages: 3 },
  { id: 2, telegramId: '987654321', username: 'sarah_style', firstName: 'Сара', joinedAt: '2025-02-11 09:15', receivedMessages: 3 },
  { id: 3, telegramId: '456123789', username: 'musa_777', firstName: 'Муса', joinedAt: '2025-02-11 18:40', receivedMessages: 2 },
  { id: 4, telegramId: '321654987', username: 'fatima_look', firstName: 'Фатима', joinedAt: '2025-02-12 11:00', receivedMessages: 3 },
  { id: 5, telegramId: '789456123', username: 'rashid_drop', firstName: 'Рашид', joinedAt: '2025-02-12 22:17', receivedMessages: 1 },
  { id: 6, telegramId: '654789321', username: 'zara_brand', firstName: 'Зара', joinedAt: '2025-02-13 08:05', receivedMessages: 2 },
  { id: 7, telegramId: '111222333', username: 'ibrahim_tg', firstName: 'Ибрагим', joinedAt: '2025-02-13 16:30', receivedMessages: 0 },
  { id: 8, telegramId: '444555666', username: 'leyla_fashion', firstName: 'Лейла', joinedAt: '2025-02-14 13:45', receivedMessages: 0 },
];

const INITIAL_MESSAGES: BroadcastMessage[] = [
  { id: 1, type: 'announcement', content: '🔥 Дроп UNITED UMMAH выходит уже скоро! Следите за обновлениями.', sentAt: '2025-02-10 20:00', sentTo: 5, emoji: '🔥' },
  { id: 2, type: 'password', content: '🔑 Пароль для дропа: UMMAH2025\n\nДействует 24 часа. Используй на сайте при оформлении заказа.', sentAt: '2025-02-12 12:00', sentTo: 7, emoji: '🔑' },
  { id: 3, type: 'custom', content: '📦 Ваш заказ уже в пути! Спасибо, что вы с нами.', sentAt: '2025-02-14 18:00', sentTo: 8, emoji: '📦' },
];

const INITIAL_SETTINGS: BotSettings = {
  botName: 'ПАРОЛЬ — TAWAKKUL.',
  brandChannel: '@tawakkulbrand',
  currentPassword: null,
  dropActive: false,
  welcomeText: `Выпуск коллекции UNITED UMMAH by TAWAKKUL\n\nПОЛУЧИ ПАРОЛЬ ДЛЯ ОГРАНИЧЕННОЙ КОЛЛЕКЦИИ ⬇️`,
  passwordText: `🔑 Пароль — это доступ к закрытому дропу ONE UMMAH.\n\nВ первые 3 дня после выхода коллекции сайт работает по особым правилам:\n\n⚫ 1 день — только по паролю.\nДоступ есть только у "своих".\nЦена снижена — −10%, и действует особое предложение:\n\n▸ Первые 20 минут дропа — цена 3600 ₽ (потом — 4000 ₽)\n▸ Первые 10 минут — подарок: секретный предмет для тех, кто успел оформить заказ.\n\n⚫ 2 и 3 день — сайт открыт для всех, но без скидок и бонусов.\n\nЕсли пароля нет — значит, коллекция закрыта, и мы готовим новую.\n\nНовые коллекции выходят раз в месяц.\n\n📢 Новости и пароли публикуются здесь: @tawakkulbrand`,
};

export function useStore() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>(INITIAL_SUBSCRIBERS);
  const [messages, setMessages] = useState<BroadcastMessage[]>(INITIAL_MESSAGES);
  const [settings, setSettings] = useState<BotSettings>(INITIAL_SETTINGS);

  const addSubscriber = (sub: Omit<Subscriber, 'id' | 'joinedAt' | 'receivedMessages'>) => {
    const newSub: Subscriber = {
      ...sub,
      id: Date.now(),
      joinedAt: new Date().toLocaleString('ru-RU', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(',', ''),
      receivedMessages: 0,
    };
    setSubscribers(prev => [...prev, newSub]);
  };

  const removeSubscriber = (id: number) => {
    setSubscribers(prev => prev.filter(s => s.id !== id));
  };

  const sendBroadcast = (type: BroadcastMessage['type'], content: string, emoji?: string) => {
    const msg: BroadcastMessage = {
      id: Date.now(),
      type,
      content,
      sentAt: new Date().toLocaleString('ru-RU', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(',', ''),
      sentTo: subscribers.length,
      emoji,
    };
    setMessages(prev => [msg, ...prev]);
    setSubscribers(prev => prev.map(s => ({ ...s, receivedMessages: s.receivedMessages + 1 })));
    if (type === 'password') {
      const match = content.match(/пароль[:\s]*([A-Za-zА-Яа-я0-9_\-]+)/i);
      if (match) setSettings(prev => ({ ...prev, currentPassword: match[1] }));
    }
    return msg;
  };

  const updateSettings = (updates: Partial<BotSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }));
  };

  return { subscribers, messages, settings, addSubscriber, removeSubscriber, sendBroadcast, updateSettings };
}
