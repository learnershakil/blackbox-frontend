import React from 'react';

interface DataPoint {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: DataPoint[];
  size?: number;
  strokeWidth?: number;
  showLabels?: boolean;
  showLegend?: boolean;
  className?: string;
}

const DonutChart: React.FC<DonutChartProps> = ({
  data,
  size = 200,
  strokeWidth = 20,
  showLabels = true,
  showLegend = true,
  className = ''
}) => {
  if (!data || data.length === 0) {
    return (
      <div className={`flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
        <p className="text-gray-500 text-sm">No data available</p>
      </div>
    );
  }

  const total = data.reduce((sum, item) => sum + item.value, 0);
  const center = size / 2;
  const radius = (size - strokeWidth) / 2;

  let cumulativePercentage = 0;

  const segments = data.map((item) => {
    const percentage = item.value / total;
    const startAngle = cumulativePercentage * 2 * Math.PI - Math.PI / 2;
    const endAngle = (cumulativePercentage + percentage) * 2 * Math.PI - Math.PI / 2;

    const x1 = center + radius * Math.cos(startAngle);
    const y1 = center + radius * Math.sin(startAngle);
    const x2 = center + radius * Math.cos(endAngle);
    const y2 = center + radius * Math.sin(endAngle);

    const largeArcFlag = percentage > 0.5 ? 1 : 0;

    const pathData = [
      `M ${center} ${center}`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      'Z'
    ].join(' ');

    cumulativePercentage += percentage;

    return {
      ...item,
      pathData,
      percentage: percentage * 100,
      startAngle,
      endAngle
    };
  });

  return (
    <div className={`flex ${showLegend ? 'items-start space-x-6' : 'justify-center'} ${className}`}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size}>
          {/* Background circle */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#F3F4F6"
            strokeWidth={strokeWidth}
          />

          {/* Segments */}
          {segments.map((segment, index) => (
            <g key={index}>
              <circle
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${segment.percentage * 2 * Math.PI * radius / 100} ${2 * Math.PI * radius}`}
                strokeDashoffset={-segments.slice(0, index).reduce((acc, s) => acc + s.percentage * 2 * Math.PI * radius / 100, 0)}
                transform={`rotate(-90 ${center} ${center})`}
                strokeLinecap="round"
              />

              {/* Labels */}
              {showLabels && segment.percentage > 5 && (
                <text
                  x={center + (radius - strokeWidth / 2) * Math.cos((segment.startAngle + segment.endAngle) / 2)}
                  y={center + (radius - strokeWidth / 2) * Math.sin((segment.startAngle + segment.endAngle) / 2)}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="text-xs font-medium fill-white"
                >
                  {Math.round(segment.percentage)}%
                </text>
              )}
            </g>
          ))}

          {/* Center text */}
          <text
            x={center}
            y={center - 8}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-lg font-bold fill-gray-900"
          >
            {total}
          </text>
          <text
            x={center}
            y={center + 12}
            textAnchor="middle"
            dominantBaseline="middle"
            className="text-xs fill-gray-600"
          >
            Total
          </text>
        </svg>
      </div>

      {/* Legend */}
      {showLegend && (
        <div className="flex flex-col space-y-2">
          {segments.map((segment, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: segment.color }}
              />
              <span className="text-sm text-gray-700">{segment.label}</span>
              <span className="text-sm font-medium text-gray-900">
                {segment.value} ({Math.round(segment.percentage)}%)
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export { DonutChart };