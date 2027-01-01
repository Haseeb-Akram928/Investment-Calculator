import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import App from "./App.jsx";

afterEach(cleanup);

function getRows() {
  const [, ...bodyRows] = screen.getAllByRole("row");
  return bodyRows.map((row) =>
    within(row)
      .getAllByRole("cell")
      .map((cell) => cell.textContent)
  );
}

describe("results table", () => {
  it("shows the interest and the invested capital for the default values", () => {
    render(<App />);
    const rows = getRows();

    // Year, Investment Value, Interest (Year), Total Interest, Invested Capital
    expect(rows).toHaveLength(10);
    expect(rows[0]).toEqual(["1", "$11,800", "$600", "$600", "$11,200"]);
    expect(rows[9]).toEqual(["10", "$33,725", "$1,841", "$11,725", "$22,000"]);
  });
});

describe("input fields", () => {
  it("can be found by their labels", () => {
    render(<App />);

    expect(screen.getByLabelText("Initial Investment").value).toBe("10000");
    expect(screen.getByLabelText("Annual Investment").value).toBe("1200");
    expect(screen.getByLabelText("Expected Return (%)").value).toBe("6");
    expect(screen.getByLabelText("Duration (years)").value).toBe("10");
  });
});
