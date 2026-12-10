
import { describe, it, expect } from "vitest";
import { calculateNutrition } from "./nutrition";

describe("calculateNutrition", () => {
    const product = {
        nutriments: {
            "energy-kcal_100g": 150,
            proteins_100g: 5,
            carbohydrates_100g: 20,
            fat_100g: 3,
        },
    };

    it("poprawnie oblicza wartości dla 200 g produktu", () => {
        const result = calculateNutrition(product, 200);

        expect(result.calories).toBe(300);
        expect(result.protein).toBe(10);
        expect(result.carbohydrates).toBe(40);
        expect(result.fat).toBe(6);
    });

    it("poprawnie oblicza wartości dla 50 g produktu", () => {
        const result = calculateNutrition(product, 50);

        expect(result.calories).toBe(75);
        expect(result.protein).toBe(2.5);
        expect(result.carbohydrates).toBe(10);
        expect(result.fat).toBe(1.5);
    });

    it("zwraca null dla brakujących danych", () => {
        const incompleteProduct = {
            nutriments: {
                "energy-kcal_100g": 100,
            },
        };

        const result = calculateNutrition(incompleteProduct, 100);

        expect(result.calories).toBe(100);
        expect(result.protein).toBeNull();
        expect(result.carbohydrates).toBeNull();
        expect(result.fat).toBeNull();
    });

    it("zwraca null dla nieprawidłowych wartości liczbowych", () => {
        const invalidProduct = {
            nutriments: {
                "energy-kcal_100g": "nieznana wartość",
                proteins_100g: 5,
                carbohydrates_100g: Infinity,
                fat_100g: 2,
            },
        };

        const result = calculateNutrition(invalidProduct, 100);

        expect(result.calories).toBeNull();
        expect(result.protein).toBe(5);
        expect(result.carbohydrates).toBeNull();
        expect(result.fat).toBe(2);
    });

    it("zwraca null dla ujemnej gramatury", () => {
        const result = calculateNutrition(product, -10);

        expect(result).toEqual({
            calories: null,
            protein: null,
            carbohydrates: null,
            fat: null,
        });
    });
});
