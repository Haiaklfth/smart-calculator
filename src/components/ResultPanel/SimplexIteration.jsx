function SimplexIteration({ index, iteration }) {
  return (
    <div className="simplex-iteration">
      <h3>Iterasi {index + 1}</h3>
      <div className="result-list">
        <div className="result-item">
          <span>Basis</span>
          <strong>{iteration.basis.join(", ")}</strong>
        </div>
        <div className="result-item">
          <span>Pivot</span>
          <strong>
            {iteration.pivot
              ? `row ${iteration.pivot.row + 1}, col ${iteration.pivot.column + 1}`
              : "Optimal / tidak ada pivot"}
          </strong>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {iteration.variableNames.map((name, cellIndex) => (
                <th key={cellIndex}>{name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {iteration.tableau.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, colIndex) => (
                  <td key={colIndex}>{Number(cell.toFixed(4))}</td>
                ))}
              </tr>
            ))}
            <tr>
              {iteration.zRow.map((cell, cellIndex) => (
                <td key={cellIndex}>{Number(cell.toFixed(4))}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default SimplexIteration;
