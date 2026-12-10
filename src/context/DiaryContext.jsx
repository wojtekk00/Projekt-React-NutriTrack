import { createContext, useEffect, useReducer } from "react";

export const DiaryContext = createContext();

const STORAGE_KEY = "nutritrack-entries";

function loadEntries() {
    try {
        const savedEntries = localStorage.getItem(STORAGE_KEY);
        const parsedEntries = savedEntries ? JSON.parse(savedEntries) : [];

        return Array.isArray(parsedEntries) ? parsedEntries : [];
    } catch (error) {
        console.warn("Nie udało się odczytać dziennika z localStorage:", error);
        return [];
    }
}

function diaryReducer(state, action) {
    switch (action.type) {
        case "ADD_ENTRY":
            return {
                ...state,
                entries: [...state.entries, action.payload],
            };

        case "REMOVE_ENTRY":
            return {
                ...state,
                entries: state.entries.filter(
                    (entry) => entry.id !== action.payload
                ),
            };

        default:
            return state;
    }
}

export function DiaryProvider({ children }) {
    const [state, dispatch] = useReducer(
        diaryReducer,
        undefined,
        () => ({ entries: loadEntries() })
    );

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.entries));
        } catch (error) {
            console.warn("Nie udało się zapisać dziennika w localStorage:", error);
        }
    }, [state.entries]);

    return (
        <DiaryContext.Provider value={{ entries: state.entries, dispatch }}>
            {children}
        </DiaryContext.Provider>
    );
}
