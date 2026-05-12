const TelegramBot = require('node-telegram-bot-api');

const TOKEN = process.env.BOT_TOKEN;

const bot = new TelegramBot(TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "أهلاً 👋\nاستخدم:\n/send user_id الرسالة");
});

bot.onText(/\/send (.+)/, (msg, match) => {
  const chatId = msg.chat.id;

  const parts = match[1].split(" ");
  const userId = parts[0];
  const text = parts.slice(1).join(" ");

  if (!userId || !text) {
    bot.sendMessage(chatId, "اكتب: /send user_id الرسالة");
    return;
  }

  bot.sendMessage(userId, `📩 رسالة:\n\n${text}`)
    .then(() => bot.sendMessage(chatId, "تم الإرسال ✅"))
    .catch(() => bot.sendMessage(chatId, "مش قادر أبعت (ممكن الشخص مش فاتح البوت) ❌"));
});