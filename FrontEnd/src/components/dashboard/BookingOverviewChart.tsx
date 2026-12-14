import React, { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ChartTimeFrame } from '../../types';
import { MOCK_CHART_DATA } from '../../data/mockData';
import { useTheme } from '../../context/ThemeContext';

export const BookingOverviewChart: React.FC = () => {
  const [chartTimeFrame, setChartTimeFrame] = useState<ChartTimeFrame>('hours');
  const { theme } = useTheme();

  const data = MOCK_CHART_DATA[chartTimeFrame];
  const axisColor = theme === 'dark' ? '#A6B0A1' : '#687363';
  const gridColor = theme === 'dark' ? '#343C32' : '#E1E6DD';
  const tooltipBg = theme === 'dark' ? '#292F27' : '#FFFFFF';
  const tooltipText = theme === 'dark' ? '#E8EDE5' : '#252B22';

  const tabs: { id: ChartTimeFrame; label: string }[] = [
    { id: 'hours', label: 'Hours' },
    { id: 'week', label: 'Week' },
    { id: 'month', label: 'Month' },
  ];

  return (
    <section className="bg-surface-card border border-line rounded-card p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm font-semibold text-content-primary">Booking Overview</h3>
          <p className="text-xs text-content-secondary">
            {chartTimeFrame === 'hours'
              ? 'Bookings across operating hours'
              : chartTimeFrame === 'week'
                ? 'Monday to Sunday booking volume'
                : 'Weekly breakdown for current month'}
          </p>
        </div>
        <div
          className="inline-flex p-0.5 rounded-input bg-surface-bg border border-line"
          role="tablist"
          aria-label="Booking chart timeframe"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={chartTimeFrame === tab.id}
              onClick={() => setChartTimeFrame(tab.id)}
              className={`px-2.5 py-1 text-xs font-medium rounded-[6px] transition-colors ${
                chartTimeFrame === tab.id
                  ? 'bg-brand text-white shadow-sm'
                  : 'text-content-secondary hover:text-content-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-56 sm:h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="saloniqSageFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9CAB84" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#9CAB84" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
            <XAxis
              dataKey="label"
              tick={{ fill: axisColor, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: axisColor, fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: tooltipBg,
                borderColor: gridColor,
                borderRadius: '8px',
                fontSize: '12px',
                color: tooltipText,
              }}
              itemStyle={{ color: '#9CAB84', fontWeight: 600 }}
              formatter={(value: number) => [`${value} bookings`, 'Bookings']}
            />
            <Area
              type="monotone"
              dataKey="bookings"
              stroke="#9CAB84"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#saloniqSageFill)"
              animationDuration={400}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};
