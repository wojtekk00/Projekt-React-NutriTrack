import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProgressBar from "./ProgressBar";

describe("ProgressBar", () => {
    it("pokazuje procent realizacji celu, maksymalnie 100%", () => {
        const { container } = render(<ProgressBar value={150} goal={100} />);
        const progress = container.querySelector('[role="progressbar"]');

        expect(progress).toHaveAttribute("aria-valuenow", "100");
        expect(container.querySelector(".progress-fill")).toHaveStyle({ width: "100%" });
    });

    it("nie dzieli przez zero, gdy cel nie jest poprawny", () => {
        const { container } = render(<ProgressBar value={50} goal={0} />);
        const progress = container.querySelector('[role="progressbar"]');

        expect(progress).toHaveAttribute("aria-valuenow", "0");
        expect(container.querySelector(".progress-fill")).toHaveStyle({ width: "0%" });
    });
});
