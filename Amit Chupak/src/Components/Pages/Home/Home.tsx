import { useState, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../../../Redux/hooks";
import { toggleCoin } from "../../../Redux/slices/selectedCoinsSlice";
import { coinService } from "../../../Services/CoinService";
import { MaximumCoinsModal } from "./MaximumCoinsModal";
import "./Home.css";

interface CoinPrices {
    usd: number;
    eur: number;
    ils: number;
}

export function Home() {
    const dispatch = useAppDispatch();
    const { filteredCoins, loading, error } = useAppSelector((state) => state.coins);
    const { selectedCoinIds } = useAppSelector((state) => state.selectedCoins);
    const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());
    const [coinPrices, setCoinPrices] = useState<Record<string, CoinPrices>>({});
    const [loadingPrices, setLoadingPrices] = useState<Set<string>>(new Set());
    const [modalState, setModalState] = useState<{
        isOpen: boolean;
        newCoinId: string;
        newCoinSymbol: string;
    }>({
        isOpen: false,
        newCoinId: "",
        newCoinSymbol: "",
    });

    const handleToggleCoin = useCallback((coinId: string) => {
        const isCurrentlySelected = selectedCoinIds.includes(coinId);
        
        // If deselecting, just toggle normally
        if (isCurrentlySelected) {
            dispatch(toggleCoin(coinId));
            return;
        }

        // If trying to select a new coin and already have 5 selected, show modal
        if (selectedCoinIds.length >= 5) {
            const coin = filteredCoins.find((c) => c.id === coinId);
            if (coin) {
                setModalState({
                    isOpen: true,
                    newCoinId: coinId,
                    newCoinSymbol: coin.symbol,
                });
            }
            return;
        }

        // Otherwise, toggle normally
        dispatch(toggleCoin(coinId));
    }, [dispatch, selectedCoinIds, filteredCoins]);

    const handleModalConfirm = useCallback((coinIdToRemove: string) => {
        // Remove the selected coin
        dispatch(toggleCoin(coinIdToRemove));
        // Add the new coin
        dispatch(toggleCoin(modalState.newCoinId));
        // Close the modal
        setModalState({ isOpen: false, newCoinId: "", newCoinSymbol: "" });
    }, [dispatch, modalState.newCoinId]);

    const handleModalClose = useCallback(() => {
        setModalState({ isOpen: false, newCoinId: "", newCoinSymbol: "" });
    }, []);

    const handleMoreInfo = useCallback(async (coinId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        
        // If already flipped, just flip it back
        if (flippedCards.has(coinId)) {
            setFlippedCards((prev) => {
                const newSet = new Set(prev);
                newSet.delete(coinId);
                return newSet;
            });
            return;
        }

        // Flip the card
        setFlippedCards((prev) => new Set(prev).add(coinId));

        // Fetch prices if not already loaded
        if (!coinPrices[coinId] && !loadingPrices.has(coinId)) {
            setLoadingPrices((prev) => new Set(prev).add(coinId));
            try {
                const prices = await coinService.getCoinPricesInCurrencies(coinId);
                setCoinPrices((prev) => ({ ...prev, [coinId]: prices }));
            } catch (err) {
                console.error("Error fetching prices:", err);
            } finally {
                setLoadingPrices((prev) => {
                    const newSet = new Set(prev);
                    newSet.delete(coinId);
                    return newSet;
                });
            }
        }
    }, [flippedCards, coinPrices, loadingPrices]);

    const handleCloseInfo = useCallback((coinId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setFlippedCards((prev) => {
            const newSet = new Set(prev);
            newSet.delete(coinId);
            return newSet;
        });
    }, []);

    if (loading) {
        return (
            <div className="Home">
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading coins...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="Home">
                <div className="error">{error}</div>
            </div>
        );
    }

    return (
        <div className="Home">
            <h2 className="page-title">Top 100 Cryptocurrencies</h2>
            <div className="coins-grid">
                {filteredCoins.map((coin) => {
                    const isFlipped = flippedCards.has(coin.id);
                    const prices = coinPrices[coin.id];
                    const isLoadingPrice = loadingPrices.has(coin.id);

                    return (
                        <div key={coin.id} className={`coin-card-wrapper ${isFlipped ? "flipped" : ""}`}>
                            <div className="coin-card">
                                {/* Front of card */}
                                <div className="coin-card-front">
                                    <div className="coin-header">
                                        <img src={coin.image} alt={coin.name} className="coin-icon" />
                                        <div className="coin-info">
                                            <div className="coin-symbol">{coin.symbol.toUpperCase()}</div>
                                            <div className="coin-name">{coin.name}</div>
                                        </div>
                                    </div>
                                    <div className="coin-actions">
                                        <button
                                            className="more-info-btn"
                                            onClick={(e) => handleMoreInfo(coin.id, e)}
                                        >
                                            More Info
                                        </button>
                                        <label className="switch">
                                            <input
                                                type="checkbox"
                                                checked={selectedCoinIds.includes(coin.id)}
                                                onChange={() => handleToggleCoin(coin.id)}
                                            />
                                            <span className="slider"></span>
                                        </label>
                                    </div>
                                </div>

                                {/* Back of card */}
                                <div className="coin-card-back">
                                    <div className="coin-prices">
                                        {isLoadingPrice ? (
                                            <div className="loading-prices">Loading prices...</div>
                                        ) : prices ? (
                                            <>
                                                <div className="price-item">
                                                    <span className="currency-label">USD</span>
                                                    <span className="currency-value">
                                                        ${prices.usd.toLocaleString(undefined, {
                                                            minimumFractionDigits: 2,
                                                            maximumFractionDigits: 2,
                                                        })}
                                                    </span>
                                                </div>
                                                <div className="price-item">
                                                    <span className="currency-label">EUR</span>
                                                    <span className="currency-value">
                                                        €{prices.eur.toLocaleString(undefined, {
                                                            minimumFractionDigits: 2,
                                                            maximumFractionDigits: 2,
                                                        })}
                                                    </span>
                                                </div>
                                                <div className="price-item">
                                                    <span className="currency-label">ILS</span>
                                                    <span className="currency-value">
                                                        ₪{prices.ils.toLocaleString(undefined, {
                                                            minimumFractionDigits: 2,
                                                            maximumFractionDigits: 2,
                                                        })}
                                                    </span>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="error-prices">Failed to load prices</div>
                                        )}
                                    </div>
                                    <button
                                        className="close-info-btn"
                                        onClick={(e) => handleCloseInfo(coin.id, e)}
                                    >
                                        Close Info
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
            {filteredCoins.length === 0 && (
                <div className="no-results">No coins found matching your search.</div>
            )}
            <MaximumCoinsModal
                isOpen={modalState.isOpen}
                newCoinId={modalState.newCoinId}
                newCoinSymbol={modalState.newCoinSymbol}
                onConfirm={handleModalConfirm}
                onClose={handleModalClose}
            />
        </div>
    );
}
