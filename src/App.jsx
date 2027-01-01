import { useState } from "react";
import Header from "./Header.jsx";
import Input from "./Input";
import Results from "./Results";
import { getInputError, parseUserInput } from "./util/validation.js";

function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1200,
    expectedReturn: 6,
    duration: 10,
  });

  const investment = parseUserInput(userInput);
  const errorMessage = getInputError(investment);

  function handleChange(inputIdentifer, newValue) {
    setUserInput((prevUserInput) => {
      return {
        ...prevUserInput,
        [inputIdentifer]: newValue,
      };
    });
  }

  return (
    <>
      <Header />
      <Input userInput={userInput} onChange={handleChange} />
      {errorMessage && (
        <p className="center" role="alert">
          {errorMessage}
        </p>
      )}
      {!errorMessage && <Results input={investment} />}
    </>
  );
}

export default App;
