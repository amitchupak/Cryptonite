import { Prompt } from "../Models/Prompt";
import { appConfig } from "../Utils/AppConfig";
import OpenAI from "openai";
import { ChatCompletionCreateParamsNonStreaming } from "openai/resources";

class GptService {
    private openai: OpenAI | null = null;

    constructor() {
        if (appConfig.openaiApiKey) {
            this.openai = new OpenAI({
                apiKey: appConfig.openaiApiKey,
                dangerouslyAllowBrowser: true,
            });
        }
    }

    public async getCompletion(prompt: Prompt): Promise<string> {
        if (!this.openai) {
            throw new Error("OpenAI API key not configured");
        }

        const body: ChatCompletionCreateParamsNonStreaming = {
            model: "gpt-3.5-turbo",
            messages: [
                { role: "system", content: prompt.systemContent },
                { role: "user", content: prompt.userContent }
            ],
            max_tokens: 500,
        };

        const response = await this.openai.chat.completions.create(body);
        const completion = response.choices[0]?.message?.content || "Unable to get recommendation at this time.";
        return completion;
    }

    public async getAIRecommendation(marketData: any): Promise<string> {
        const prompt = new Prompt();
        prompt.systemContent = "You are an expert cryptocurrency analyst. Provide clear, natural investment recommendations in English. Write in a flowing, conversational style. Do NOT repeat the market data numbers in your response - only provide your recommendation and reasoning.";
        prompt.userContent = `Based on the following cryptocurrency data, provide a natural recommendation in 1-2 paragraphs. Start with "I would recommend buying" or "I would not recommend buying" and then continue with your explanation in a natural, flowing manner. Do not include the market data numbers in your response - only your recommendation and explanation.

Coin Name: ${marketData.name}
Current Price (USD): $${marketData.current_price_usd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
Market Cap (USD): $${marketData.market_cap_usd.toLocaleString()}
24h Trading Volume (USD): $${marketData.volume_24h_usd.toLocaleString()}
30-day Price Change: ${marketData.price_change_percentage_30d_in_currency >= 0 ? '+' : ''}${marketData.price_change_percentage_30d_in_currency.toFixed(2)}%
60-day Price Change: ${marketData.price_change_percentage_60d_in_currency >= 0 ? '+' : ''}${marketData.price_change_percentage_60d_in_currency.toFixed(2)}%
200-day Price Change: ${marketData.price_change_percentage_200d_in_currency >= 0 ? '+' : ''}${marketData.price_change_percentage_200d_in_currency.toFixed(2)}%

Write your response as a natural, flowing text starting with your recommendation and continuing with the explanation.`;

        return await this.getCompletion(prompt);
    }
}

export const gptService = new GptService();

