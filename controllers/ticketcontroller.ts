import {Request,Response} from"express";
import  {tickets,Ticket} from "../models/tickets";
import {randomUUID} from "crypto";

export const createTicket=(req:Request, res:Response) =>{
    const {
    name,
    phone,
    seats,
    ticketType,
    totalFare,
    from,
    to,
    departureTime,
    tripCode,
    boarding,
    dropping}=req.body;

const newTicket:Ticket={
    id:randomUUID(),
    name,
    phone,
    seats,
    ticketType,
    totalFare,
    from,
    to,
    departureTime,
    tripCode,
    boarding,
    dropping,
    status:"pending",
    createdAt:Date.now()
};

tickets.push(newTicket);
return res.json(newTicket);

};

export const getTickets=(req:Request,res:Response)=>{
    return res.json(tickets);
};

export const getTicketById=(req:Request,res:Response)=>{
    const {id}=req.params;
    const ticket=tickets.find(t=>t.id===id);

    if(!ticket){
        return res.status(404).json({message:"Ticket not found"});
    }
    return res.json(ticket);
};

export const updateTicket=(req: Request,res:Response)=>{
    const {id}=req.params;
    const ticket=tickets.find(t=> t.id===id);

    if(!ticket){
        return res.status(404).json({message:"Ticket not found"});

    }
    Object.assign(ticket,req.body);
    return res.json(ticket);
}

export const markAsPaid=(req:Request,res:Response)=>{

    const {id}=req.params;
    const ticket:Ticket | undefined =tickets.find((t:Ticket) => t.id ===id);
    if(!ticket) return res.status(404).json({message:"Not Found"});

    ticket.status="paid";
    return res.json(ticket);
}