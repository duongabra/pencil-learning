'use client'

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'T1', value: 180 },
  { month: 'T2', value: 150 },
  { month: 'T3', value: 200 },
  { month: 'T4', value: 120 },
  { month: 'T5', value: 160 },
  { month: 'T6', value: 190 },
]

export default function ChartCard() {
  return (
    <div className="bg-paper paper-texture border-4 border-sepia rounded-lg p-6 flex flex-col gap-5 shadow-vintage-lg relative overflow-hidden">
      {/* Decorative corner */}
      <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-vintage-gold/30"></div>
      
      <h2 className="text-2xl font-display font-bold text-text-primary text-shadow-vintage relative z-10">Doanh Thu Theo Tháng</h2>

      <div className="w-full h-[250px] bg-background border-2 border-sepia/30 rounded-lg p-4 shadow-vintage relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis
              dataKey="month"
              axisLine={{ stroke: '#8B4513', strokeWidth: 2 }}
              tickLine={{ stroke: '#8B4513' }}
              tick={{ fill: '#5D4037', fontSize: 14, fontFamily: 'Cormorant Garamond' }}
            />
            <YAxis
              axisLine={{ stroke: '#8B4513', strokeWidth: 2 }}
              tickLine={{ stroke: '#8B4513' }}
              tick={{ fill: '#5D4037', fontSize: 14, fontFamily: 'Cormorant Garamond' }}
            />
            <Bar
              dataKey="value"
              fill="#8B4513"
              radius={[2, 2, 0, 0]}
              stroke="#654321"
              strokeWidth={1}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
