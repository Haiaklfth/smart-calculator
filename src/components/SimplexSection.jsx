import SimplexIteration from "./ResultPanel/SimplexIteration";

function SimplexSection({ simplexResult }) {
  const {
    iterations = [],
    solution = { x1: 0, x2: 0 },
    optimalValue: simplexOptimalValue = null,
  } = simplexResult || {};

  return (
    <section className="card simplex-card">
      <div className="card-header">
        <div>
          <p className="card-title">Simplex Iterations</p>
          <p className="card-subtitle">
            Jejak iterasi tabel Simplex dari data form.
          </p>
        </div>
      </div>

      <div className="result-list compact">
        <div className="result-item">
          <span>Solusi Simplex</span>
          <strong>
            ({solution.x1}, {solution.x2}) = {simplexOptimalValue}
          </strong>
        </div>
      </div>

      {iterations.map((iteration, index) => (
        <SimplexIteration key={index} index={index} iteration={iteration} />
      ))}
    </section>
  );
}

export default SimplexSection;
