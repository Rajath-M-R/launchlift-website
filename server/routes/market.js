import express from 'express';
import { 
  getMarketData, 
  analyzeMarket,
  getMarketInsights 
} from '../controllers/marketController.js';

const router = express.Router();

// GET /api/market/data?symbol=AAPL
router.get('/data', getMarketData);

// POST /api/market/analyze
router.post('/analyze', analyzeMarket);

// GET /api/market/insights
router.get('/insights', getMarketInsights);

export default router;
