import { Context } from "telegraf";
import { handleChatMessage } from "../../services/chat.service";
import { logger } from "../../utils/logger";

export async function messageHandler(ctx: Context) {
  try {
    if (!ctx.message || !("text" in ctx.message)) {
      await ctx.reply("Saat ini aku baru bisa baca pesan teks.");
      return;
    }

    const text = ctx.message.text;

    if (text.startsWith("/")) {
      return;
    }

    const chatId = ctx.chat?.id;
    const username = ctx.from?.username || ctx.from?.first_name || "unknown";

    logger.info("Incoming message", { chatId, username, text });

    await ctx.sendChatAction("typing");

    const reply = await handleChatMessage(text);
    await ctx.reply(reply);
  } catch (error) {
    logger.error("messageHandler error:", error);
    await ctx.reply("Maaf, terjadi error.");
  }
}