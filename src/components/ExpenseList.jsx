import ExpenseRow from "./ExpenseRow"


function ExpenseList ({expenses, onDelete}) {
    return (
  <div className="bg-gray-800 rounded-xl p-6">
    <h2 className="text-xl font-semibold mb-4 text-white">Expenses</h2>
    {expenses.map((expense) => (
      <ExpenseRow key={expense.id} expense={expense} onDelete={onDelete}/>
    ))}
  </div>
)
}

export default ExpenseList