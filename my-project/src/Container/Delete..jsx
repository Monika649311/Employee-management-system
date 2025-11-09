import axios from "axios";
import { useState } from "react";

export function Delete() {
  const [id, setId] = useState("");

  async function deleteData(e) {
    e.preventDefault();
    try {
      const response = await axios.delete(`http://localhost:5000/api/employees/${id}`);
      alert(response.data.message);
      setId("");
    } catch (err) {
      alert("Record Not Found: " + err.response?.data?.message || err.message);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-16 p-6 bg-gray-200 shadow-2xl rounded-xl">
      <h3 className="text-xl font-semibold text-gray-700 text-center mb-9 mt-3">Delete Record By ID</h3>
      <form onSubmit={deleteData} className="space-y-4">
        <input
          type="text"
          placeholder="Enter Employee ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
          required
          className="w-full mb-4 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-400 focus:outline-none"
        />

        <button
          type="submit"
          className="w-full bg-red-700 text-white py-3  rounded-lg font-semibold transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 hover:uppercase hover:text-gray-300 hover:bg-red-800"
        >Remove Data</button>
      </form>
    </div>
  );
}

export default Delete;
