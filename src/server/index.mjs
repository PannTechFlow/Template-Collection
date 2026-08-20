import express from 'express';
import bodyParser from 'body-parser';
import fetch from 'node-fetch';

const app = express();
const port = process.env.PORT || 3000;

const TOKEN = '7295489503:AAG523up6iL7DBuzGHoHQTFeQ5Bm38b3N-0';
const TELEGRAM_API = `https://api.telegram.org/bot${TOKEN}`;

app.use(bodyParser.json());

app.post('/webhook/7295489503:AAG523up6iL7DBuzGHoHQTFeQ5Bm38b3N-0', (req, res) => {
  const { message } = req.body;

  if (message && message.text && message.text.toLowerCase() === '/start') {
    const chatId = message.chat.id;
    const text = 'Hello';
    const url = 'https://react-ecommerce-evalley.vercel.app/';

    const replyMarkup = {
      inline_keyboard: [[{ text: 'Get Started', url }]]
    };

    fetch(`${TELEGRAM_API}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        reply_markup: replyMarkup
      })
    })
      .then(response => response.json())
      .then(data => {
        console.log('Message sent:', data);
      })
      .catch(error => {
        console.error('Error sending message:', error);
      });
  }

  res.sendStatus(200);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});