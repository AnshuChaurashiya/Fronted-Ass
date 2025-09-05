'use client'

import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Button from './Buttons'

export default function ChartsSection() {
  // Mock data for charts
  const sipBusinessData = [
    { month: 'Mar', value: 1.6, lineValue: 120, greenLine: 90 },
    { month: 'Apr', value: 1.6, lineValue: 0, greenLine: 90 },
    { month: 'May', value: 1.6, lineValue: 0, greenLine: 90 },
    { month: 'Jun', value: 1.6, lineValue: 0, greenLine: 90 }
  ]

  const monthlyMISData = [
    { month: 'Apr', red: 0.30, green: 0.20, blue: 0.00 },
    { month: 'May', red: 0.25, green: 0.15, blue: -0.20 },
    { month: 'Jun', red: 0.40, green: 0.50, blue: 0.40 }
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Clients Bubble Chart */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-700">CLIENTS</h3>
          <Button className="flex">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download Report

          </Button>
          
        </div>
        
        {/* Bubble Chart Visualization */}
        <div className="relative h-48 flex items-center justify-center">
          <div className="relative">
            {/* Large red circle - Active */}
            <div className="w-32 h-32 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
              541
            </div>
            
            {/* Orange circle - Online */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
              60
            </div>
            
            {/* Red-brown circle - InActive */}
            <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-red-800 rounded-full flex items-center justify-center text-white font-bold text-lg">
              3824
            </div>
            
            {/* Green circle - New */}
            <div className="absolute top-8 -left-8 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
              2
            </div>
          </div>
        </div>
        
        {/* Legend */}
        <div className="flex flex-wrap gap-3 mt-4">
          {[
            { color: 'bg-orange-500', label: 'Online' },
            { color: 'bg-green-500', label: 'New' },
            { color: 'bg-red-500', label: 'Active' },
            { color: 'bg-red-800', label: 'InActive' }
          ].map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div className={`w-3 h-3 ${item.color} rounded-full`}></div>
              <span className="text-sm text-gray-600">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SIP Business Chart */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-700">SIP BUSINESS CHART</h3>
          <Button>View Report</Button>
        </div>
        
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={sipBusinessData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Bar yAxisId="left" dataKey="value" fill="#3B82F6" />
            <Line yAxisId="right" type="monotone" dataKey="lineValue" stroke="#EF4444" strokeWidth={2} />
            <Line yAxisId="right" type="monotone" dataKey="greenLine" stroke="#10B981" strokeWidth={2} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Monthly MIS Chart */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-700">MONTHLY MIS</h3>
          <Button>
            View Report
          </Button>
        </div>
        
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={monthlyMISData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="red" stackId="1" stroke="#EF4444" fill="#FEE2E2" />
            <Area type="monotone" dataKey="green" stackId="1" stroke="#10B981" fill="#D1FAE5" />
            <Area type="monotone" dataKey="blue" stackId="1" stroke="#3B82F6" fill="#DBEAFE" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
