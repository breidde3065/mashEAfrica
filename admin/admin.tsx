import React,{useEffect,useState} from 'react';
import axios from "axios";

interface Ticket{
    id:string;
    name:string;
    phone:string;
    seats:number[];
    ticketType:"VIP" | "Normal";
    totalFare:number;
    from:string;
    to:string;
    departureTime:string;
    tripCode:string;
    boarding:string;
    dropping:string;
    status:"pending" | "paid";
    createdAt:number;
}

const AdminTickets:React.FC=()=>{
    const [tickets,setTickets]=useState<Ticket[]>([]);

    const fetchTickets=async()=>{
        const res=await axios.get("http://localhost:5000/tickets");
        setTickets(res.data);
    };

    const approveTicket=async(id:string)=>{
        await axios.patch(`http://localhost:5000/tickets/${id}/status`,{status:"paid"});
        fetchTickets();
    };

    useEffect(()=>{
        fetchTickets();
    },[]);

    return(

        <div className='max-w-5xl mx-auto p-6'>
            <h1 className='text-3xl text-orange-600 font-bold mb-6'>
                Admin - Tickets

            </h1>
        <div className='overflow-x-auto'>
            <table className='w-full border-collapse text-white border'>
                <thead className='bg-gray-100'>
                    <tr>
                        <th className='p-2 border'>Passenger</th>
                        <th className='p-2 border'>Seats</th>
                        <th className='p-2 border'>Trip</th>
                        <th className='p-2 border'>Total</th>
                        <th className='p-2 border'>Board/Drop</th>
                        <th className='p-2 border'>Status</th>
                        <th className='p-2 border'>Action</th>
                    </tr>

                </thead>

                <tbody>
                    {tickets.map(ticket =>(
                        <tr key={ticket.id} className='border'>
                            <td className='p-2 border'>
                                {ticket.name}<br/>
                                <span className='text-sm text-gray-500'>{ticket.phone}</span>
                            </td>
                            <td className='p-2 border'>{ticket.seats.join(",")}</td>
                            <td className='p-2 border'>
                                {ticket.from} → {ticket.to}<br/>
                                <span className='text-sm text-gray-500'>
                                    {ticket.departureTime}
                                </span>
                            </td>
                            <td className='p-2 border font-bold text-orange-700'>
                                KES {ticket.totalFare.toLocaleString()}

                            </td>
                            <td className='p-2 border'>
                                {ticket.boarding}<br/> → {ticket.dropping}
                            </td>
                            <td className='p-2 border'>
                                <span
                                className={
                                    ticket.status==="pending"
                                    ?"text-gray-800 font-bold"
                                    : "text-green-500 font-bold"
                                }
                                >
                                    {ticket.status}
                                </span>
                            </td>
                            <td className='p-2 border text-center'>
                                {ticket.status==="pending" ?(
                                    <button
                                    onClick={()=>approveTicket(ticket.id)}
                                    className='bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700'
                                    >
                                     Approve

                                    </button>
                                ):(
                                    "_"

                                )}
                                

                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
        </div>
    );
    
};

export default AdminTickets;