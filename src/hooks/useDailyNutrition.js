
import { useContext, useMemo } from "react";
import { DiaryContext } from "../context/DiaryContext";
import { calculateNutrition } from "../utils/nutrition";
import { getLocalDateKey } from "../utils/date";

function useDailyNutrition() {
    const { entries } = useContext(DiaryContext);
    const today = getLocalDateKey();

    const result = useMemo(() => {
        const todayEntries = entries.filter(
            (entry) => entry.date === today
        );

        let hasIncompleteData = false;

        const dailyNutrition = todayEntries.reduce((total, entry) => {
            const nutrition = calculateNutrition(
                entry.product,
                entry.quantity
            );

            if (
                nutrition.calories === null ||
                nutrition.protein === null ||
                nutrition.carbohydrates === null ||
                nutrition.fat === null
            ) {
                hasIncompleteData = true;
            }

            return {
                calories: total.calories + (nutrition.calories ?? 0),
                protein: total.protein + (nutrition.protein ?? 0),
                carbohydrates:
                    total.carbohydrates + (nutrition.carbohydrates ?? 0),
                fat: total.fat + (nutrition.fat ?? 0),
            };
        }, {
            calories: 0,
            protein: 0,
            carbohydrates: 0,
            fat: 0,
        });

        return {
            todayEntries,
            dailyNutrition,
            hasIncompleteData,
        };
    }, [entries, today]);

    return result;
}

export default useDailyNutrition;
