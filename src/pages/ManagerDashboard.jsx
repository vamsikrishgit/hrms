import {useState,useEffect} from "react";
import Header from "../components/Header";
import LeaveTable from "../components/LeaveTable";

export default function ManagerDashboard(){

const [leaves,setLeaves]=useState([])

useEffect(()=>{

let data=localStorage.getItem("leave")

if(data){
setLeaves(JSON.parse(data))
} else {
// Add sample data for demonstration
const sampleLeaves = [
{ id: 1, name: "John Doe", reason: "Medical Leave", status: "Pending" },
{ id: 2, name: "Jane Smith", reason: "Personal Leave", status: "Approved" },
{ id: 3, name: "Mike Johnson", reason: "Vacation", status: "Rejected" }
];
setLeaves(sampleLeaves);
localStorage.setItem("leave", JSON.stringify(sampleLeaves));
}

},[])

return(

<div>

<Header/>

<div className="p-10 bg-blue-50 min-h-screen border-t-4 border-blue-600">

<h2 className="text-3xl font-bold mb-6 text-blue-800">

Manager Leave Requests

</h2>

<LeaveTable leaves={leaves}/>

</div>

</div>

)

}