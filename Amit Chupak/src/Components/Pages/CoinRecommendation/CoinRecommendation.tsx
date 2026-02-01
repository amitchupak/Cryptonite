import { useState } from "react";
import { useAppSelector } from "../../../Redux/hooks";
import { coinService } from "../../../Services/CoinService";
import { gptService } from "../../../Services/GptService";
import "./CoinRecommendation.css";

export function CoinRecommendation() {
    const { coins } = useAppSelector((state) => state.coins);
    const [selectedCoinId, setSelectedCoinId] = useState<string>("");
    const [recommendation, setRecommendation] = useState<string>("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGetRecommendation = async () => {
        if (!selectedCoinId) {
            setError("Please select a coin");
            return;
        }

        setLoading(true);
        setError(null);
        setRecommendation("");

        try {
            // Get market data
            const data = await coinService.getCoinMarketData(selectedCoinId);

            // Prepare data for AI
            const aiData = {
                name: data.name,
                current_price_usd: data.market_data?.current_price?.usd || 0,
                market_cap_usd: data.market_data?.market_cap?.usd || 0,
                volume_24h_usd: data.market_data?.total_volume?.usd || 0,
                price_change_percentage_30d_in_currency:
                    data.market_data?.price_change_percentage_30d_in_currency?.usd || 0,
                price_change_percentage_60d_in_currency:
                    data.market_data?.price_change_percentage_60d_in_currency?.usd || 0,
                price_change_percentage_200d_in_currency:
                    data.market_data?.price_change_percentage_200d_in_currency?.usd || 0,
            };

            // Get AI recommendation
            const aiRecommendation = await gptService.getAIRecommendation(aiData);
            setRecommendation(aiRecommendation);
        } catch (err: any) {
            setError(err.message || "Failed to get AI recommendation. Please check your OpenAI API key.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="CoinRecommendation">
            <h2 className="page-title">AI Coin Recommendation</h2>
            <div className="recommendation-container">
                <div className="selection-section">
                    <label htmlFor="coin-select" className="select-label">
                        Select a Coin:
                    </label>
                    <select
                        id="coin-select"
                        value={selectedCoinId}
                        onChange={(e) => setSelectedCoinId(e.target.value)}
                        className="coin-select"
                    >
                        <option value="">-- Choose a coin --</option>
                        {coins.map((coin) => (
                            <option key={coin.id} value={coin.id}>
                                {coin.name} ({coin.symbol.toUpperCase()})
                            </option>
                        ))}
                    </select>
                    <button
                        onClick={handleGetRecommendation}
                        disabled={!selectedCoinId || loading}
                        className="get-recommendation-btn"
                    >
                        {loading ? "Getting Recommendation..." : "Get AI Recommendation"}
                    </button>
                </div>

                {error && <div className="error-message">{error}</div>}

                {loading && (
                    <div className="recommendation-section">
                        <div className="loading-container">
                            <div className="loading-spinner"></div>
                            <p>Analyzing market data and generating recommendation...</p>
                        </div>
                    </div>
                )}

                {recommendation && !loading && (
                    <div className="recommendation-section">
                        <h3>AI Recommendation</h3>
                        <div className="recommendation-text">{recommendation}</div>
                    </div>
                )}
            </div>
        </div>
    );
}
