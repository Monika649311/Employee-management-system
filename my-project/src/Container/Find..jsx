import axios from "axios";
import { useState } from "react";
function Find(){
    const [id, setId] = useState("");
    const [employee, setEmployee] = useState(null);
    async function getData(e){
        try{
            const response = await axios.get(`http://localhost:5000/api/employees/${id}`);
            setEmployee(response.data);
        }catch(err){
            setEmployee(null);
            alert("Employee not found: " + err); 
        }
    };

return (
  <div className="max-w-md mx-auto  mt-16 p-6 bg-gray-200 shadow-2xl rounded-xl">
    <h3 className="text-xl font-semibold text-gray-700 text-center mb-9">Find Record By ID</h3>

    <div className="mb-5">
      <input
        type="text"
        placeholder="Enter ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
        required
        className="w-full mb-7 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
      />

      <button
        onClick={getData}
        className="w-full bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 hover:uppercase hover:text-gray-300 hover:bg-indigo-800"
      >Find Data</button>
    </div>

    {employee && (
      <div className="mt-6 p-4 bg-gray-50 border rounded-lg">
        <h4 className="text-lg font-semibold text-gray-800 mb-2">
          Employee Details
        </h4>
        <hr className="mb-3" />
        <p className="text-gray-700">
          <span className="font-medium">Emp No : </span> {employee.empNo}
        </p>
        <p className="text-gray-700">
          <span className="font-medium">Emp Name : </span> {employee.empName}
        </p>
        <p className="text-gray-700">
          <span className="font-medium">Emp Salary : </span> ₹{employee.empSal}
        </p>
      </div>
    )}
  </div>
);


};

export default Find;