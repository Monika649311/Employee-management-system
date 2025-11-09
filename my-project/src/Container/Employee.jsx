import axios from 'axios';
import React, { useState } from 'react';

export function Employee() {
  const [empId, setEmpId] = useState('');
  const [empName, setEmpName] = useState('');
  const [empSal, setEmpSal] = useState('');
  const addHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/employees', {
        empNo: Number(empId),
        empName: empName.trim(),
        empSal: Number(empSal),
      });
      alert(response.data.message);
      setEmpId('');
      setEmpName('');
      setEmpSal('');
    } catch (err) {
      console.error(err);
      alert('Error: ' + (err.response?.data?.message || err.message));
    }
  };


 return (
  <div className="max-w-md mx-auto  mt-16 p-6 bg-gray-200 shadow-2xl rounded-xl">
    <h2 className="text-2xl font-semibold text-gray-700 text-center mb-6">
      Add Employee
    </h2>

    <form onSubmit={addHandler} className="space-y-4">
      <div>
        <input
          type="number"
          value={empId}
          onChange={(e) => setEmpId(e.target.value)}
          placeholder="Employee ID"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <div>
        <input
          type="text"
          value={empName}
          onChange={(e) => setEmpName(e.target.value)}
          placeholder="Employee Name"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <div>
        <input
          type="number"
          value={empSal}
          onChange={(e) => setEmpSal(e.target.value)}
          placeholder="Employee Salary"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-blue-700 text-white py-2 rounded-lg font-semibold transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 hover:uppercase hover:text-gray-300 hover:bg-indigo-800"
      >Add Employee</button>
    </form>
  </div>
);

}
