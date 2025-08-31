import React from 'react'

const ExpenseList = ({ expenses, deleteExpense }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-lg font-bold mb-4">Expenses</h2>
      {expenses.length === 0 ? (
        <p className="text-gray-500">No expenses yet.</p>
      ) : (
        <ul className="space-y-2">
          {expenses.map((expense) => (
            <li key={expense.id} className="flex justify-between items-center border-b py-2">
              <span>
                ₹{expense.amount} - {expense.category} ({expense.note})
              </span>
              <button
                onClick={() => deleteExpense(expense.id)}
                className="text-red-500 hover:underline"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ExpenseList
