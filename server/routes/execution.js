import express from 'express';
import { 
  generateExecutionStrategy, 
  executeTrade,
  getExecutionRecommendations 
} from '../controllers/executionController.js';

const router = express.Router();

// POST /api/execution/strategy
router.post('/strategy', generateExecutionStrategy);

// POST /api/execution/trade
router.post('/trade', executeTrade);

// GET /api/execution/recommendations
router.get('/recommendations', getExecutionRecommendations);

export default router;
