function ErrorList({ errors }) {
  if (!errors.length) {
    return null;
  }

  return (
    <div className="error-box">
      <p>Perbaiki input berikut sebelum melanjutkan:</p>
      <ul>
        {errors.map((error, index) => (
          <li key={index}>{error}</li>
        ))}
      </ul>
    </div>
  );
}

export default ErrorList;
