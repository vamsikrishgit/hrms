export default function LeaveTable({leaves}){

// Ensure leaves is always an array
const leavesArray = Array.isArray(leaves) ? leaves : [];

return(

<table className="w-full bg-white shadow rounded">

<thead className="bg-gray-200">

<tr>

<th className="p-3">Name</th>
<th>Reason</th>
<th>Status</th>

</tr>

</thead>

<tbody>

{leavesArray.map((l)=>(
<tr key={l.id} className="text-center border-t">

<td>{l.name}</td>
<td>{l.reason}</td>
<td>{l.status}</td>

</tr>
))}

</tbody>

</table>

)

}