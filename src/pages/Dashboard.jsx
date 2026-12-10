
import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";
import CalorieCard from "../components/CalorieCard";
import useDailyNutrition from "../hooks/useDailyNutrition";
import NutritionChart from "../components/NutritionChart";

function Dashboard() {
    const { goals } = useContext(SettingsContext);
    const { dailyNutrition, hasIncompleteData } = useDailyNutrition();

    const nutritionData = [
        {
            title: "Kalorie",
            value: dailyNutrition.calories,
            goal: goals.calories,
            unit: "kcal",
        },
        {
            title: "Białko",
            value: dailyNutrition.protein,
            goal: goals.protein,
            unit: "g",
        },
        {
            title: "Węglowodany",
            value: dailyNutrition.carbohydrates,
            goal: goals.carbohydrates,
            unit: "g",
        },
        {
            title: "Tłuszcze",
            value: dailyNutrition.fat,
            goal: goals.fat,
            unit: "g",
        },
    ];

    return (
        <main>
            <h1>NutriTrack</h1>
            <p>Twoje dzienne podsumowanie</p>

            {hasIncompleteData && (
                <p className="data-warning">
                    Uwaga: niektóre produkty nie mają pełnych danych żywieniowych.
                    Podsumowanie może być niepełne.
                </p>
            )}

            <section className="daily-goals">
                <h2>Twoje dzienne cele</h2>

                <p>
                    Twoim celem jest spożycie{" "}
                    <strong>{goals.calories} kcal</strong> dziennie.
                    Starasz się dostarczać organizmowi:
                </p>

                <ul>
                    <li>
                        <strong>{goals.protein.toFixed(1)} g</strong> białka
                    </li>
                    <li>
                        <strong>{goals.carbohydrates.toFixed(1)} g</strong> węglowodanów
                    </li>
                    <li>
                        <strong>{goals.fat.toFixed(1)} g</strong> tłuszczu
                    </li>
                </ul>
            </section>

            <div className="dashboard-cards">
                {nutritionData.map((item) => (
                    <CalorieCard
                        key={item.title}
                        title={item.title}
                        value={item.value}
                        goal={item.goal}
                        unit={item.unit}
                    />
                ))}
            </div>

            <NutritionChart nutrition={dailyNutrition} />
        </main>
    );
}

export default Dashboard;
