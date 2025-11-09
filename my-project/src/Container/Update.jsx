import axios from "axios";
import { useState } from "react";

export function Update() {
    const [id, setId] = useState("");
    const [empNo, setNo] = useState("");
    const [empName, setName] = useState("");
    const [empSal, setSal] = useState("");

    async function updateHandler(e) {
        e.preventDefault();
        try {
            const response = await axios.put(`http://localhost:5000/api/employees/${id}`, {
                empNo: Number(empNo),
                empName,
                empSal: Number(empSal)
            });
            alert(response.data.message || "Employee updated successfully.");
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "An error occurred while updating the employee.");
        }
    }

   return (
  <div className="max-w-md mx-auto mt-14 p-6 shadow-2xl rounded-2xl bg-gray-200">
    <h2 className="text-2xl font-semibold mb-6 text-center text-gray-700">
      Update Record
    </h2>

    <form onSubmit={updateHandler} className="space-y-4">
      <input
        type="text"
        placeholder="Enter ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
        required
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />

      <input
        type="number"
        placeholder="Enter No"
        value={empNo}
        onChange={(e) => setNo(e.target.value)}
        required
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />

      <input
        type="text"
        placeholder="Enter Name"
        value={empName}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />

      <input
        type="number"
        placeholder="Enter Salary"
        value={empSal}
        onChange={(e) => setSal(e.target.value)}
        required
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none mt-6 "
      />

      <button
        type="submit"
        className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-100 hover:uppercase hover:text-gray-300 hover:bg-indigo-500"
      >
        Update Record
      </button>
    </form>
  </div>
);

}
