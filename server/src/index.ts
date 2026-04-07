import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import stockRoutes from './routes/stock.routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/stocks', stockRoutes);

// Health check route
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
})