import { useState, useEffect } from "react";
import { useAppSelector } from "../../../Redux/hooks";
import "./MaximumCoinsModal.css";

interface MaximumCoinsModalProps {
    isOpen: boolean;
    newCoinId: string;
    newCoinSymbol: string;
    onConfirm: (coinIdToRemove: string) => void;
    onClose: () => void;
}

export function MaximumCoinsModal({
    isOpen,
    newCoinId,
    newCoinSymbol,
    onConfirm,
    onClose,
}: MaximumCoinsModalProps) {
    const { selectedCoinIds } = useAppSelector((state) => state.selectedCoins);
    const { coins } = useAppSelector((state) => state.coins);
    const [selectedCoinToRemove, setSelectedCoinToRemove] = useState<string>("");

    // Reset selection when modal opens
    useEffect(() => {
        if (isOpen) {
            setSelectedCoinToRemove("");
        }
    }, [isOpen]);

    if (!isOpen) return null;

    // Get the currently selected coins with their details
    const selectedCoins = coins.filter((coin) => selectedCoinIds.includes(coin.id));

    const handleConfirm = () => {
        if (selectedCoinToRemove) {
            onConfirm(selectedCoinToRemove);
            setSelectedCoinToRemove("");
        }
    };

    const handleClose = () => {
        setSelectedCoinToRemove("");
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={handleClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2 className="modal-title">Maximum Coins Reached</h2>
                <p className="modal-message">
                    You can select up to 5 coins for comparison. To add {newCoinSymbol.toUpperCase()}, please choose one to remove:
                </p>
                <div className="coin-selection-list">
                    {selectedCoins.map((coin) => (
                        <label key={coin.id} className="coin-radio-label">
                            <input
                                type="radio"
                                name="coinToRemove"
                                value={coin.id}
                                checked={selectedCoinToRemove === coin.id}
                                onChange={(e) => setSelectedCoinToRemove(e.target.value)}
                            />
                            <span className="coin-radio-text">{coin.symbol.toUpperCase()}</span>
                        </label>
                    ))}
                </div>
                <div className="modal-buttons">
                    <button
                        className="modal-btn modal-btn-confirm"
                        onClick={handleConfirm}
                        disabled={!selectedCoinToRemove}
                    >
                        CONFIRM
                    </button>
                    <button className="modal-btn modal-btn-close" onClick={handleClose}>
                        CLOSE
                    </button>
                </div>
            </div>
        </div>
    );
}

