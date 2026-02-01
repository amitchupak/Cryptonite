class AppConfig {
    public readonly coingeckoApiUrl = "https://api.coingecko.com/api/v3";
    public readonly cryptocompareApiUrl = "https://min-api.cryptocompare.com/data";
    public readonly openaiApiUrl = "https://api.openai.com/v1/chat/completions";
    public readonly openaiApiKey = import.meta.env.VITE_CHATGPT_API_KEY;
}

export const appConfig = new AppConfig();
