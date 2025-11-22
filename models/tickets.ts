export interface Ticket{
    id:string;
    name:string;
    phone:string;
    seats:number[];
    ticketType?:'VIP' | 'Normal';
    totalFare:number;
    from:string;
    to:string;
    departureTime:string;
    boarding:string;
    dropping:string;
    tripCode:string;
    status:"pending" | "paid";
    createdAt:number;
}

export const tickets:Ticket[]=[];