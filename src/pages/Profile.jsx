
import { useContext, useState } from "react";
import { SettingsContext } from "../context/SettingsContext";

function calculateCalories(protein, carbohydrates, fat) {
  return protein * 4 + carbohydrates * 4 + fat * 9;
}

function calculatePercentages(goals) {
  const total = calculateCalories(
    goals.protein,
    goals.carbohydrates,
    goals.fat
  );

  if (total <= 0) {
    return {
      proteinPercent: 25,
      carbohydratesPercent: 50,
      fatPercent: 25,
    };
  }

  return {
    proteinPercent: (goals.protein * 4 / total) * 100,
    carbohydratesPercent: (goals.carbohydrates * 4 / total) * 100,
    fatPercent: (goals.fat * 9 / total) * 100,
  };
}

function Profile() {
  const { goals, setGoals } = useContext(SettingsContext);

  const [formGoals, setFormGoals] = useState(() => ({
    calories: String(goals.calories),
    ...Object.fromEntries(
      Object.entries(calculatePercentages(goals)).map(
        ([key, value]) => [key, value.toFixed(2)]
      )
    ),
  }));

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setFormGoals((previous) => {
      const updated = {
        ...previous,
        [name]: value,
      };

      if (name === "calories" || value === "") {
        return updated;
      }

      const percentage = Number(value);

      if (!Number.isFinite(percentage)) {
        return updated;
      }

      const clampedPercentage = Math.min(
        99.8,
        Math.max(0.1, percentage)
      );

      updated[name] = String(clampedPercentage);

      const otherFields = [
        "proteinPercent",
        "carbohydratesPercent",
        "fatPercent",
      ].filter((field) => field !== name);

      const firstOther = otherFields[0];
      const secondOther = otherFields[1];

      const previousFirst = Number(previous[firstOther]) || 0;
      const previousSecond = Number(previous[secondOther]) || 0;

      const previousSum = previousFirst + previousSecond;
      const remaining = 100 - clampedPercentage;

      let firstValue;

      if (previousSum > 0) {
        firstValue =
          remaining * (previousFirst / previousSum);
      } else {
        firstValue = remaining / 2;
      }

      updated[firstOther] = firstValue.toFixed(2);
      updated[secondOther] = (
        remaining - firstValue
      ).toFixed(2);

      return updated;
    });

    setError("");
    setSuccess("");
  }

  function handleClear() {
    setFormGoals({
      calories: "",
      proteinPercent: "",
      carbohydratesPercent: "",
      fatPercent: "",
    });

    setError("");
    setSuccess("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const calories = Number(formGoals.calories);
    const proteinPercent = Number(formGoals.proteinPercent);
    const carbohydratesPercent = Number(
      formGoals.carbohydratesPercent
    );
    const fatPercent = Number(formGoals.fatPercent);

    const percentages = [
      proteinPercent,
      carbohydratesPercent,
      fatPercent,
    ];

    const hasInvalidValue =
      formGoals.calories === "" ||
      !Number.isFinite(calories) ||
      calories <= 0 ||
      percentages.some(
        (value) =>
          !Number.isFinite(value) ||
          value <= 0 ||
          value >= 100
      );

    if (hasInvalidValue) {
      setError(
        "Uzupełnij wszystkie pola poprawnymi wartościami większymi od zera."
      );
      setSuccess("");
      return;
    }

    const percentageSum = percentages.reduce(
      (sum, value) => sum + value,
      0
    );

    if (Math.abs(percentageSum - 100) > 0.02) {
      setError(
        `Udziały makroskładników muszą sumować się do 100%. Obecnie: ${percentageSum.toFixed(2)}%.`
      );
      setSuccess("");
      return;
    }

    const protein = (calories * proteinPercent / 100) / 4;
    const carbohydrates =
      (calories * carbohydratesPercent / 100) / 4;
    const fat = (calories * fatPercent / 100) / 9;

    const newGoals = {
      calories,
      protein,
      carbohydrates,
      fat,
    };

    setGoals(newGoals);

    setFormGoals({
      calories: String(calories),
      proteinPercent: proteinPercent.toFixed(2),
      carbohydratesPercent: carbohydratesPercent.toFixed(2),
      fatPercent: fatPercent.toFixed(2),
    });

    setError("");
    setSuccess("Twoje cele żywieniowe zostały zapisane!");
  }

  const calories = Number(formGoals.calories);

  const protein = Number(formGoals.proteinPercent);
  const carbohydrates = Number(formGoals.carbohydratesPercent);
  const fat = Number(formGoals.fatPercent);

  const hasPreview =
    calories > 0 &&
    [protein, carbohydrates, fat].every(
      (value) => Number.isFinite(value) && value >= 0
    );

  return (
    <main>
      <h1>Twój profil</h1>
      <p>Ustaw swoje dzienne zapotrzebowanie i podział makroskładników.</p>

      <form className="profile-form" onSubmit={handleSubmit}>
        <label>
          Dzienny cel kalorii (kcal)
          <input
            type="number"
            name="calories"
            min="1"
            step="any"
            value={formGoals.calories}
            onChange={handleChange}
            placeholder="Np. 2000"
          />
        </label>

        <label>
          Białko (%)
          <input
            type="number"
            name="proteinPercent"
            min="0.1"
            max="99.8"
            step="0.1"
            value={formGoals.proteinPercent}
            onChange={handleChange}
            placeholder="Np. 25"
          />
        </label>

        <label>
          Węglowodany (%)
          <input
            type="number"
            name="carbohydratesPercent"
            min="0.1"
            max="99.8"
            step="0.1"
            value={formGoals.carbohydratesPercent}
            onChange={handleChange}
            placeholder="Np. 50"
          />
        </label>

        <label>
          Tłuszcze (%)
          <input
            type="number"
            name="fatPercent"
            min="0.1"
            max="99.8"
            step="0.1"
            value={formGoals.fatPercent}
            onChange={handleChange}
            placeholder="Np. 25"
          />
        </label>

        {hasPreview && (
          <section className="macro-preview">
            <h2>Twoje dzienne cele</h2>

            <p>
              <strong>Białko:</strong>{" "}
              {((calories * protein / 100) / 4).toFixed(1)} g
            </p>

            <p>
              <strong>Węglowodany:</strong>{" "}
              {((calories * carbohydrates / 100) / 4).toFixed(1)} g
            </p>

            <p>
              <strong>Tłuszcze:</strong>{" "}
              {((calories * fat / 100) / 9).toFixed(1)} g
            </p>

            <p>
              <strong>Suma udziałów:</strong>{" "}
              {(protein + carbohydrates + fat).toFixed(2)}%
            </p>
          </section>
        )}

        {error && <p className="form-error">{error}</p>}

        {success && <p className="form-success">{success}</p>}

        <div className="profile-actions">
          <button type="submit">Zapisz cele</button>

          <button
            type="button"
            className="clear-button"
            onClick={handleClear}
          >
            Wyczyść pola
          </button>
        </div>
      </form>
    </main>
  );
}

export default Profile;
