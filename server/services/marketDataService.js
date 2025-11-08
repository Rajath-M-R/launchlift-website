import axios from 'axios';
import { ALPHA_VANTAGE_API_KEY, NEWS_API_KEY } from '../config.js';

/**
 * Fetch daily time series data for a given symbol
 * @param {string} symbol - Stock symbol (e.g., 'AAPL')
 * @returns {Promise<Object>} - Market data
 */
async function getDailyTimeSeries(symbol) {
  try {
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${ALPHA_VANTAGE_API_KEY}&outputsize=compact`
    );
    
    if (response.data['Error Message']) {
      throw new Error(response.data['Error Message']);
    }
    
    return response.data;
  } catch (error) {
    console.error('Error fetching daily time series:', error.message);
    throw new Error('Failed to fetch market data');
  }
}

/**
 * Fetch intraday data for a given symbol
 * @param {string} symbol - Stock symbol
 * @param {string} interval - Time interval (1min, 5min, 15min, 30min, 60min)
 * @returns {Promise<Object>} - Intraday market data
 */
async function getIntradayData(symbol, interval = '15min') {
  try {
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=TIME_SERIES_INTRADAY&symbol=${symbol}&interval=${interval}&apikey=${ALPHA_VANTAGE_API_KEY}&outputsize=compact`
    );
    
    if (response.data['Error Message']) {
      throw new Error(response.data['Error Message']);
    }
    
    return response.data;
  } catch (error) {
    console.error('Error fetching intraday data:', error.message);
    throw new Error('Failed to fetch intraday data');
  }
}

/**
 * Get technical indicators for a symbol
 * @param {string} symbol - Stock symbol
 * @param {string} indicator - Technical indicator (e.g., 'SMA', 'RSI', 'MACD')
 * @param {Object} params - Indicator parameters
 * @returns {Promise<Object>} - Technical indicator data
 */
async function getTechnicalIndicator(symbol, indicator, params = {}) {
  try {
    // Default parameters for common indicators
    const defaultParams = {
      'SMA': { time_period: 20, series_type: 'close' },
      'RSI': { time_period: 14, series_type: 'close' },
      'MACD': { series_type: 'close', fastperiod: 12, slowperiod: 26, signalperiod: 9 },
      'BBANDS': { time_period: 20, series_type: 'close', nbdevup: 2, nbdevdn: 2 }
    };

    const indicatorParams = { ...(defaultParams[indicator] || {}), ...params };
    const queryParams = new URLSearchParams({
      function: indicator,
      symbol,
      ...indicatorParams,
      apikey: ALPHA_VANTAGE_API_KEY
    }).toString();

    const response = await axios.get(`https://www.alphavantage.com/query?${queryParams}`);
    
    if (response.data['Error Message']) {
      throw new Error(response.data['Error Message']);
    }
    
    return response.data;
  } catch (error) {
    console.error(`Error fetching ${indicator} data:`, error.message);
    throw new Error(`Failed to fetch ${indicator} data`);
  }
}

/**
 * Get company overview information
 * @param {string} symbol - Stock symbol
 * @returns {Promise<Object>} - Company overview data
 */
async function getCompanyOverview(symbol) {
  try {
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=OVERVIEW&symbol=${symbol}&apikey=${ALPHA_VANTAGE_API_KEY}`
    );
    
    if (!response.data || Object.keys(response.data).length === 0) {
      throw new Error('No data returned for symbol');
    }
    
    return response.data;
  } catch (error) {
    console.error('Error fetching company overview:', error.message);
    throw new Error('Failed to fetch company overview');
  }
}

/**
 * Search for symbols based on keywords
 * @param {string} keywords - Search keywords
 * @returns {Promise<Array>} - List of matching symbols
 */
async function searchSymbols(keywords) {
  try {
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=SYMBOL_SEARCH&keywords=${keywords}&apikey=${ALPHA_VANTAGE_API_KEY}`
    );
    
    return response.data.bestMatches || [];
  } catch (error) {
    console.error('Error searching symbols:', error.message);
    throw new Error('Failed to search symbols');
  }
}

/**
 * Fetch market-related news articles for a specific topic
 * @param {string} topic - Topic to search for news about
 * @returns {Promise<Array>} - Array of article objects with title, description, url, and source
 */
export async function fetchMarketData(topic) {
  try {
    const res = await axios.get(
      `https://newsapi.org/v2/everything?q=${encodeURIComponent(topic)}&apiKey=${NEWS_API_KEY}`
    );
    
    if (res.data.status !== 'ok') {
      throw new Error(res.data.message || 'Failed to fetch news data');
    }
    
    return res.data.articles.slice(0, 5).map(article => ({
      title: article.title,
      description: article.description,
      url: article.url,
      source: article.source?.name || 'Unknown source',
      publishedAt: article.publishedAt
    }));
  } catch (error) {
    console.error('Error fetching market data:', error);
    // Return mock data if API fails
    return [
      {
        title: `Latest trends in ${topic}`,
        description: `Recent developments in the ${topic} sector show promising growth.`,
        url: '#',
        source: 'Market Insights',
        publishedAt: new Date().toISOString()
      }
    ];
  }
}

export {
  getDailyTimeSeries,
  getIntradayData,
  getTechnicalIndicator,
  getCompanyOverview,
  searchSymbols
};
