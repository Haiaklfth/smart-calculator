export const isFilled = (value) =>
  typeof value === "string" && value.trim().length > 0;

export const buildDefaultConstraint = () => ({
  x1: "",
  x2: "",
  relation: "<=",
  rhs: "",
});

export const validateObjectiveExpression = (objectiveExpression) => {
  const errors = [];
  if (!isFilled(objectiveExpression)) {
    errors.push("Fungsi tujuan tidak boleh kosong.");
  }
  return errors;
};

export const validateConstraints = (constraints) => {
  const errors = [];

  constraints.forEach((constraint, index) => {
    const hasEmptyCoefficients =
      !isFilled(constraint.x1) ||
      !isFilled(constraint.x2) ||
      !isFilled(constraint.relation);
    const hasEmptyRhs = !isFilled(constraint.rhs);

    if (hasEmptyCoefficients) {
      errors.push(
        `Kendala ${index + 1} belum lengkap. Semua koefisien dan relasi harus diisi.`,
      );
    }

    if (hasEmptyRhs) {
      errors.push(`Nilai RHS untuk kendala ${index + 1} tidak boleh kosong.`);
    }
  });

  return errors;
};
