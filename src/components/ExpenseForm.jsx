import React, { useState } from 'react'

const categories = ['Food', 'Travel', 'Bills', 'Others']

const ExpenseForm = ({ addExpense }) => {
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [note, setNote] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!amount) return
    const expense = {
      id: Date.now(),
      amount: parseFloat(amount),
      category,
      note,
      date: new Date().toISOString(),
    }
    addExpense(expense)
    setAmount('')
    setNote('')
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-4 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border rounded p-2 w-full"
          required
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded p-2 w-full"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="border rounded p-2 w-full"
        />
        <button type="submit" className="bg-blue-500 text-white rounded p-2">
          Add
        </button>
      </div>
    </form>
  )
}

export default ExpenseForm
