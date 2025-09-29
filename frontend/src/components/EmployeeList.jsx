import React from 'react'

function EmployeeList({employees}) {
  return (
    <div className='mt-8 max-w-3xl mx-auto'>
      <h2 className="text-xl font-bold mb-4">Employee List</h2>
      <table className='table-auto w-full border'>
        <thead>
          <tr className="bg-gray-200">
                <th className="border p-2">Name</th>
            <th className="border p-2">Number</th>
            <th className="border p-2">Employee ID</th>
            <th className="border p-2">Department</th>
          </tr>
        </thead>
          <tbody>
             {employees.map((emp) => (
            <tr key={emp._id} className="text-center">
              <td className="border p-2">{emp.name}</td>
              <td className="border p-2">{emp.number}</td>
              <td className="border p-2">{emp.employeeId}</td>
              <td className="border p-2">{emp.department}</td>
                        </tr>
          ))}

          </tbody>
      </table>
      
    </div>
  )
}

export default EmployeeList
