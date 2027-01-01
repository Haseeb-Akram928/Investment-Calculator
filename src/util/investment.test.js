import { describe, expect, it } from "vitest";
import { calculateInvestmentResults } from "./investment.js";

describe("calculateInvestmentResults", () => {
  it("splits every year into interest and invested capital", () => {
    const results = calculateInvestmentResults({
      initialInvestment: 10000,
      annualInvestment: 1200,
      expectedReturn: 6,
      duration: 3,
    });

    // Worked out by hand: interest is 6% of the value at the start of the year,
    // the 1200 is added afterwards.
    const expected = [
      // year, interest, valueEndOfYear, totalInterest, investedCapital
      [1, 600, 11800, 600, 11200],
      [2, 708, 13708, 1308, 12400],
      [3, 822.48, 15730.48, 2130.48, 13600],
    ];

    expect(results).toHaveLength(3);
    expected.forEach(([year, interest, value, totalInterest, capital], i) => {
      expect(results[i].year).toBe(year);
      expect(results[i].interest).toBeCloseTo(interest, 2);
      expect(results[i].valueEndOfYear).toBeCloseTo(value, 2);
      expect(results[i].totalInterest).toBeCloseTo(totalInterest, 2);
      expect(results[i].investedCapital).toBeCloseTo(capital, 2);
    });
  });

  it("reports a loss as negative interest", () => {
    const [firstYear, secondYear] = calculateInvestmentResults({
      initialInvestment: 1000,
      annualInvestment: 100,
      expectedReturn: -10,
      duration: 2,
    });

    expect(firstYear.valueEndOfYear).toBeCloseTo(1000, 2);
    expect(firstYear.totalInterest).toBeCloseTo(-100, 2);
    expect(secondYear.valueEndOfYear).toBeCloseTo(1000, 2);
    expect(secondYear.totalInterest).toBeCloseTo(-200, 2);
    expect(secondYear.investedCapital).toBeCloseTo(1200, 2);
  });
});
