import { formatter } from "./investment.js";

// The limits keep the table at a readable length and the results finite
const MAX_AMOUNT = 1_000_000_000;
const MIN_RETURN = -100; // a year cannot lose more than everything
const MAX_RETURN = 1000;
const MAX_DURATION = 100;

// Number("") is 0, so an empty field would silently count as zero
function toNumber(value) {
  return value === "" ? NaN : Number(value);
}

// Turns the text from the input fields into the numbers needed for the calculation
export function parseUserInput(userInput) {
  return {
    initialInvestment: toNumber(userInput.initialInvestment),
    annualInvestment: toNumber(userInput.annualInvestment),
    expectedReturn: toNumber(userInput.expectedReturn),
    duration: toNumber(userInput.duration),
  };
}

// Every comparison with NaN is false, so this rejects missing numbers as well
function isBetween(value, min, max) {
  return value >= min && value <= max;
}

// Returns the message for the first invalid value, or null if all values are valid
export function getInputError({
  initialInvestment,
  annualInvestment,
  expectedReturn,
  duration,
}) {
  const amountRange = `$0 to ${formatter.format(MAX_AMOUNT)}`;

  if (!isBetween(initialInvestment, 0, MAX_AMOUNT)) {
    return `Please enter a valid initial investment (${amountRange})`;
  }
  if (!isBetween(annualInvestment, 0, MAX_AMOUNT)) {
    return `Please enter a valid annual investment (${amountRange})`;
  }
  if (!isBetween(expectedReturn, MIN_RETURN, MAX_RETURN)) {
    return `Please enter a valid expected return (${MIN_RETURN}% to ${MAX_RETURN}%)`;
  }
  if (!Number.isInteger(duration) || !isBetween(duration, 1, MAX_DURATION)) {
    return `Please enter a valid duration (whole years from 1 to ${MAX_DURATION})`;
  }
  return null;
}
