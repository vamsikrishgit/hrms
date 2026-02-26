import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";

function App(){
return(
<Router>
<div className="min-h-screen">
<nav className="bg-blue-600 text-white p-4 shadow-lg">
  <div className="container mx-auto flex justify-between items-center">
    <h1 className="text-xl font-bold">HRMS Leave Management</h1>
    <div className="space-x-4">
      <Link 
        to="/" 
        className="px-4 py-2 rounded hover:bg-blue-700 transition-colors"
      >
        Employee Dashboard
      </Link>
      <Link 
        to="/manager" 
        className="px-4 py-2 rounded hover:bg-blue-700 transition-colors"
      >
        Manager Dashboard
      </Link>
    </div>
  </div>
</nav>

<Routes>
  <Route path="/" element={<EmployeeDashboard />} />
  <Route path="/manager" element={<ManagerDashboard />} />
</Routes>
</div>
</Router>
)
}

export default App;