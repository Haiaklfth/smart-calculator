function ResultSummary({
  objectiveType,
  objectiveExpression,
  feasiblePointsLength,
}) {
  return (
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
        <p className="metric-value">{feasiblePointsLength}</p>
      </div>
    </div>
  );
}

export default ResultSummary;
