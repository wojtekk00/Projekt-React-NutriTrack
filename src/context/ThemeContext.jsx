import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

function loadTheme() {
    try {
        return localStorage.getItem("nutritrack-theme") === "dark" ? "dark" : "light";
    } catch {
        return "light";
    }
}

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState(loadTheme);

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);

        try {
            localStorage.setItem("nutritrack-theme", theme);
        } catch (error) {
            console.warn("Nie udało się zapisać motywu:", error);
        }
    }, [theme]);

    function toggleTheme() {
        setTheme((currentTheme) =>
            currentTheme === "light" ? "dark" : "light"
        );
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
