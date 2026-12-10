
import { useContext } from "react";
import { DiaryContext } from "../context/DiaryContext";
import { calculateNutrition } from "../utils/nutrition";
import useDailyNutrition from "../hooks/useDailyNutrition";

const meals = [
  "Śniadanie",
  "Drugie śniadanie",
  "Obiad",
  "Podwieczorek",
  "Kolacja",
];

function Diary() {
  const { dispatch } = useContext(DiaryContext);
  const { todayEntries, dailyNutrition, hasIncompleteData } =
    useDailyNutrition();

  return (
    <main>
      <h1>Twój dziennik</h1>
      <p>Produkty dodane dzisiaj</p>

      <div className="daily-summary">
        <h2>Podsumowanie dnia</h2>

        {hasIncompleteData && (
          <p className="data-warning">
            Niektóre produkty nie mają pełnych danych. Podsumowanie może być niepełne.
          </p>
        )}

        <div className="summary-grid">
          <div className="summary-item">
            <span>Kalorie</span>
            <strong>
              {dailyNutrition.calories.toFixed(1)} kcal
            </strong>
          </div>

          <div className="summary-item">
            <span>Białko</span>
            <strong>
              {dailyNutrition.protein.toFixed(1)} g
            </strong>
          </div>

          <div className="summary-item">
            <span>Węglowodany</span>
            <strong>
              {dailyNutrition.carbohydrates.toFixed(1)} g
            </strong>
          </div>

          <div className="summary-item">
            <span>Tłuszcze</span>
            <strong>
              {dailyNutrition.fat.toFixed(1)} g
            </strong>
          </div>
        </div>
      </div>

      {meals.map((meal) => {
        const mealEntries = todayEntries.filter(
          (entry) => entry.meal === meal
        );

        return (
          <section className="diary-meal" key={meal}>
            <h2>{meal}</h2>

            {mealEntries.length === 0 ? (
              <p className="empty-meal">
                Nie dodano jeszcze produktów.
              </p>
            ) : (
              mealEntries.map((entry) => {
                const nutrition = calculateNutrition(
                  entry.product,
                  entry.quantity
                );

                return (
                  <div className="diary-entry" key={entry.id}>
                    <div>
                      <h3>
                        {entry.product.product_name ||
                          "Nieznany produkt"}
                      </h3>

                      <p>{entry.quantity} g</p>

                      <p>
                        Kalorie:{" "}
                        {nutrition.calories !== null
                          ? `${nutrition.calories.toFixed(1)} kcal`
                          : "Brak danych"}
                      </p>
                    </div>

                    <button
                      className="remove-button"
                      onClick={() =>
                        dispatch({
                          type: "REMOVE_ENTRY",
                          payload: entry.id,
                        })
                      }
                    >
                      Usuń
                    </button>
                  </div>
                );
              })
            )}
          </section>
        );
      })}
    </main>
  );
}

export default Diary;
