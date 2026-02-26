import LeaveForm from "../components/LeaveForm";

export default function EmployeeDashboard(){

return(

<div className="p-10 bg-gray-100 min-h-screen">

<h2 className="text-3xl font-bold mb-6 text-gray-800">
Employee Leave Request
</h2>

<LeaveForm/>

</div>

)

}