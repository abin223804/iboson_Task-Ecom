import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import purchaseRoutes from './routes/purchaseRoutes.js';
import userRoutes from './routes/userRoutes.js';

dotenv.config();

const app = express();


connectDB();

app.use(express.json())


app.use('/users', userRoutes)
app.use('/products', productRoutes)

app.use('/purchases', purchaseRoutes)

const Port = process.env.Port || 3000

app.listen(Port, () => {
    console.log(`server running on port ${Port}`)
})