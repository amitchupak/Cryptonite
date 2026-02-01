import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useAppDispatch } from "../../Redux/hooks";
import { setCoins, setLoading, setError } from "../../Redux/slices/coinsSlice";
import { coinService } from "../../Services/CoinService";
import { Header } from "./Header/Header";
import { Menu } from "./Menu/Menu";
import { Footer } from "./Footer/Footer";
import { Routing } from "../../Routing/Routing";
import "./Layout.css";

export function Layout() {
    const dispatch = useAppDispatch();
    const location = useLocation();

    useEffect(() => {
        const fetchCoins = async () => {
            dispatch(setLoading(true));
            try {
                const coins = await coinService.getTopCoins();
                dispatch(setCoins(coins));
            } catch (err) {
                dispatch(setError("Failed to fetch coins. Please try again later."));
            } finally {
                dispatch(setLoading(false));
            }
        };

        fetchCoins();
    }, [dispatch]);

    // Hide header and nav on 404 page
    const is404Page = location.pathname === "/404";

    return (
        <div className={`Layout ${is404Page ? "noNav" : ""}`}>
            {!is404Page && (
                <>
                    <nav>
                        <Menu />
                    </nav>
                    <header>
                        <Header />
                    </header>
                </>
            )}

            <main>
                <Routing />
            </main>

            {!is404Page && <Footer />}
        </div>
    );
}
