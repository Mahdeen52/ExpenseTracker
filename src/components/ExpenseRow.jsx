

function ExpenseRow ({expense,onDelete }) {
   return (
  <div className="flex items-center justify-between bg-gray-700 rounded-xl p-4 mb-3">
    <div>
      <p className="font-semibold text-white">{expense.name}</p>
      <p className="text-sm text-gray-400">{expense.category}</p>
    </div>
    <div className="flex items-center gap-4">
      <p className="text-emerald-400 font-bold">৳{expense.amount}</p>
      <button
        onClick={() => onDelete(expense.id)}
        className="text-red-400 hover:text-red-300 text-sm transition-colors"
      >
        Delete
      </button>
    </div>
  </div>
)
}

export default ExpenseRow