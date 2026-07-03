function ChartLegend({ title, children }) {
  return (
    <div className="graph-meta">
      <p>{title}</p>
      <div className="graph-legend">{children}</div>
    </div>
  );
}

export default ChartLegend;
