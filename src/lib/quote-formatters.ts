import { z } from 'zod';

// Defining the schema here makes it the single source of truth for the quote form data structure.
export const quoteFormSchema = z.object({
  name: z.string().min(2, { message: 'Имя должно быть не менее 2 символов' }),
  phone: z.string().min(9, { message: 'Введите корректный номер телефона' }),
  objectType: z.string().optional(),
  area: z.string().optional(),
  service: z.string().optional(),
  location: z.string().optional(),
  comment: z.string().optional(),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export function generateTelegramMessage(data: QuoteFormValues): string {
  const message = `📋 Новый запрос на расчёт стоимости:\n\n👤 Имя: ${data.name}\n📞 Телефон: ${data.phone}\n🏢 Тип объекта: ${data.objectType || 'Не указано'}\n🌍 Город: ${data.location || 'Не указан'}\n📐 Площадь: ${data.area || 'Не указано'} м²\n🧹 Услуга: ${data.service || 'Не указано'}\n💬 Комментарий: ${data.comment || 'Нет'}\n\nОтправлено со страницы: spectrclean.by/quote`;
  return encodeURIComponent(message);
}

export function generateMailBody(data: QuoteFormValues): string {
  return `Прошу рассчитать стоимость клининговых услуг:\n\n👤 Имя: ${data.name}\n📞 Телефон: ${data.phone}\n🏢 Тип объекта: ${data.objectType || 'Не указано'}\n🌍 Город: ${data.location || 'Не указан'}\n📐 Площадь: ${data.area || 'Не указано'} м²\n🧹 Услуга: ${data.service || 'Не указано'}\n💬 Комментарий: ${data.comment || 'Нет'}`;
}
