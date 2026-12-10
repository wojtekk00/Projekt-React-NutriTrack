
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import CalorieCard from "./CalorieCard";

describe("CalorieCard", () => {
    it("wyświetla nazwę, wartość i jednostkę", () => {
        render(
            <CalorieCard
                title="Kalorie"
                value={1000}
                unit="kcal"
                goal={2000}
            />
        );

        expect(screen.getByText("Kalorie")).toBeInTheDocument();
        expect(screen.getByText(/1\s?000/)).toBeInTheDocument();
        expect(screen.getByText("kcal")).toBeInTheDocument();
    });

    it("pokazuje prawidłowy postęp realizacji celu", () => {
        const { container } = render(
            <CalorieCard
                title="Kalorie"
                value={1000}
                unit="kcal"
                goal={2000}
            />
        );

        const progress = container.querySelector(".progress-fill");

        expect(progress).toHaveStyle({ width: "50%" });
    });
});
