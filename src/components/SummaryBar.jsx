
function SummaryBar ({expenses}) {
   const total = expenses.reduce((total, expense) => total + Number(expense.amount), 0)
   return (
    <div className="bg-gray-800 rounded-xl p-6 mb-6 text-center">
    <p className="text-gray-400 text-sm mb-1">Total Spent  </p>
    <p className="text-4xl font-bold text-emerald-400">৳{total}</p>
    </div>
   )
}

export default SummaryBar