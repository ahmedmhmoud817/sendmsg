const TelegramBot = require('node-telegram-bot-api');

const TOKEN = process.env.BOT_TOKEN;
const bot = new TelegramBot(TOKEN, { polling: true });

// تخزين بسيط في الذاكرة (ممكن نطوره لقاعدة بيانات بعدين)
const users = {};

bot.onText(/\/start/, (msg) => {
  const id = msg.from.id;
  const username = msg.from.username;

  users[username] = id;

  bot.sendMessage(msg.chat.id, "تم تسجيلك 👌");
});

bot.onText(/\/send (.+)/, (msg, match) => {
  const parts = match[1].split(" ");
  const username = parts[0].replace("@", "");
  const text = parts.slice(1).join(" ");

  const userId = users[username];

  if (!userId) {
    bot.sendMessage(msg.chat.id, "الشخص ده لازم يعمل /start الأول ❌");
    return;
  }

  bot.sendMessage(userId, `📩 رسالة جديدة:\n\n${text}`)
    .then(() => bot.sendMessage(msg.chat.id, "تم الإرسال ✅"))
    .catch(() => bot.sendMessage(msg.chat.id, "فشل الإرسال ❌"));
});
