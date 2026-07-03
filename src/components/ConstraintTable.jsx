function ConstraintTable({
  constraints,
  onConstraintChange,
  onAddConstraint,
  onRemoveConstraint,
}) {
  return (
    <section className="card">
      <div className="card-header">
        <div>
          <p className="card-title">Constraints</p>
          <p className="card-subtitle">
            Tambahkan pembatas untuk x1 dan x2 dengan nilai RHS yang diinginkan.
          </p>
        </div>
        <div className="hero-actions">
          <button className="ghost-btn" type="button" onClick={onAddConstraint}>
            + Tambah Kendala
          </button>
          <button
            className="ghost-btn"
            type="button"
            onClick={onRemoveConstraint}
          >
            - Hapus Kendala
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>a1 (x1)</th>
              <th>a2 (x2)</th>
              <th>Relasi</th>
              <th>b (RHS)</th>
            </tr>
          </thead>
          <tbody>
            {constraints.map((constraint, index) => (
              <tr key={index}>
                <td>
                  <input
                    type="text"
                    value={constraint.x1}
                    onChange={(event) =>
                      onConstraintChange(index, "x1", event.target.value)
                    }
                  />
                </td>
                <td>
                  <input
                    type="text"
                    value={constraint.x2}
                    onChange={(event) =>
                      onConstraintChange(index, "x2", event.target.value)
                    }
                  />
                </td>
                <td>
                  <input
                    type="text"
                    value={constraint.relation}
                    onChange={(event) =>
                      onConstraintChange(index, "relation", event.target.value)
                    }
                  />
                </td>
                <td>
                  <input
                    type="text"
                    value={constraint.rhs}
                    onChange={(event) =>
                      onConstraintChange(index, "rhs", event.target.value)
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ConstraintTable;
