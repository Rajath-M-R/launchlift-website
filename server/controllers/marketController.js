import axios from 'axios';
import { ALPHA_VANTAGE_API_KEY } from '../config.js';

/**
 * Get market data for a specific symbol
 */
export const getMarketData = async (req, res) => {
  try {
    const { symbol } = req.query;
    
    if (!symbol) {
      return res.status(400).json({ error: 'Symbol is required' });
    }

    const response = await axios.get(
      `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${ALPHA_VANTAGE_API_KEY}`
    );

    res.json(response.data);
  } catch (error) {
    console.error('Error fetching market data:', error);
    res.status(500).json({ error: 'Failed to fetch market data' });
  }
};

/**
 * Analyze market data for a specific symbol
 */
export const analyzeMarket = async (req, res) => {
  try {
    const { symbol, period } = req.body;
    
    // In a real application, this would involve more complex analysis
    const analysis = {
      symbol,
      period,
      recommendation: 'HOLD',
      confidence: 0.75,
      summary: `Market analysis for ${symbol} over ${period} period.`,
      timestamp: new Date().toISOString()
    };

    res.json(analysis);
  } catch (error) {
    console.error('Error analyzing market:', error);
    res.status(500).json({ error: 'Failed to analyze market data' });
  }
};

/**
 * Get market insights for a specific topic
 */
export const getMarketInsights = async (req, res) => {
  try {
    const topic = req.query.topic || 'startups';
    const data = await fetchMarketData(topic);
    res.json({ success: true, data });
  } catch (error) {
    console.error('Error getting market insights:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Failed to fetch market insights' 
    });
  }
};

// Helper function to fetch market data
async function fetchMarketData(topic) {
  // In a real implementation, this would fetch data from a market data service
  // For now, we'll return mock data
  return {
    topic,
    insights: [
      `Recent trends in ${topic} show significant growth.`,
      `New funding rounds in the ${topic} sector.`,
      `Key players are making strategic moves in ${topic}.`
    ],
    updatedAt: new Date().toISOString()
  };
}
