import { NavLink, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../Redux/hooks";
import { filterCoins } from "../../../Redux/slices/coinsSlice";
import "./Menu.css";
import { useState } from "react";

export function Menu() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchTerm(value);
        dispatch(filterCoins(value));
    };

    const handleSearchClick = () => {
        navigate("/home");
    };

    return (
        <div className="Menu">
            <div className="menu-links">
                <NavLink to="/home">Home</NavLink>
                <span> | </span>
                <NavLink to="/reports">Reports</NavLink>
                <span> | </span>
                <NavLink to="/coin-recommendation">Recommendations</NavLink>
                <span> | </span>
                <NavLink to="/about">About</NavLink>
            </div>
            <div className="search-box">
                <input
                    type="text"
                    placeholder="Search coins..."
                    value={searchTerm}
                    onChange={handleSearchChange}
                    onClick={handleSearchClick}
                    className="search-input"
                />
            </div>
        </div>
    );
}
