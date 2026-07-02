function graph() {
  return (
    <section>
      <h2>Graph</h2>

      <label htmlFor="equation">Masukan Persamaan</label>

      <br />
      <br />

      <input id="equation" type="text" placeholder="Contoh: x^2 + 2x + 1" />

      <br />
      <br />
      <button>Tampilkan Grafik</button>

      <br />
      <br />
      <p>Grafik akan muncul di sini.</p>
    </section>
  );
}

export default graph;
