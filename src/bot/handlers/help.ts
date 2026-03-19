import { Context } from "telegraf";

export async function helpHandler(ctx: Context) {
  await ctx.reply(
    [
      "Daftar command:",
      "/start - Mulai bot",
      "/help - Bantuan",
      "/price BTC - Cek harga crypto",
    ].join("\n")
  );
}