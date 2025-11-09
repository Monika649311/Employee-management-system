import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Delete } from "./Container/Delete..jsx";
import Find from "./Container/Find..jsx";
import { Update } from "./Container/Update";
import { Employee } from "./Container/Employee";
import Header from "./Container/Header.jsx";
function App() {
  return (
    <Router>
      <div >
        <Header />
        <nav className="text-3xl font-bold text-center text-black py-5 mt-5 uppercase">
          <Link to ="/" className="px-8 hover:text-blue-400">Employee</Link>
          <Link to="/find" className="px-8 hover:text-blue-400 ">Find</Link> 
          <Link to="/delete" className="px-8 hover:text-blue-400">Delete</Link> 
          <Link to="/update" className="hover:text-blue-400">Update</Link>
        </nav>

        <Routes >
          <Route path="/" element={<Employee/>}/>
          <Route path="/find" element={<Find />} />
          <Route path="/delete" element={<Delete />} />
          <Route path="/update" element={<Update />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
