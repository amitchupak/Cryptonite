import { About } from "../Components/Pages/About/About";
import { CoinRecommendation } from "../Components/Pages/CoinRecommendation/CoinRecommendation";
import { Reports } from "../Components/Pages/Reports/Reports";
import { Home } from "../Components/Pages/Home/Home";
import { Navigate, Route, Routes } from "react-router-dom";
import { Page404 } from "../Components/Pages/Page404/Page404";
import "./Routing.css";

export function Routing() {
    return (
        <div className="Routing">
            <Routes>
                <Route path="/" element={<Navigate to="/home" />} />
                <Route path="/home" element={<Home />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/coin-recommendation" element={<CoinRecommendation />} />
                <Route path="/about" element={<About />} />
                <Route path="/404" element={<Page404 />} />
                <Route path="*" element={<Navigate to="/404" replace />} />
            </Routes>
        </div>
    );
}
