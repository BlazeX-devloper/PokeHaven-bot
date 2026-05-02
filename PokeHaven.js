const { Client, GatewayIntentBits } = require('discord.js');
require("dotenv").config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// 🔑 Multi Prefix
const prefixes = ["P", "p"];

// 💰 Temporary coins system
let coins = {};

client.on("clientReady", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("messageCreate", (message) => {
  if (message.author.bot) return;

  // prefix detect
  const prefix = prefixes.find(p => message.content.startsWith(p));
  if (!prefix) return;

  const args = message.content.slice(prefix.length).trim().split(/ +/);
  const cmd = args.shift().toLowerCase();

  // 🏓 ping
  if (cmd === "ping") {
    return message.reply("🏓 Pong!");
  }

  // 👋 hi
  if (cmd === "hi") {
    return message.reply("Hello 😄");
  }

  // 💰 balance
  if (cmd === "bal") {
    if (!coins[message.author.id]) coins[message.author.id] = 0;

    return message.reply(`💰 Coins: ${coins[message.author.id]}`);
  }

  // 🛠 work
  if (cmd === "work") {
    if (!coins[message.author.id]) coins[message.author.id] = 0;

    let earn = Math.floor(Math.random() * 100) + 1;
    coins[message.author.id] += earn;

    return message.reply(`💸 You earned ${earn} coins!`);
  }

  // 🎁 daily
  if (cmd === "daily") {
    if (!coins[message.author.id]) coins[message.author.id] = 0;

    coins[message.author.id] += 500;

    return message.reply("🎁 You got 500 coins!");
  }
});

client.login(process.env.TOKEN);