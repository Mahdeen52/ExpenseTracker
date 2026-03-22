import { v4 as uuidv4 } from 'uuid'
import { useState } from 'react'
function Form({onAdd}) {
const [name, setName] = useState('')
const [amount, setAmount] = useState('')
const [category, setCategory] = useState('')

const handleSubmit = () => {
    const infos = {
        id: uuidv4(),
        name : name,
        amount : amount,
        category : category
    }
    onAdd(infos)
    setName('')
    setAmount('')
    setCategory('')
}
    return(
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4 text-white">Add Expense</h2>
        <div className="flex flex-col gap-3">
    
        <input
        type = 'text'
        placeholder='name'
        value={name}
        onChange = {(e) => setName(e.target.value)}
        className="bg-gray-700 text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-emerald-400"/>
       
        <input
        type = 'text'
        placeholder='Amount'
        value={amount}
        onChange = {(e) => setAmount(e.target.value)}
        className="bg-gray-700 text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-emerald-400"
        /> 

        <input
        type = 'text'
        placeholder='Category'
        value={category}
        onChange = {(e) => setCategory(e.target.value)}
        className="bg-gray-700 text-white rounded-lg p-3 outline-none focus:ring-2 focus:ring-emerald-400"
        />  

        <button onClick = {handleSubmit}> Submit </button>
        </div>
        </div>
    )

}
export default Form



