function ObjectiveForm({
  objectiveType,
  objectiveExpression,
  onObjectiveTypeChange,
  onObjectiveExpressionChange,
  onCalculate,
  errors,
}) {
  return (
    <section className="card">
      <div className="card-header">
        <div>
          <p className="card-title">Objective Function</p>
          <p className="card-subtitle">
            Tetapkan fungsi tujuan Program Linear dalam format yang mudah
            dibaca.
          </p>
        </div>
        <div className="hero-actions">
          <button className="primary-btn" type="button">
            Simpan Draft
          </button>
        </div>
      </div>

      {errors.length > 0 && (
        <div className="error-box">
          <p>Perbaiki input berikut sebelum melanjutkan:</p>
          <ul>
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="form-grid">
        <div className="input-group">
          <label htmlFor="objective-type">Tipe Tujuan</label>
          <select
            id="objective-type"
            name="objectiveType"
            value={objectiveType}
            onChange={(event) => onObjectiveTypeChange(event.target.value)}
          >
            <option>Maximize</option>
            <option>Minimize</option>
          </select>
        </div>

        <div className="input-group">
          <label htmlFor="objective-expression">Fungsi Tujuan</label>
          <input
            id="objective-expression"
            type="text"
            placeholder="Contoh: 300x1 + 500x2"
            value={objectiveExpression}
            onChange={(event) =>
              onObjectiveExpressionChange(event.target.value)
            }
          />
        </div>
      </div>

      <div className="form-actions">
        <button className="secondary-btn" type="button">
          Reset
        </button>
        <button className="ghost-btn" type="button" onClick={onCalculate}>
          Hitung
        </button>
        <button className="primary-btn" type="button">
          Update Objective
        </button>
      </div>
    </section>
  );
}

export default ObjectiveForm;
