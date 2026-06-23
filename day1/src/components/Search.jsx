import { useState } from "react"

const Search = () => {
    const users = [
    { id: 1, name: "Ravi" },
    { id: 2, name: "Priya" },
    { id: 3, name: "Arun" }
  ];

    const[input,setInput]=useState("");

    const filteredUser = users.filter((user)=>user.name.toLowerCase().includes(input.toLowerCase()));

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center">
        <div  className="bg-white shadow-xl rounded-2xl p-8 w-96">
            <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">Searching Process:</h1>

            <label className="block text-gray-700 font-medium mb-2">Search User:</label>
            <input type="text"
            value={input}
            placeholder="Search Here.."
            onChange={(e)=>setInput(e.target.value)}
            lassName="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500 mb-6"/>

            <ul className="space-y-3">
               {filteredUser.length > 0 ? (
  filteredUser.map((user) => (
    <li key={user.id}>
      {user.id} - {user.name}
    </li>
  ))
) : (
  <li>No User Found</li>
)}
            </ul>
        </div>
    </div>
  )
}

export default Search