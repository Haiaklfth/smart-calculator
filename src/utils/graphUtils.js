const EPSILON = 1e-8;

const parseObjectiveExpression = (expression) => {
  const result = { x1: 0, x2: 0 };
  if (!expression || typeof expression !== "string") {
    return result;
  }

  const regex = /([+-]?\s*\d*\.?\d*)\s*\*?\s*x([12])/gi;
  let match;

  while ((match = regex.exec(expression)) !== null) {
    let [_, rawCoef, variable] = match;
    rawCoef = rawCoef.replace(/\s+/g, "");

    if (!rawCoef || rawCoef === "+" || rawCoef === "-") {
      rawCoef = `${rawCoef === "-" ? "-1" : "1"}`;
    }

    const coefficient = Number(rawCoef);
    if (Number.isFinite(coefficient)) {
      if (variable === "1") {
        result.x1 += coefficient;
      } else {
        result.x2 += coefficient;
      }
    }
  }

  return result;
};

const toNumber = (value) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : NaN;
};

const parseConstraint = (constraint) => ({
  x1: toNumber(constraint.x1),
  x2: toNumber(constraint.x2),
  relation: String(constraint.relation || "<=").trim(),
  rhs: toNumber(constraint.rhs),
});

const computeIntercepts = (constraint) => {
  const x1Intercept =
    Math.abs(constraint.x1) > EPSILON ? constraint.rhs / constraint.x1 : null;
  const x2Intercept =
    Math.abs(constraint.x2) > EPSILON ? constraint.rhs / constraint.x2 : null;
  return {
    ...constraint,
    x1Intercept,
    x2Intercept,
  };
};

const solveIntersection = (a, b) => {
  const determinant = a.x1 * b.x2 - b.x1 * a.x2;
  if (Math.abs(determinant) < EPSILON) {
    return null;
  }

  const x1 = (a.rhs * b.x2 - b.rhs * a.x2) / determinant;
  const x2 = (b.rhs * a.x1 - a.rhs * b.x1) / determinant;
  return { x1, x2 };
};

const isPointFeasible = (point, constraints) => {
  if (point.x1 < -EPSILON || point.x2 < -EPSILON) {
    return false;
  }

  return constraints.every((constraint) => {
    const value = constraint.x1 * point.x1 + constraint.x2 * point.x2;
    if (constraint.relation === "<=") {
      return value <= constraint.rhs + EPSILON;
    }
    if (constraint.relation === ">=") {
      return value >= constraint.rhs - EPSILON;
    }
    if (constraint.relation === "=") {
      return Math.abs(value - constraint.rhs) <= EPSILON;
    }
    return value <= constraint.rhs + EPSILON;
  });
};

const normalizePoints = (points) => {
  const unique = [];

  points.forEach((point) => {
    if (point === null) {
      return;
    }
    const existing = unique.find(
      (item) =>
        Math.abs(item.x1 - point.x1) < EPSILON &&
        Math.abs(item.x2 - point.x2) < EPSILON,
    );
    if (!existing) {
      unique.push(point);
    }
  });

  return unique;
};

export const computeGraphSolution = (
  objectiveType,
  objectiveExpression,
  rawConstraints,
) => {
  const objective = parseObjectiveExpression(objectiveExpression);
  const constraints = rawConstraints
    .map(parseConstraint)
    .filter((constraint) => {
      return (
        Number.isFinite(constraint.x1) &&
        Number.isFinite(constraint.x2) &&
        Number.isFinite(constraint.rhs)
      );
    });

  const axisIntercepts = constraints.map((constraint, index) => ({
    index,
    ...computeIntercepts(constraint),
  }));

  const candidatePoints = [{ x1: 0, x2: 0 }];

  axisIntercepts.forEach((item) => {
    if (Number.isFinite(item.x1Intercept)) {
      candidatePoints.push({ x1: item.x1Intercept, x2: 0 });
    }
    if (Number.isFinite(item.x2Intercept)) {
      candidatePoints.push({ x1: 0, x2: item.x2Intercept });
    }
  });

  for (let i = 0; i < constraints.length; i += 1) {
    for (let j = i + 1; j < constraints.length; j += 1) {
      const intersection = solveIntersection(constraints[i], constraints[j]);
      if (intersection) {
        candidatePoints.push(intersection);
      }
    }
  }

  const uniqueCandidates = normalizePoints(candidatePoints);
  const feasiblePoints = uniqueCandidates
    .filter((point) => isPointFeasible(point, constraints))
    .map((point) => ({
      x1: Number(point.x1.toFixed(6)),
      x2: Number(point.x2.toFixed(6)),
      value: Number(
        (objective.x1 * point.x1 + objective.x2 * point.x2).toFixed(6),
      ),
    }));

  const sortedFeasiblePoints = feasiblePoints.sort((a, b) => {
    if (objectiveType === "Minimize") {
      return a.value - b.value;
    }
    return b.value - a.value;
  });

  const optimalPoint =
    sortedFeasiblePoints.length > 0 ? sortedFeasiblePoints[0] : null;

  const intersections = [];
  for (let i = 0; i < constraints.length; i += 1) {
    for (let j = i + 1; j < constraints.length; j += 1) {
      const intersection = solveIntersection(constraints[i], constraints[j]);
      if (intersection) {
        intersections.push({ pair: [i + 1, j + 1], point: intersection });
      }
    }
  }

  return {
    objective,
    constraints,
    axisIntercepts,
    intersections,
    feasiblePoints: sortedFeasiblePoints,
    optimalPoint,
    optimalValue: optimalPoint ? optimalPoint.value : null,
  };
};
