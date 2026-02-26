import {useState} from "react";

export default function LeaveForm(){

const [name,setName]=useState("");
const [reason,setReason]=useState("");

const applyLeave=(e)=>{

e.preventDefault();

let leaveData={
id:Date.now(),
name,
reason,
status:"Submitted"
}

// Get existing leaves or create empty array
let existingLeaves = JSON.parse(localStorage.getItem("leave") || "[]");

// Add new leave to array
existingLeaves.push(leaveData);

// Save updated array
localStorage.setItem("leave", JSON.stringify(existingLeaves));

alert("Leave Submitted Successfully");

// Clear form
setName("");
setReason("");

}

return(

<form onSubmit={applyLeave}
className="bg-white p-6 shadow rounded">

<h2 className="text-xl mb-4">

Apply Leave

</h2>

<input
className="border p-2 mb-3 w-full"
placeholder="Employee Name"
onChange={(e)=>setName(e.target.value)}
/>

<input
className="border p-2 mb-3 w-full"
placeholder="Reason"
onChange={(e)=>setReason(e.target.value)}
/>

<button
className="bg-green-600 text-white px-4 py-2 rounded w-full"
>

Apply Leave

</button>

</form>

)

}
