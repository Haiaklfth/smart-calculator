const EPSILON = 1e-8;

const toNumber = (value) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : NaN;
};

const parseObjective = (expression) => {
  const coefficients = { x1: 0, x2: 0 };
  const regex = /([+-]?\s*\d*\.?\d*)\s*\*?\s*x([12])/gi;
  let match;

  while ((match = regex.exec(expression)) !== null) {
    let [_, rawCoef, variable] = match;
    rawCoef = rawCoef.replace(/\s+/g, "");
    if (!rawCoef || rawCoef === "+" || rawCoef === "-") {
      rawCoef = `${rawCoef === "-" ? "-1" : "1"}`;
    }
    const value = toNumber(rawCoef);
    if (!Number.isNaN(value)) {
      if (variable === "1") coefficients.x1 += value;
      if (variable === "2") coefficients.x2 += value;
    }
  }

  return coefficients;
};

const evaluateObjective = (expression, point) => {
  const coefficients = parseObjective(expression);
  return coefficients.x1 * point.x1 + coefficients.x2 * point.x2;
};

const parseConstraints = (rawConstraints) =>
  rawConstraints.map((constraint) => ({
    x1: toNumber(constraint.x1),
    x2: toNumber(constraint.x2),
    relation: String(constraint.relation || "<=").trim(),
    rhs: toNumber(constraint.rhs),
  }));

const standardizeConstraint = (constraint) => {
  if (constraint.relation === ">=") {
    return {
      x1: -constraint.x1,
      x2: -constraint.x2,
      relation: "<=",
      rhs: -constraint.rhs,
    };
  }

  if (constraint.relation === "=") {
    return {
      x1: constraint.x1,
      x2: constraint.x2,
      relation: "<=",
      rhs: constraint.rhs,
    };
  }

  return constraint;
};

const buildInitialTableau = (
  objectiveType,
  objectiveExpression,
  constraints,
) => {
  const objective = parseObjective(objectiveExpression);
  const slackCount = constraints.length;
  const tableau = [];
  const basis = [];

  constraints.forEach((constraint, index) => {
    const row = [constraint.x1, constraint.x2];
    const slackVariables = Array.from(
      { length: slackCount },
      (_, slackIndex) => (slackIndex === index ? 1 : 0),
    );
    basis.push(`s${index + 1}`);
    row.push(...slackVariables, constraint.rhs);
    tableau.push(row);
  });

  const zRow = [
    -objective.x1,
    -objective.x2,
    ...new Array(slackCount).fill(0),
    0,
  ];
  const variableNames = [
    "x1",
    "x2",
    ...Array.from({ length: slackCount }, (_, index) => `s${index + 1}`),
    "RHS",
  ];

  return { tableau, zRow, basis, variableNames };
};

const findPivotColumn = (zRow) => {
  let minValue = 0;
  let pivotColumn = -1;
  zRow.slice(0, -1).forEach((value, index) => {
    if (value < minValue) {
      minValue = value;
      pivotColumn = index;
    }
  });
  return pivotColumn;
};

const findPivotRow = (tableau, pivotColumn) => {
  let pivotRow = -1;
  let minRatio = Infinity;
  tableau.forEach((row, index) => {
    const rhs = row[row.length - 1];
    const cell = row[pivotColumn];
    if (cell > EPSILON && rhs >= 0) {
      const ratio = rhs / cell;
      if (ratio < minRatio) {
        minRatio = ratio;
        pivotRow = index;
      }
    }
  });
  return pivotRow;
};

const pivotTableau = (tableau, zRow, pivotRow, pivotColumn) => {
  const pivotValue = tableau[pivotRow][pivotColumn];

  const newTableau = tableau.map((row, rowIndex) => {
    if (rowIndex === pivotRow) {
      return row.map((value) => value / pivotValue);
    }
    return row.map(
      (value, colIndex) =>
        value - (row[pivotColumn] * tableau[pivotRow][colIndex]) / pivotValue,
    );
  });

  const newZ = zRow.map(
    (value, colIndex) =>
      value - (zRow[pivotColumn] * tableau[pivotRow][colIndex]) / pivotValue,
  );

  return { newTableau, newZ };
};

const buildIterationSummary = (
  variableNames,
  basis,
  tableau,
  zRow,
  pivotRow,
  pivotColumn,
) => ({
  basis: [...basis],
  pivot:
    pivotRow >= 0 && pivotColumn >= 0
      ? { row: pivotRow, column: pivotColumn }
      : null,
  tableau: tableau.map((row) => [...row]),
  zRow: [...zRow],
  variableNames: [...variableNames],
});

export const computeSimplex = (
  objectiveType,
  objectiveExpression,
  rawConstraints,
) => {
  const constraints = parseConstraints(rawConstraints)
    .map(standardizeConstraint)
    .filter(
      (constraint) =>
        !Number.isNaN(constraint.x1) &&
        !Number.isNaN(constraint.x2) &&
        !Number.isNaN(constraint.rhs),
    );

  const { tableau, zRow, basis, variableNames } = buildInitialTableau(
    objectiveType,
    objectiveExpression,
    constraints,
  );

  const iterations = [];
  let currentTableau = tableau;
  let currentZ = zRow;
  let currentBasis = [...basis];

  for (let iteration = 0; iteration < 10; iteration += 1) {
    const pivotColumn = findPivotColumn(currentZ);
    if (pivotColumn < 0) {
      iterations.push(
        buildIterationSummary(
          variableNames,
          currentBasis,
          currentTableau,
          currentZ,
          -1,
          -1,
        ),
      );
      break;
    }

    const pivotRow = findPivotRow(currentTableau, pivotColumn);
    if (pivotRow < 0) {
      iterations.push(
        buildIterationSummary(
          variableNames,
          currentBasis,
          currentTableau,
          currentZ,
          pivotRow,
          pivotColumn,
        ),
      );
      break;
    }

    iterations.push(
      buildIterationSummary(
        variableNames,
        currentBasis,
        currentTableau,
        currentZ,
        pivotRow,
        pivotColumn,
      ),
    );
    currentBasis[pivotRow] = variableNames[pivotColumn];

    const { newTableau, newZ } = pivotTableau(
      currentTableau,
      currentZ,
      pivotRow,
      pivotColumn,
    );
    currentTableau = newTableau;
    currentZ = newZ;
  }

  const solution = { x1: 0, x2: 0 };
  currentBasis.forEach((variable, rowIndex) => {
    if (variable === "x1") solution.x1 = currentTableau[rowIndex][0];
    if (variable === "x2") solution.x2 = currentTableau[rowIndex][1];
  });

  const actualObjectiveValue = evaluateObjective(objectiveExpression, solution);

  return {
    objectiveType,
    objectiveExpression,
    constraints,
    iterations,
    solution,
    optimalValue: actualObjectiveValue,
  };
};
