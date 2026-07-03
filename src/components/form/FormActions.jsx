function FormActions({ onCalculate }) {
  return (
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
  );
}

export default FormActions;
