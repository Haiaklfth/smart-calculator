import { useState } from "react";
import "../styles/calculator.css";

function Calculator() {
  const [number1, setNumber1] = useState("");
  const [number2, setNumber2] = useState("");
  const [result, setResult] = useState("");
  const [operation, setOperation] = useState("+");

  function calculate() {
    const num1 = Number(number1);
    const num2 = Number(number2);

    let hasil;

    switch (operation) {
      case "+":
        hasil = num1 + num2;
        break;

      case "-":
        hasil = num1 - num2;
        break;

      case "x":
        hasil = num1 * num2;
        break;

      case "÷":
        if (num2 === 0) {
          hasil = "Tidak bisa dibagi 0";
        } else {
          hasil = num1 / num2;
        }
        break;

      default:
        hasil = "Operasi tidak valid";
    }

    setResult(hasil);
  }

  return (
    <section className="calculator">
      <h2>Basic Calculator</h2>

      <label htmlFor="number1">Angka Pertama</label>
      <input
        id="number1"
        name="number1"
        type="number"
        placeholder="Masukkan angka pertama"
        value={number1}
        onChange={(e) => setNumber1(e.target.value)}
      />

      <label htmlFor="number2">Angka Kedua</label>
      <input
        id="number2"
        name="number2"
        type="number"
        placeholder="Masukkan angka kedua"
        value={number2}
        onChange={(e) => setNumber2(e.target.value)}
      />

      <div className="button-group">
        <button
          className={operation === "+" ? "active" : ""}
          onClick={() => setOperation("+")}
        >
          +
        </button>
        <button
          className={operation === "-" ? "active" : ""}
          onClick={() => setOperation("-")}
        >
          -
        </button>
        <button
          className={operation === "x" ? "active" : ""}
          onClick={() => setOperation("x")}
        >
          ×
        </button>
        <button
          className={operation === "÷" ? "active" : ""}
          onClick={() => setOperation("÷")}
        >
          ÷
        </button>
      </div>

      <button
        className="calculate-btn"
        onClick={calculate}
      >
        Hitung
      </button>

      <p className="result">
        Hasil : <strong>{result}</strong>
      </p>
    </section>
  );
}

export default Calculator;