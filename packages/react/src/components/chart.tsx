export interface SparklineProps {
  values: number[];
  label?: string;
  height?: number;
}

export function Sparkline({ values, label = "Trend", height = 48 }: SparklineProps) {
  const width = 100;
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const step = values.length > 1 ? width / (values.length - 1) : width;
  const points = values.map((value, index) => {
    const x = index * step;
    const y = height - ((value - min) / span) * (height - 6) - 3;
    return [x, y] as const;
  });
  const line = points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `0,${height} ${line} ${width},${height}`;

  return (
    <svg
      className="uc-sparkline"
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      role="img"
      aria-label={label}
    >
      <polygon className="uc-sparkline__area" points={area} />
      <polyline className="uc-sparkline__line" points={line} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
