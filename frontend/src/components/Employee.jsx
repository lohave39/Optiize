import React, { useState } from 'react'
import api from '../services/api'

function Employee({onEmployyeAdded}) {
   const [form,setForm]=useState({
    name:"",
     number: "",
    employeeId: "",
    department: ""
   })
   const [loading,setLoading]=useState(false);
  const [error, setError] = useState("");

  const handleChange=(e)=>{
    setForm({...form,[e.target.name]:e.target.value})
  }

  const handleSubmit=async(e)=>{
    e.preventDefault()
    setError("");
        setLoading(true);
      try {
        const res=  await api.post("http://localhost:5000/api/emp",form);
        onEmployyeAdded(res.data);
         setForm({ name: "", number: "", employeeId: "", department: "" })
        
      } catch (error) {
          setError(error.response?.data?.message || "Something went wrong");
        
      }
      finally {
      setLoading(false);
    }

  }

  return (
    <form onSubmit={handleSubmit} className='bg-white shadow-md rounded p-6 max-w-md mx-auto'>
        <h2 className="text-xl font-bold mb-4">Add Employee</h2>
          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

          <input
        className="border p-2 w-full mb-3"
        placeholder="Name"
        name="name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        className="border p-2 w-full mb-3"
        placeholder="Number"
        name="number"
        value={form.number}
        onChange={handleChange}
      />
      <input
        className="border p-2 w-full mb-3"
        placeholder="Employee ID"
        name="employeeId"
        value={form.employeeId}
        onChange={handleChange}
      />
      <input
        className="border p-2 w-full mb-3"
        placeholder="Department"
        name="department"
        value={form.department}
        onChange={handleChange}
      />

  <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
        disabled={loading}
      >
        {loading ? "Saving..." : "Add Employee"}
      </button>
    </form>
  )
}

export default Employee
