# Investment Calculator

A small React app that shows how an investment could grow year by year.

![Calculator with the default values and the yearly results](./screenshots/desktop-view.png)

## Features

- Inputs for the initial investment, the annual investment, the expected return and the duration
- A table with the value, the interest of the year, the total interest and the invested capital for every year
- The table updates while you type
- A message instead of the table when a value is missing or out of range
- A negative return can be entered to see a loss

## How it is calculated

Every year works the same way:

1. The interest is the value at the start of the year multiplied by the expected return.
2. The interest and the annual investment are added at the end of the year.

With the default values (10,000 initial, 1,200 per year, 6%) the first year earns 600 interest and ends at 11,800.

| Input              | Allowed values                   |
| ------------------ | -------------------------------- |
| Initial investment | $0 to $1,000,000,000             |
| Annual investment  | $0 to $1,000,000,000             |
| Expected return    | -100% to 1000% per year          |
| Duration           | 1 to 100 years, whole years only |

## Getting started

Use [Node.js](https://nodejs.org/) 24, the version used for development and CI.

```bash
git clone https://github.com/Haseeb-Akram928/Investment-Calculator.git
cd Investment-Calculator
npm install
npm run dev
```

Then open the address that Vite prints in the terminal.

## Scripts

| Command           | What it does                               |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Starts the development server              |
| `npm run build`   | Creates the production build in `dist`     |
| `npm run preview` | Serves the production build locally        |
| `npm run lint`    | Checks the code with ESLint                |
| `npm test`        | Runs the tests with Vitest                 |

## Project structure

```text
src/
├── App.jsx               state, validation message and layout
├── Header.jsx            logo and title
├── Input.jsx             the four input fields
├── Results.jsx           the result table
├── index.css             all styles
├── index.jsx             entry point
├── assets/               logo
└── util/
    ├── investment.js     the calculation and the currency formatter
    └── validation.js     the limits and messages for the inputs
```

The tests are next to the files they cover (`*.test.js` and `*.test.jsx`).

## Limitations

- The results are estimates. They assume the same return every year, compounded once a year, and ignore taxes, fees and inflation.
- Amounts are shown in US dollars and rounded to whole dollars.
- This project is for learning and is not financial advice.
