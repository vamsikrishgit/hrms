import EmployeeDashboard from "./pages/EmployeeDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";

function App(){
return(
<div>
<EmployeeDashboard/>
<hr className="my-10 border-2 border-gray-300"/>
<ManagerDashboard/>
</div>
)
}

export default App;