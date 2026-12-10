function getNutritionValue(value, multiplier) {
    if (value === null || value === undefined || value === "") {
        return null;
    }

    const numericValue = Number(value);

    return Number.isFinite(numericValue)
        ? numericValue * multiplier
        : null;
}

export function calculateNutrition(product, quantity) {
    const numericQuantity = Number(quantity);

    if (!Number.isFinite(numericQuantity) || numericQuantity < 0) {
        return {
            calories: null,
            protein: null,
            carbohydrates: null,
            fat: null,
        };
    }

    const nutriments = product?.nutriments || {};
    const multiplier = numericQuantity / 100;

    return {
        calories: getNutritionValue(nutriments["energy-kcal_100g"], multiplier),
        protein: getNutritionValue(nutriments.proteins_100g, multiplier),
        carbohydrates: getNutritionValue(nutriments.carbohydrates_100g, multiplier),
        fat: getNutritionValue(nutriments.fat_100g, multiplier),
    };
}
