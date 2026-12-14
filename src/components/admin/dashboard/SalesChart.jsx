import React, { useMemo, useState } from "react";

const WIDTH = 760;
const HEIGHT = 240;
const PADDING = { top: 18, right: 16, bottom: 30, left: 52 };

const compact = (value) => {
  const number = Number(value) || 0;
  if (number >= 1e6) return `${(number / 1e6).toFixed(1)}M`;
  if (number >= 1e3) return `${Math.round(number / 1e3)}K`;
  return String(Math.round(number));
};

/**
 * Dependency-free area chart for daily revenue.
 * `series` is [{ label, value, orders }] — all values come from real orders.
 */
const SalesChart = ({ series = [], days = 30 }) => {
  const [hover, setHover] = useState(null);

  const max = useMemo(
    () => Math.max(...series.map((point) => Number(point.value) || 0), 1),
    [series],
  );

  const total = useMemo(
    () => series.reduce((sum, point) => sum + (Number(point.value) || 0), 0),
    [series],
  );

  const plotWidth = WIDTH - PADDING.left - PADDING.right;
  const plotHeight = HEIGHT - PADDING.top - PADDING.bottom;
  const step =
    series.length > 1 ? plotWidth / (series.length - 1) : plotWidth;

  const points = series.map((point, index) => {
    const x = PADDING.left + index * step;
    const y =
      PADDING.top +
      plotHeight -
      ((Number(point.value) || 0) / max) * plotHeight;
    return { ...point, x, y };
  });

  const line = points
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.x},${point.y}`)
    .join(" ");

  const area =
    points.length > 0
      ? `${line} L${points[points.length - 1].x},${PADDING.top + plotHeight} L${points[0].x},${PADDING.top + plotHeight} Z`
      : "";

  const gridLines = [0, 0.25, 0.5, 0.75, 1];
  const labelEvery = series.length > 20 ? 5 : series.length > 10 ? 3 : 1;

  if (series.length === 0) {
    return (
      <div className="grid h-[240px] place-items-center text-[12.5px] text-muted">
        Chart ke liye koi order data nahi mila.
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
            Last {days} days
          </p>
          <p className="mt-1 font-display text-[22px] leading-none text-ink">
            Rs. {new Intl.NumberFormat("en-PK").format(Math.round(total))}
          </p>
        </div>
        <p className="text-[11px] text-muted">
          Daily revenue · real orders only
        </p>
      </div>

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-[220px] w-full"
        role="img"
        aria-label="Daily revenue chart"
        onMouseLeave={() => setHover(null)}
      >
        <defs>
          <linearGradient id="admin-sales-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c05b45" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#c05b45" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {gridLines.map((ratio) => {
          const y = PADDING.top + plotHeight * ratio;
          return (
            <g key={ratio}>
              <line
                x1={PADDING.left}
                x2={WIDTH - PADDING.right}
                y1={y}
                y2={y}
                stroke="#eee7df"
                strokeWidth="1"
                strokeDasharray={ratio === 1 ? "0" : "3 4"}
              />
              <text
                x={PADDING.left - 8}
                y={y + 3.5}
                textAnchor="end"
                fontSize="9"
                fill="#8b8175"
              >
                {compact(max * (1 - ratio))}
              </text>
            </g>
          );
        })}

        {area && <path d={area} fill="url(#admin-sales-fill)" />}
        {line && (
          <path
            d={line}
            fill="none"
            stroke="#c05b45"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )}

        {points.map((point, index) => {
          const showLabel =
            index % labelEvery === 0 || index === points.length - 1;
          return (
            <g key={point.key || index}>
              {showLabel && (
                <text
                  x={point.x}
                  y={HEIGHT - 8}
                  textAnchor="middle"
                  fontSize="9"
                  fill="#8b8175"
                >
                  {point.label}
                </text>
              )}
              <circle
                cx={point.x}
                cy={point.y}
                r={hover === index ? 4 : 2.4}
                fill="#fff"
                stroke="#c05b45"
                strokeWidth="1.6"
              />
              <rect
                x={point.x - step / 2}
                y={PADDING.top}
                width={step}
                height={plotHeight}
                fill="transparent"
                onMouseEnter={() => setHover(index)}
              />
            </g>
          );
        })}

        {hover !== null && points[hover] && (
          <g pointerEvents="none">
            <line
              x1={points[hover].x}
              x2={points[hover].x}
              y1={PADDING.top}
              y2={PADDING.top + plotHeight}
              stroke="#c05b45"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <circle
              cx={points[hover].x}
              cy={points[hover].y}
              r="4"
              fill="#c05b45"
            />
          </g>
        )}
      </svg>

      <div className="mt-2 min-h-[20px] text-[11.5px] text-muted">
        {hover !== null && points[hover] ? (
          <span>
            <span className="font-semibold text-ink">{points[hover].label}</span>
            {" · "}Rs.{" "}
            {new Intl.NumberFormat("en-PK").format(
              Math.round(Number(points[hover].value) || 0),
            )}
            {" · "}
            {points[hover].orders} order{points[hover].orders === 1 ? "" : "s"}
          </span>
        ) : (
          <span>Chart par hover karein tafseel ke liye.</span>
        )}
      </div>
    </div>
  );
};

export default SalesChart;
