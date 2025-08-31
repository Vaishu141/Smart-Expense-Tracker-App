import React from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts'

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042']

const ExpenseChart = ({ expenses }) => {
  const data = expenses.reduce((acc, curr) => {
    const found = acc.find((item) => item.name === curr.category)
    if (found) {
      found.value += curr.amount
    } else {
      acc.push({ name: curr.category, value: curr.amount })
    }
    return acc
  }, [])

  return (
    <div className="bg-white shadow-md rounded-lg p-4 mb-6">
      <h2 className="text-lg font-bold mb-4">Category-wise Spending</h2>
      {data.length === 0 ? (
        <p className="text-gray-500">No data to display.</p>
      ) : (
        <PieChart width={400} height={300}>
          <Pie
            data={data}
            cx={200}
            cy={150}
            labelLine={false}
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      )}
    </div>
  )
}

export default ExpenseChart
