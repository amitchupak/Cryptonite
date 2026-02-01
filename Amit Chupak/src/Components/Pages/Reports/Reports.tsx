import { useEffect, useState, useMemo } from "react";
import { useAppSelector } from "../../../Redux/hooks";
import { coinService } from "../../../Services/CoinService";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";
import "./Reports.css";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

export function Reports() {
    const { coins, loading: coinsLoading } = useAppSelector((state) => state.coins);
    const { selectedCoinIds } = useAppSelector((state) => state.selectedCoins);
    const [prices, setPrices] = useState<{ [key: string]: number }>({});
    const [priceHistory, setPriceHistory] = useState<{ [key: string]: number[] }>({});
    const [timeLabels, setTimeLabels] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);

    const selectedCoins = useMemo(
        () => coins.filter((coin) => selectedCoinIds.includes(coin.id)),
        [coins, selectedCoinIds]
    );

    useEffect(() => {
        if (selectedCoinIds.length === 0 || selectedCoins.length === 0) {
            setPrices({});
            setPriceHistory({});
            setTimeLabels([]);
            return;
        }

        const fetchPrices = async () => {
            setLoading(true);
            try {
                const symbols = selectedCoins.map((coin) => coin.symbol.toUpperCase());
                const priceData = await coinService.getRealTimePrices(symbols);

                const newPrices: { [key: string]: number } = {};
                
                setPriceHistory((prevHistory) => {
                    const newHistory = { ...prevHistory };

                    selectedCoins.forEach((coin) => {
                        const symbol = coin.symbol.toUpperCase();
                        const price = priceData[symbol]?.USD || 0;
                        newPrices[coin.id] = price;

                        if (!newHistory[coin.id]) {
                            newHistory[coin.id] = [];
                        }
                        newHistory[coin.id].push(price);

                        // Keep only last 20 data points
                        if (newHistory[coin.id].length > 20) {
                            newHistory[coin.id].shift();
                        }
                    });

                    return newHistory;
                });

                setPrices(newPrices);

                const now = new Date();
                const timeLabel = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
                setTimeLabels((prev) => {
                    const newLabels = [...prev, timeLabel];
                    return newLabels.length > 20 ? newLabels.slice(-20) : newLabels;
                });
            } catch (error) {
                console.error("Error fetching prices:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPrices();
        const interval = setInterval(fetchPrices, 5000); // Update every 5 seconds

        return () => clearInterval(interval);
    }, [selectedCoins]);

    const chartData = useMemo(() => {
        const colors = [
            "rgba(233, 69, 96, 1)",
            "rgba(74, 222, 128, 1)",
            "rgba(59, 130, 246, 1)",
            "rgba(251, 191, 36, 1)",
            "rgba(168, 85, 247, 1)",
        ];
        return {
            labels: timeLabels,
            datasets: selectedCoins.map((coin, index) => ({
                label: `${coin.name} (${coin.symbol.toUpperCase()})`,
                data: priceHistory[coin.id] || [],
                borderColor: colors[index % colors.length],
                backgroundColor: colors[index % colors.length].replace("1)", "0.1)"),
                tension: 0.4,
            })),
        };
    }, [timeLabels, selectedCoins, priceHistory]);

    const options = useMemo(() => ({
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: "top" as const,
                labels: {
                    color: "var(--color-text-primary)",
                },
            },
            title: {
                display: true,
                text: "Real-Time Cryptocurrency Prices",
                color: "var(--color-text-primary)",
                font: {
                    size: 18,
                },
            },
        },
        scales: {
            x: {
                ticks: {
                    color: "var(--color-text-secondary)",
                },
                grid: {
                    color: "var(--color-border)",
                },
            },
            y: {
                ticks: {
                    color: "var(--color-text-secondary)",
                    callback: function (value: any) {
                        return "$" + value.toLocaleString();
                    },
                },
                grid: {
                    color: "var(--color-border)",
                },
            },
        },
    }), []);

    if (coinsLoading) {
        return (
            <div className="Reports">
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading coins...</p>
                </div>
            </div>
        );
    }

    if (selectedCoins.length === 0) {
        return (
            <div className="Reports">
                <div className="no-selection">
                    <h2>No Coins Selected</h2>
                    <p>Please select coins from the Home page to view real-time reports.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="Reports">
            <h2 className="page-title">Real-Time Reports</h2>
            <div className="reports-container">
                <div className="selected-coins-list">
                    <h3>Selected Coins:</h3>
                    {selectedCoins.map((coin) => (
                        <div key={coin.id} className="coin-price-item">
                            <div className="coin-price-header">
                                <img src={coin.image} alt={coin.name} className="coin-icon-small" />
                                <span className="coin-name-small">{coin.name}</span>
                                <span className="coin-symbol-small">({coin.symbol.toUpperCase()})</span>
                            </div>
                            <div className="coin-price-value">
                                ${prices[coin.id]?.toLocaleString(undefined, {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                }) || "Loading..."}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="chart-container">
                    {loading && <div className="loading-overlay">Updating...</div>}
                    <Line data={chartData} options={options} />
                </div>
            </div>
        </div>
    );
}

