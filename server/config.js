import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Get the directory name in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment variables from .env file
dotenv.config({ path: path.join(__dirname, '.env') });

// Export config values
export const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
export const NEWS_API_KEY = process.env.NEWS_API_KEY;
export const ALPHA_VANTAGE_API_KEY = process.env.ALPHA_VANTAGE_API_KEY;
export const MAX_TOKENS = parseInt(process.env.MAX_TOKENS) || 1000;
export const TEMPERATURE = parseFloat(process.env.TEMPERATURE) || 0.7;

// Validate required environment variables
const requiredEnvVars = ['OPENAI_API_KEY', 'NEWS_API_KEY', 'ALPHA_VANTAGE_API_KEY'];
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
  console.error('❌ Missing required environment variables:', missingVars.join(', '));
  console.log('💡 Make sure to create a .env file in the server directory with the required variables.');
  process.exit(1);
}