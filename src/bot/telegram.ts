import { Telegraf } from "telegraf";
import { config } from "../app/config";
import { startHandler } from "./handlers/start";
import { messageHandler } from "./handlers/message";
import { priceHandler } from "./handlers/price";

export function createTelegramBot() {
  const bot = new Telegraf(config.telegramBotToken);

  bot.start(startHandler);
  bot.command("price", priceHandler);
  bot.on("text", messageHandler);

  return bot;
}

export async function registerBotCommands(bot: Telegraf) {
  await bot.telegram.setMyCommands([
    { command: "start", description: "Mulai bot" },
    { command: "price", description: "Tanya harga crypto" },
  ]);
}