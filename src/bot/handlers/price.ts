import { Context } from "telegraf";
import { handlePriceCommand } from "../../services/chat.service";

export async function priceHandler(ctx: Context) {
  if (!ctx.message || !("text" in ctx.message)) {
    await ctx.reply("Saat ini aku hanya bisa memproses pesan teks.");
    return;
  }

  const text = ctx.message.text;
  const parts = text.split(" ").filter(Boolean);
  const symbol = parts[1];

  if (!symbol) {
    await ctx.reply("Contoh penggunaan: /price BTC");
    return;
  }

  await ctx.sendChatAction("typing");

  const reply = await handlePriceCommand(symbol);
  await ctx.reply(reply);
}