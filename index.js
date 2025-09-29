const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

const BOT_TOKEN = 'твой_BOT_TOKEN_здесь'; // Скрыто на сервере
const CHAT_ID = 'твой_CHAT_ID_здесь'; // Скрыто на сервере

app.post('/send', async (req, res) => {
  const { missingPerson, unit, contact } = req.body;
  const text = `Новая заявка:\n1. ФИО родственника: ${missingPerson || 'Не указано'}\n2. Батальон или рота: ${unit || 'Не указано'}\n3. Контакт: ${contact || 'Не указано'}`;

  try {
    const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text })
    });

    if (response.ok) {
      res.send('Заявка отправлена успешно!');
    } else {
      res.status(500).send('Ошибка отправки.');
    }
  } catch (error) {
    res.status(500).send('Ошибка: ' + error.message);
  }
});

// Для Vercel (экспорт как модуль)
module.exports = app;