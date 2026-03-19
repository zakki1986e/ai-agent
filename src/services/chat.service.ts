import { generateReply } from "../ai/gemini";
import { buildPricePrompt } from "../ai/prompts";
import { logger } from "../utils/logger";

export async function handleChatMessage(input: string): Promise<string> {
  try {
    const cleanInput = input.trim();

    if (!cleanInput) {
      return "Pesan kamu kosong.";
    }

    if (cleanInput.length > 4000) {
      return "Pesan terlalu panjang. Coba diringkas dulu ya.";
    }

    return await generateReply(cleanInput);
  } catch (error) {
    logger.error("handleChatMessage error:", error);
    return "Maaf, lagi ada gangguan pas memproses pesanmu.";
  }
}

export async function handlePriceCommand(symbol: string): Promise<string> {
  try {
    const cleanSymbol = symbol.trim().toUpperCase();

    if (!cleanSymbol) {
      return "Contoh penggunaan: /price BTC";
    }

    const prompt = buildPricePrompt(cleanSymbol);
    const userMessage = `Tolong jelaskan harga crypto untuk ${cleanSymbol}.`;

    return await generateReply(userMessage, prompt);
  } catch (error) {
    logger.error("handlePriceCommand error:", error);
    return "Maaf, gagal memproses command /price.";
  }
}