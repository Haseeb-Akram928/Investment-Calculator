import { describe, expect, it } from "vitest";
import { calculateInvestmentResults } from "./investment.js";
import { getInputError, parseUserInput } from "./validation.js";

const validInput = {
  initialInvestment: "10000",
  annualInvestment: "1200",
  expectedReturn: "6",
  duration: "10",
};

function errorFor(changes) {
  return getInputError(parseUserInput({ ...validInput, ...changes }));
}

describe("getInputError", () => {
  it.each([
    ["the default values", {}],
    ["no money at all", { initialInvestment: "0", annualInvestment: "0" }],
    ["no return", { expectedReturn: "0" }],
    ["a loss", { expectedReturn: "-7.5" }],
    ["losing everything", { expectedReturn: "-100" }],
    ["one year", { duration: "1" }],
    ["one hundred years", { duration: "100" }],
  ])("accepts %s", (_, changes) => {
    expect(errorFor(changes)).toBeNull();
  });

  it.each([
    ["initial investment", { initialInvestment: "" }],
    ["initial investment", { initialInvestment: "-1" }],
    ["initial investment", { initialInvestment: "1e308" }],
    ["annual investment", { annualInvestment: "" }],
    ["annual investment", { annualInvestment: "-1" }],
    ["expected return", { expectedReturn: "" }],
    ["expected return", { expectedReturn: "-100.5" }],
    ["expected return", { expectedReturn: "1e308" }],
    ["duration", { duration: "" }],
    ["duration", { duration: "0" }],
    ["duration", { duration: "2.5" }],
    ["duration", { duration: "101" }],
    ["duration", { duration: "1e9" }],
  ])("rejects an invalid %s %o", (field, changes) => {
    expect(errorFor(changes)).toContain(`Please enter a valid ${field} (`);
  });

  it("only accepts values with a finite result", () => {
    const largestInput = parseUserInput({
      initialInvestment: "1e9",
      annualInvestment: "1e9",
      expectedReturn: "1000",
      duration: "100",
    });

    expect(getInputError(largestInput)).toBeNull();
    const lastYear = calculateInvestmentResults(largestInput).at(-1);
    expect(Number.isFinite(lastYear.valueEndOfYear)).toBe(true);
  });
});
