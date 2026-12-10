import { createContext, useEffect, useState } from "react";

export const SettingsContext = createContext();

const STORAGE_KEY = "nutritrack-goals";

const defaultGoals = {
    calories: 2110,
    protein: 120,
    carbohydrates: 250,
    fat: 70,
};

function loadGoals() {
    try {
        const savedGoals = localStorage.getItem(STORAGE_KEY);
        return savedGoals
            ? { ...defaultGoals, ...JSON.parse(savedGoals) }
            : defaultGoals;
    } catch (error) {
        console.warn("Nie udało się odczytać celów z localStorage:", error);
        return defaultGoals;
    }
}

export function SettingsProvider({ children }) {
    const [goals, setGoals] = useState(loadGoals);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
        } catch (error) {
            console.warn("Nie udało się zapisać celów w localStorage:", error);
        }
    }, [goals]);

    return (
        <SettingsContext.Provider value={{ goals, setGoals }}>
            {children}
        </SettingsContext.Provider>
    );
}
