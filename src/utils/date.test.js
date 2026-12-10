import { describe, expect, it } from "vitest";
import { getLocalDateKey } from "./date";

describe("getLocalDateKey", () => {
    it("zwraca datę lokalną w formacie YYYY-MM-DD", () => {
        const date = new Date(2026, 0, 5, 23, 30);

        expect(getLocalDateKey(date)).toBe("2026-01-05");
    });

    it("dodaje zero przed jednocyfrowym miesiącem i dniem", () => {
        const date = new Date(2026, 2, 9);

        expect(getLocalDateKey(date)).toBe("2026-03-09");
    });
});
