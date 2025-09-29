import React, { useEffect, useState } from 'react'
import api from './services/api'
import Employee from './components/Employee';
import EmployeeList from './components/EmployeeList';

function App() {
  const [employees, setEmployees] = useState([]);
  const fetchApi=async()=>{
    const res=await api.get("/")

    setEmployees(res.data)
  }
  useEffect(()=>{
    fetchApi()
  },[])

    const handleNewEmployee = (employee) => {
    setEmployees([employee, ...employees]);
  };

  return (
    <div className='p-8 bg-gray-200 min-h-screen'>
        <h1 className="text-3xl font-bold text-center mb-6">Employee Management</h1>
        <Employee onEmployyeAdded={handleNewEmployee}/>
        <EmployeeList employees={employees}/>
      
    </div>
  )
}

export default App
