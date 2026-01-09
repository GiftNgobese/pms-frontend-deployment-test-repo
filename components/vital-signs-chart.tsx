'use client';

import { useState } from 'react';
import { VitalSigns, VitalSignsTrend } from '@/lib/types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Activity } from 'lucide-react';

interface VitalSignsChartProps {
  vitalSigns: VitalSigns[];
}

type ChartType = 'temperature' | 'bloodPressure' | 'pulse' | 'respiratory' | 'oxygen' | 'weight' | 'bmi';

export default function VitalSignsChart({ vitalSigns }: VitalSignsChartProps) {
  const [selectedChart, setSelectedChart] = useState<ChartType>('bloodPressure');

  // Transform vital signs data into chart-friendly format
  const chartData: VitalSignsTrend[] = vitalSigns
    .sort((a, b) => new Date(a.date + ' ' + a.time).getTime() - new Date(b.date + ' ' + b.time).getTime())
    .map(vs => ({
      date: new Date(vs.date).toLocaleDateString('en-ZA', { month: 'short', day: 'numeric' }),
      temperature: vs.temperature?.value,
      systolic: vs.bloodPressure?.systolic,
      diastolic: vs.bloodPressure?.diastolic,
      pulse: vs.pulse?.rate,
      respiratoryRate: vs.respiratoryRate,
      oxygenSaturation: vs.oxygenSaturation?.value,
      weight: vs.weight?.value,
      bmi: vs.bmi
    }));

  const chartConfigs: Record<ChartType, {
    title: string;
    lines: { dataKey: string; name: string; color: string; unit?: string }[];
    yAxisDomain?: [number, number] | ['auto', 'auto'];
  }> = {
    temperature: {
      title: 'Temperature Trend',
      lines: [{ dataKey: 'temperature', name: 'Temperature', color: '#ef4444', unit: '°C' }],
      yAxisDomain: [35, 42]
    },
    bloodPressure: {
      title: 'Blood Pressure Trend',
      lines: [
        { dataKey: 'systolic', name: 'Systolic', color: '#dc2626', unit: 'mmHg' },
        { dataKey: 'diastolic', name: 'Diastolic', color: '#2563eb', unit: 'mmHg' }
      ],
      yAxisDomain: [40, 180]
    },
    pulse: {
      title: 'Heart Rate Trend',
      lines: [{ dataKey: 'pulse', name: 'Pulse', color: '#ec4899', unit: 'bpm' }],
      yAxisDomain: [40, 120]
    },
    respiratory: {
      title: 'Respiratory Rate Trend',
      lines: [{ dataKey: 'respiratoryRate', name: 'Respiratory Rate', color: '#14b8a6', unit: '/min' }],
      yAxisDomain: [10, 30]
    },
    oxygen: {
      title: 'Oxygen Saturation Trend',
      lines: [{ dataKey: 'oxygenSaturation', name: 'SpO2', color: '#8b5cf6', unit: '%' }],
      yAxisDomain: [85, 100]
    },
    weight: {
      title: 'Weight Trend',
      lines: [{ dataKey: 'weight', name: 'Weight', color: '#f59e0b', unit: 'kg' }],
      yAxisDomain: ['auto', 'auto']
    },
    bmi: {
      title: 'BMI Trend',
      lines: [{ dataKey: 'bmi', name: 'BMI', color: '#10b981', unit: '' }],
      yAxisDomain: [15, 40]
    }
  };

  const currentConfig = chartConfigs[selectedChart];

  // Check if we have data for the selected chart
  const hasData = chartData.some(d => 
    currentConfig.lines.some(line => d[line.dataKey as keyof VitalSignsTrend] !== undefined)
  );

  if (vitalSigns.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
        <Activity className="h-12 w-12 text-gray-400 mx-auto mb-3" />
        <p className="text-gray-600 font-medium">No Vital Signs Data Available</p>
        <p className="text-sm text-gray-500 mt-1">Record vital signs to see trends and charts</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Chart Type Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <TrendingUp className="h-5 w-5 text-[#2c5f6f] flex-shrink-0" />
        <div className="flex gap-2">
          {Object.entries(chartConfigs).map(([key, config]) => (
            <button
              key={key}
              onClick={() => setSelectedChart(key as ChartType)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                selectedChart === key
                  ? 'bg-[#2c5f6f] text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {config.title.replace(' Trend', '')}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Container */}
      <div className="bg-white border rounded-lg p-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4">{currentConfig.title}</h4>
        
        {hasData ? (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="date" 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                domain={currentConfig.yAxisDomain}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '8px 12px'
                }}
                labelStyle={{ color: '#374151', fontWeight: 600 }}
              />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="line"
              />
              {currentConfig.lines.map(line => (
                <Line
                  key={line.dataKey}
                  type="monotone"
                  dataKey={line.dataKey}
                  name={`${line.name}${line.unit ? ` (${line.unit})` : ''}`}
                  stroke={line.color}
                  strokeWidth={2}
                  dot={{ fill: line.color, r: 4 }}
                  activeDot={{ r: 6 }}
                  connectNulls
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No data available for {currentConfig.title.toLowerCase()}</p>
            <p className="text-sm text-gray-500 mt-1">Record this vital sign to see the trend</p>
          </div>
        )}
      </div>

      {/* Latest Reading Summary */}
      {vitalSigns.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {vitalSigns[vitalSigns.length - 1]?.temperature && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-xs text-red-700 font-medium">Temperature</p>
              <p className="text-lg font-bold text-red-900">{vitalSigns[vitalSigns.length - 1]?.temperature?.value ?? ''}°C</p>
            </div>
          )}
          {vitalSigns[vitalSigns.length - 1]?.bloodPressure && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-xs text-blue-700 font-medium">Blood Pressure</p>
              <p className="text-lg font-bold text-blue-900">
                {vitalSigns[vitalSigns.length - 1]?.bloodPressure?.systolic ?? ''}/
                {vitalSigns[vitalSigns.length - 1]?.bloodPressure?.diastolic ?? ''}
              </p>
            </div>
          )}
          {vitalSigns[vitalSigns.length - 1]?.pulse && (
            <div className="bg-pink-50 border border-pink-200 rounded-lg p-3">
              <p className="text-xs text-pink-700 font-medium">Heart Rate</p>
              <p className="text-lg font-bold text-pink-900">{vitalSigns[vitalSigns.length - 1]?.pulse?.rate ?? ''} bpm</p>
            </div>
          )}
          {vitalSigns[vitalSigns.length - 1]?.oxygenSaturation && (
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
              <p className="text-xs text-purple-700 font-medium">SpO2</p>
              <p className="text-lg font-bold text-purple-900">{vitalSigns[vitalSigns.length - 1]?.oxygenSaturation?.value ?? ''}%</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}