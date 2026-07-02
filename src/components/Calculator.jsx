import "../styles/calculator.css";

function Calculator() {
  return (
    <section className="calculator">
      <h2>Basic Calculator</h2>

      <label htmlFor="number1">Angka Pertama</label>
      <input
        id="number1"
        type="number"
        placeholder="Masukkan angka pertama"
      />

      <label htmlFor="number2">Angka Kedua</label>
      <input
        id="number2"
        type="number"
        placeholder="Masukkan angka kedua"
      />

      <div className="button-group">
        <button>+</button>
        <button>-</button>
        <button>x</button>
        <button>÷</button>
      </div>

      <button className="calculate-btn">
        Hitung
      </button>

      <h3>Hasil : </h3>
    </section>
  );
}

export default Calculator;