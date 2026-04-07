import { Router } from 'express';
import { StockController } from '../controllers/stock.controller';

const router = Router();
const stockController = new StockController();

// GET /api/stocks/:symbol
router.get('/:symbol', stockController.getStock);

export default router;