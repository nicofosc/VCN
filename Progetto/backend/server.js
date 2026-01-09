import 'dotenv/config'; 
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors'; 
import { connectDB } from "./config/db.js";
import eventRoutes from './routes/eventRoutes.js';
import userRoutes from './routes/userRoutes.js';
import organizerRoutes from './routes/organizerRoutes.js';

const PORT = process.env.PORT || 5000;
const app = express();




app.use(cors({
  origin: process.env.URL_FRONTEND, 
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], 
  credentials: true 
}));

app.use(express.json());

// routes
app.use("/api/users", userRoutes);        
app.use("/api/organizzatori", organizerRoutes); 
app.use("/api/events", eventRoutes);

// connessione al db
connectDB();

app.listen(PORT, () => {
    console.log('Server started at port ' + PORT);
});