import {
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Scatter,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import "../styles/graph.css";

const chartColors = ["#2563eb", "#f97316", "#16a34a", "#8b5cf6", "#0ea5e9"];

const buildConstraintLine = (constraint, bounds) => {
  const { x1Intercept, x2Intercept, x1, x2, rhs } = constraint;
  const points = [];

  if (Number.isFinite(x1Intercept) && Number.isFinite(x2Intercept)) {
    points.push({ x: 0, y: x2Intercept });
    points.push({ x: x1Intercept, y: 0 });
    return points;
  }

  if (Number.isFinite(x1Intercept)) {
    points.push({ x: x1Intercept, y: 0 });
    points.push({ x: x1Intercept, y: bounds.maxY });
    return points;
  }

  if (Number.isFinite(x2Intercept)) {
    points.push({ x: 0, y: x2Intercept });
    points.push({ x: bounds.maxX, y: x2Intercept });
    return points;
  }

  if (Math.abs(x2) > 0) {
    const yAtMaxX = (rhs - x1 * bounds.maxX) / x2;
    points.push({ x: 0, y: rhs / x2 });
    points.push({ x: bounds.maxX, y: yAtMaxX });
  } else if (Math.abs(x1) > 0) {
    const xAtMaxY = (rhs - x2 * bounds.maxY) / x1;
    points.push({ x: xAtMaxY, y: 0 });
    points.push({ x: 0, y: bounds.maxY });
  }

  return points;
};

function GraphCanvas({ graphResult }) {
  const {
    constraints = [],
    axisIntercepts = [],
    feasiblePoints = [],
    optimalPoint = null,
    optimalValue = null,
  } = graphResult || {};

  const rawLines = axisIntercepts.map((constraint, index) => ({
    ...constraint,
    id: index + 1,
  }));

  const candidateXs = [0];
  const candidateYs = [0];

  axisIntercepts.forEach((constraint) => {
    if (Number.isFinite(constraint.x1Intercept)) {
      candidateXs.push(constraint.x1Intercept);
    }
    if (Number.isFinite(constraint.x2Intercept)) {
      candidateYs.push(constraint.x2Intercept);
    }
  });

  feasiblePoints.forEach((point) => {
    candidateXs.push(point.x1);
    candidateYs.push(point.x2);
  });

  if (optimalPoint) {
    candidateXs.push(optimalPoint.x1);
    candidateYs.push(optimalPoint.x2);
  }

  const maxX = Math.max(5, ...candidateXs.map((value) => Math.abs(value || 0)));
  const maxY = Math.max(5, ...candidateYs.map((value) => Math.abs(value || 0)));

  const chartBounds = { maxX, maxY };

  return (
    <section className="card graph-card">
      <div className="card-header">
        <div>
          <p className="card-title">Graph Preview</p>
          <p className="card-subtitle">
            Tampilan area solusi yang menggambarkan hubungan kendala dan tujuan.
          </p>
        </div>
      </div>

      <div className="graph-canvas graph-chart">
        <ResponsiveContainer width="100%" height={340}>
          <ComposedChart margin={{ top: 16, right: 24, bottom: 24, left: 24 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis
              type="number"
              dataKey="x"
              domain={[0, maxX]}
              tick={{ fill: "#64748b" }}
              label={{ value: "x1", position: "insideBottomRight", offset: -8 }}
            />
            <YAxis
              type="number"
              dataKey="y"
              domain={[0, maxY]}
              tick={{ fill: "#64748b" }}
              label={{
                value: "x2",
                angle: -90,
                position: "insideLeft",
                offset: 0,
              }}
            />
            <Tooltip
              cursor={{ stroke: "#94a3b8", strokeDasharray: "3 3" }}
              formatter={(value, name) => [value, name]}
            />
            <Legend verticalAlign="top" height={36} />

            {rawLines.map((constraint, index) => {
              const lineData = buildConstraintLine(constraint, chartBounds);
              return (
                <Line
                  key={`constraint-${index}`}
                  data={lineData}
                  type="linear"
                  dataKey="y"
                  name={`Kendala ${constraint.id}`}
                  stroke={chartColors[index % chartColors.length]}
                  strokeWidth={2}
                  dot={false}
                  activeDot={false}
                />
              );
            })}

            <Scatter
              name="Titik Feasible"
              data={feasiblePoints.map((point) => ({
                x: point.x1,
                y: point.x2,
              }))}
              fill="#2563eb"
            />
            {optimalPoint && (
              <Scatter
                name="Optimal"
                data={[{ x: optimalPoint.x1, y: optimalPoint.x2 }]}
                fill="#f59e0b"
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="graph-summary">
        <div>
          <p>Total titik feasible:</p>
          <strong>{feasiblePoints.length}</strong>
        </div>
        <div>
          <p>Nilai optimal:</p>
          <strong>
            {optimalPoint
              ? `${optimalValue} @ (x1=${optimalPoint.x1}, x2=${optimalPoint.x2})`
              : "Tidak ada solusi feasible"}
          </strong>
        </div>
      </div>
    </section>
  );
}

export default GraphCanvas;
