import "../styles/graph.css";

function Graph() {
  return (
    <section className="graph">
      <h2>Graph</h2>

      <label htmlFor="equation">Masukkan Persamaan</label>

      <input
        id="equation"
        name="equation"
        type="text"
        placeholder="Contoh: x² + 2x + 1"
      />

      <button className="graph-btn">
        Tampilkan Grafik
      </button>

      <div className="graph-area">
        Grafik akan muncul di sini.
      </div>
    </section>
  );
}

export default Graph;