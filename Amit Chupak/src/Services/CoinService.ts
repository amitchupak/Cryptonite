import axios from "axios";
import { appConfig } from "../Utils/AppConfig";
import { CoinModel } from "../Models/CoinModel";

class CoinService {
    // Get top 100 coins for home page
    public async getTopCoins(): Promise<CoinModel[]> {
        try {
            const response = await axios.get(
                `${appConfig.coingeckoApiUrl}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false`
            );
            return response.data.map((coin: any) => {
                const coinModel = new CoinModel();
                coinModel.id = coin.id;
                coinModel.symbol = coin.symbol;
                coinModel.name = coin.name;
                coinModel.image = coin.image;
                coinModel.current_price = coin.current_price;
                coinModel.market_cap = coin.market_cap;
                coinModel.total_volume = coin.total_volume;
                coinModel.price_change_percentage_24h = coin.price_change_percentage_24h || 0;
                coinModel.price_change_percentage_7d = coin.price_change_percentage_7d || 0;
                coinModel.price_change_percentage_30d = coin.price_change_percentage_30d || 0;
                coinModel.price_change_percentage_60d = coin.price_change_percentage_60d || 0;
                coinModel.price_change_percentage_200d = coin.price_change_percentage_200d || 0;
                return coinModel;
            });
        } catch (error) {
            console.error("Error fetching coins:", error);
            throw error;
        }
    }

    // Get detailed coin information for More Info modal
    public async getCoinDetails(coinId: string): Promise<any> {
        try {
            const response = await axios.get(
                `${appConfig.coingeckoApiUrl}/coins/${coinId}`
            );
            return response.data;
        } catch (error) {
            console.error("Error fetching coin details:", error);
            throw error;
        }
    }

    // Get real-time prices for multiple coins (for reports)
    public async getRealTimePrices(symbols: string[]): Promise<any> {
        try {
            const symbolsString = symbols.join(",");
            const response = await axios.get(
                `${appConfig.cryptocompareApiUrl}/pricemulti?tsyms=USD&fsyms=${symbolsString}`
            );
            return response.data;
        } catch (error) {
            console.error("Error fetching real-time prices:", error);
            throw error;
        }
    }

    // Get market data for AI recommendation
    public async getCoinMarketData(coinId: string): Promise<any> {
        try {
            const response = await axios.get(
                `${appConfig.coingeckoApiUrl}/coins/${coinId}?market_data=true`
            );
            return response.data;
        } catch (error) {
            console.error("Error fetching market data:", error);
            throw error;
        }
    }

    // Get coin prices in multiple currencies (USD, EUR, ILS)
    public async getCoinPricesInCurrencies(coinId: string): Promise<{ usd: number; eur: number; ils: number }> {
        try {
            // Use the market_data endpoint which has better currency support
            const response = await axios.get(
                `${appConfig.coingeckoApiUrl}/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`
            );
            const marketData = response.data.market_data;
            
            // Get prices from market_data.current_price
            const currentPrice = marketData?.current_price || {};
            
            const usdPrice = currentPrice.usd || 0;
            const eurPrice = currentPrice.eur || 0;
            
            // CoinGecko doesn't directly support ILS, so we'll fetch USD to ILS exchange rate
            // and calculate it, or use an approximate rate
            let ilsPrice = 0;
            
            try {
                // Try to get ILS directly first (in case it's available)
                ilsPrice = currentPrice.ils || currentPrice.ILS || 0;
                
                // If not available, fetch exchange rate from a free API
                if (!ilsPrice && usdPrice > 0) {
                    const exchangeResponse = await axios.get(
                        `https://api.exchangerate-api.com/v4/latest/USD`
                    );
                    const usdToIlsRate = exchangeResponse.data?.rates?.ILS || 3.7;
                    ilsPrice = usdPrice * usdToIlsRate;
                } else if (!ilsPrice) {
                    // Fallback to approximate rate
                    ilsPrice = usdPrice * 3.7;
                }
            } catch (exchangeError) {
                // If exchange rate API fails, use approximate conversion
                console.warn("Could not fetch ILS exchange rate, using approximate:", exchangeError);
                ilsPrice = usdPrice * 3.7;
            }
            
            return {
                usd: usdPrice,
                eur: eurPrice,
                ils: ilsPrice,
            };
        } catch (error) {
            console.error("Error fetching coin prices in currencies:", error);
            throw error;
        }
    }
}

export const coinService = new CoinService();

