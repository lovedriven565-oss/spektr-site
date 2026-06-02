// Google Apps Script для приёма заявок с сайта и отправки на email
// Инструкция по установке:
// 1. Создай новый проект в Google Apps Script (https://script.google.com)
// 2. Скопируй этот код в Code.gs
// 3. Нажми Deploy → New deployment
// 4. Выбери тип: Web app
// 5. Execute as: Me (ваш email)
// 6. Who has access: Anyone
// 7. Скопируй URL и вставь в GAS_WEB_APP_URL в Cloudflare Pages

function doPost(e) {
  try {
    // Проверка на undefined
    if (!e) {
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        error: 'No event data received'
      })).setMimeType(ContentService.MimeType.JSON);
    }

    // Читаем данные из JSON или form-encoded
    let data;
    if (e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch {
        // Fallback: form-encoded (e.parameter)
        data = e.parameter;
      }
    } else {
      data = e.parameter;
    }

    const name = data.name || 'Не указано';
    const phone = data.phone || 'Не указано';
    const segment = data.segment || 'Не указано';
    const source = data.source || 'spectrclean.by';
    const timestamp = data.timestamp || new Date().toISOString();

    // Формируем письмо
    const subject = `Новая заявка с сайта — ${segment}`;
    const body = `
Новая заявка с сайта Спектр Клининг

Имя: ${name}
Телефон: ${phone}
Тип объекта: ${segment}
Источник: ${source}
Время: ${timestamp}

---
Заявка получена через форму обратной связи на сайте.
    `.trim();

    // Отправляем письмо
    MailApp.sendEmail({
      to: 'info@spectrclean.by',
      subject: subject,
      body: body,
      name: 'Спектр Клининг'
    });

    // Возвращаем успешный ответ
    return ContentService.createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    // Логируем ошибку
    console.error('GAS Error:', error);
    
    // Возвращаем ошибку
    return ContentService.createTextOutput(JSON.stringify({ 
      success: false, 
      error: error.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
