function ResultPanel({ submittedData, graphResult, simplexResult }) {
  const {
    objectiveType = "Maximize",
    objectiveExpression = "",
    constraints = [],
  } = submittedData;

  const {
    feasiblePoints = [],
    optimalPoint = null,
    optimalValue = null,
  } = graphResult || {};

  const {
    iterations = [],
    solution = { x1: 0, x2: 0 },
    optimalValue: simplexOptimalValue = null,
  } = simplexResult || {};

  return (
    <section className="card result-card">
      <div className="card-header">
        <div>
          <p className="card-title">Result Summary</p>
          <p className="card-subtitle">
            Ringkasan semua data yang dibaca dari form setelah tombol Hitung
            ditekan.
          </p>
        </div>
        <div className="hero-actions">
          <button className="ghost-btn" type="button">
            Export
          </button>
        </div>
      </div>

      <div className="metric-grid">
        <div className="metric-card">
          <p className="metric-title">Objective Type</p>
          <p className="metric-value">{objectiveType}</p>
        </div>
        <div className="metric-card">
          <p className="metric-title">Objective Expression</p>
          <p className="metric-value">{objectiveExpression || "Belum diisi"}</p>
        </div>
        <div className="metric-card">
          <p className="metric-title">Titik Feasible</p>
          <p className="metric-value">{feasiblePoints.length}</p>
        </div>
      </div>

      <div className="result-list">
        <div className="result-item">
          <span>Fungsi Tujuan</span>
          <strong>{objectiveExpression || "-"}</strong>
        </div>
        <div className="result-item">
          <span>Tipe Tujuan</span>
          <strong>{objectiveType}</strong>
        </div>
        {constraints.map((constraint, index) => (
          <div className="result-item" key={index}>
            <span>Kendala {index + 1}</span>
            <strong>
              {constraint.x1 || 0}x1 + {constraint.x2 || 0}x2{" "}
              {constraint.relation} {constraint.rhs || ""}
            </strong>
          </div>
        ))}
      </div>

      <div className="result-list">
        <div className="result-item">
          <span>Solusi Optimal</span>
          <strong>
            {optimalPoint
              ? `(${optimalPoint.x1}, ${optimalPoint.x2}) = ${optimalValue}`
              : "Tidak ada solusi feasible"}
          </strong>
        </div>
      </div>

      {feasiblePoints.length > 0 ? (
        <div className="result-list">
          {feasiblePoints.map((point, index) => (
            <div className="result-item" key={index}>
              <span>Titik {index + 1}</span>
              <strong>
                ({point.x1}, {point.x2}) = {point.value}
              </strong>
            </div>
          ))}
        </div>
      ) : (
        <div className="result-list">
          <div className="result-item">
            <span>Feasible Points</span>
            <strong>Tidak ditemukan</strong>
          </div>
        </div>
      )}
    </section>
  );
}

export default ResultPanel;
