import express from "express";
import cors from "cors";
import ticketRoutes from "./routes/tickets";

const app=express();

app.use(cors({origin:"https://booking-system-o26n20eef-breidde3065s-projects.vercel.app"}));
app.use(express.json());
app.use("/tickets",ticketRoutes);

app.listen(5000,()=>{
    console.log("Server running on port 5000");
});