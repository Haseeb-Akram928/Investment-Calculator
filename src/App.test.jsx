import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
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
  async function replaceValue(label, text) {
    const user = userEvent.setup();
    const input = screen.getByLabelText(label);
    await user.clear(input);
    await user.type(input, text);
    return input;
  }


  it("can be found by their labels", () => {
    render(<App />);

    expect(screen.getByLabelText("Initial Investment").value).toBe("10000");
    expect(screen.getByLabelText("Annual Investment").value).toBe("1200");
    expect(screen.getByLabelText("Expected Return (%)").value).toBe("6");
    expect(screen.getByLabelText("Duration (years)").value).toBe("10");
  });

  it("updates the table while typing and keeps the text as typed", async () => {
    render(<App />);
    const input = await replaceValue("Initial Investment", "5000");

    expect(input.value).toBe("5000");
    expect(getRows()[0]).toEqual(["1", "$6,500", "$300", "$300", "$6,200"]);
  });

  it("shows losses for a negative return", async () => {
    render(<App />);
    await replaceValue("Expected Return (%)", "-10");

    expect(getRows()[0]).toEqual(["1", "$10,200", "-$1,000", "-$1,000", "$11,200"]);
  });

  it("never shows a negative zero", async () => {
    render(<App />);
    await replaceValue("Initial Investment", "0");
    await replaceValue("Expected Return (%)", "-10");

    expect(getRows()[0]).toEqual(["1", "$1,200", "$0", "$0", "$1,200"]);
  });

  it("leaves an emptied field empty and asks for a value", async () => {
    render(<App />);
    const input = screen.getByLabelText("Duration (years)");
    await userEvent.clear(input);

    expect(input.value).toBe("");
    expect(screen.getByRole("alert").textContent).toBe(
      "Please enter a valid duration (whole years from 1 to 100)"
    );
    expect(screen.queryByRole("table")).toBeNull();
  });

  it.each(["0", "2.5", "101"])(
    "shows a message instead of the table for a duration of %s years",
    async (duration) => {
      render(<App />);
      await replaceValue("Duration (years)", duration);

      expect(screen.getByRole("alert").textContent).toContain("valid duration");
      expect(screen.queryByRole("table")).toBeNull();
    }
  );
});
