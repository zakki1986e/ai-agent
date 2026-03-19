import { Context } from "telegraf";

export async function startHandler(ctx: Context) {
  await ctx.reply(
    "Halo, aku bot AI kamu. Kirim pesan apa aja, nanti aku bantu jawab."
  );
}