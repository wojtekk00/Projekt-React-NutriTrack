
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Navbar() {
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <aside className="sidebar">
            <div className="logo">
                <h2>NutriTrack</h2>
            </div>

            <nav className="navigation">
                <NavLink
                    to="/"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Dashboard
                </NavLink>

                <NavLink
                    to="/diary"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Diary
                </NavLink>

                <NavLink
                    to="/products"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Products
                </NavLink>

                <NavLink
                    to="/profile"
                    className={({ isActive }) =>
                        isActive ? "nav-link active" : "nav-link"
                    }
                >
                    Profile
                </NavLink>
            </nav>

            <button
                className="theme-toggle"
                onClick={toggleTheme}
            >
                {theme === "light" ? "🌙 Tryb ciemny" : "☀️ Tryb jasny"}
            </button>
        </aside>
    );
}

export default Navbar;
