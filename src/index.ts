import { createTelegramBot } from "./bot/telegram";
import { logger } from "./utils/logger";

async function bootstrap() {
  const bot = createTelegramBot();

  await bot.launch();

  logger.info("Telegram bot is running...");

  process.once("SIGINT", () => bot.stop("SIGINT"));
  process.once("SIGTERM", () => bot.stop("SIGTERM"));
}

bootstrap().catch((error) => {
  logger.error("Bootstrap error:", error);
  process.exit(1);
});