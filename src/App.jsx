import { useState, useEffect } from 'react'
import Form from './components/Form'
import ExpenseList from './components/ExpenseList'
import SummaryBar from './components/SummaryBar'

function App() {
  const [expense, setExpense] = useState([])

  const handleAddExpense = (newExpense) => {
    setExpense([...expense, newExpense])
  }
  useEffect(() => {
    if (expense.length > 0) {
    localStorage.setItem('expenses', JSON.stringify(expense))
  }
}, [expense])

useEffect(() => {
const saved = JSON.parse(localStorage.getItem('expenses'))
if (saved) {
  setExpense(saved)
}

}, [])  

  const handleDelete = (id) => {
    setExpense(expense.filter((e)=> {
      return e.id !== id
    }))
  }



  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-2xl mx-auto">
     <h1 className="text-3xl font-bold text-center mb-8 text-emerald-400"> Welcome to the Expense-Tracker App</h1>
     <Form onAdd = {handleAddExpense}/>
     <ExpenseList expenses={expense} onDelete={handleDelete}/>
     <SummaryBar expenses={expense}/>
     </div>
    </div>
  )
}

export default App
