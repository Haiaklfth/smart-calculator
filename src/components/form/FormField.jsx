function FormField({ id, label, children }) {
  return (
    <div className="input-group">
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

export default FormField;
