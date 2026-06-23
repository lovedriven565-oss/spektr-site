
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  // 1. Получаем секреты из переменных окружения
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    console.error('Telegram-токен или ID чата не установлены в .env.local');
    // Не показываем ошибку клиенту, просто логируем на сервере
    return NextResponse.json({ success: true });
  }

  try {
    // 2. Получаем данные расчета из тела запроса
    const calculationData = await req.json() as Record<string, string | undefined>;

    // 3. Форматируем сообщение для отправки
    const phoneStr = calculationData.phone && calculationData.phone !== 'не указан'
      ? `*📱 Телефон:* ${calculationData.phone}\n`
      : ''
    const message = `
🔔 *Новый предварительный расчет на сайте!* 🔔

*Услуга:* ${calculationData.service || 'Не указана'}
*Площадь:* ${calculationData.area || 'Не указана'}
*Тип объекта:* ${calculationData.objectType || 'Не указан'}
*Город:* ${calculationData.location || 'Не указан'}
${phoneStr}-----------------------------------
*💰 Ориентировочная стоимость:* *${calculationData.price || 'Не рассчитана'} BYN*
-----------------------------------
    `;

    // 4. Отправляем сообщение через Telegram Bot API
    const url = `https://api.telegram.org/bot${token}/sendMessage`;
    await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message.trim(),
        parse_mode: 'Markdown',
      }),
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error('Ошибка при отправке сообщения в Telegram:', error);
    // Даже если произошла ошибка, не сообщаем об этом клиенту
    return NextResponse.json({ success: true });
  }
}
