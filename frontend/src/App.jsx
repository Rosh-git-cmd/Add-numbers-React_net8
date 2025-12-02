import { useState } from "react";

export default function App() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [result, setResult] = useState(null);

  const handleCalculate = async () => {
    const response = await fetch(`/api/add?a=${num1}&b=${num2}`);
    const data = await response.json();
    setResult(data.result);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "0 auto" }}>
      <h2>Add Two Numbers</h2>

      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(Number(e.target.value))}
        placeholder="Enter first number"
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(Number(e.target.value))}
        placeholder="Enter second number"
        style={{ display: "block", marginBottom: "10px", width: "100%" }}
      />

      <button onClick={handleCalculate} style={{ width: "100%", padding: "10px" }}>
        Result
      </button>

      {result !== null && (
        <input
          type="text"
          value={result}
          readOnly
          style={{ marginTop: "10px", width: "100%" }}
        />
      )}
    </div>
  );
}