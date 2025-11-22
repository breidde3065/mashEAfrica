import {Router} from "express";
import { createTicket,getTickets,getTicketById ,markAsPaid} from "../controllers/ticketcontroller";
import {tickets} from "../models/tickets";
const router=Router();

router.post("/",createTicket);
router.get("/",getTickets);
router.get("/:id",getTicketById);
/*router.get("/:id",(req,res)=>{
    const {id} =req.params;
    const ticket =tickets.find(t=> t.id===id);

    if(!ticket)
        return res.status(404).json({message:"Ticket not found"});

    res.json(ticket);
});*/
router.put("/:id/pay",markAsPaid);

router.patch("/:id/status",(req,res)=>{
const {id} =req.params;
const {status}=req.body;
const ticket=tickets.find(t=> t.id===id);

if(!ticket)
    return res.status(404).json({message:"Ticket not found"});

if(!status)
    return res.status(400).json({message:"Status value is required"})


ticket.status=status;
res.json(ticket);
});

router.patch("/:id",(req,res)=>{
    const {id} =req.params;
    const ticket=tickets.find(t=>t.id===id);
    if(!ticket)
        return res.status(404).json({message:"Ticket not found"});
    Object.assign(ticket,req.body);
    res.json(ticket);
});


export default router;
