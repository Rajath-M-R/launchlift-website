import OpenAI from 'openai';
import { OPENAI_API_KEY, MAX_TOKENS, TEMPERATURE } from '../config.js';

const client = new OpenAI({ 
  apiKey: OPENAI_API_KEY 
});

/**
 * Generate text using OpenAI's API
 * @param {string} prompt - The prompt to send to the AI
 * @param {Object} options - Additional options for the AI generation
 * @returns {Promise<string>} - The generated text
 */
async function generateText(prompt, options = {}) {
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: options.model || 'gpt-4',
        messages: [
          {
            role: 'system',
            content: options.systemPrompt || 'You are a helpful AI assistant.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: parseFloat(options.temperature || TEMPERATURE || 0.7),
        max_tokens: parseInt(options.max_tokens || MAX_TOKENS || 1000),
        top_p: 1,
        frequency_penalty: 0,
        presence_penalty: 0
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    return response.data.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error in generateText:', error.response?.data || error.message);
    throw new Error('Failed to generate text with AI');
  }
}

/**
 * Generate a market analysis using AI
 * @param {Object} marketData - Market data to analyze
 * @returns {Promise<Object>} - Analysis results
 */
async function analyzeMarket(marketData) {
  const prompt = `Analyze the following market data and provide insights:

${JSON.stringify(marketData, null, 2)}

Provide a detailed analysis including:
1. Current market trend
2. Key support and resistance levels
3. Volume analysis
4. Potential trading opportunities
5. Risk factors to consider`;

  const analysis = await generateText(prompt, {
    systemPrompt: 'You are an expert financial analyst with deep knowledge of technical and fundamental analysis. Provide clear, actionable insights based on the market data.',
    temperature: 0.5 // Lower temperature for more focused analysis
  });

  return {
    timestamp: new Date().toISOString(),
    analysis,
    summary: analysis.split('\n').slice(0, 3).join('\n') + '...' // First 3 lines as summary
  };
}

/**
 * Generate an execution strategy using AI
 * @param {Object} params - Strategy parameters
 * @returns {Promise<Object>} - Generated strategy
 */
async function generateStrategy(params) {
  const { symbol, analysis, riskTolerance, investmentAmount } = params;
  
  const prompt = `Generate a detailed execution strategy based on the following parameters:

Symbol: ${symbol}
Risk Tolerance: ${riskTolerance}
Investment Amount: $${investmentAmount}

Market Analysis:
${JSON.stringify(analysis, null, 2)}

Provide a comprehensive trading strategy including:
1. Entry points with position sizing
2. Stop-loss levels
3. Take-profit targets
4. Risk management rules
5. Position management guidelines
6. Potential risks and mitigation strategies`;

  const strategy = await generateText(prompt, {
    systemPrompt: 'You are an expert trading strategist. Create detailed, actionable trading strategies based on technical and fundamental analysis.',
    temperature: 0.3 // Lower temperature for more consistent strategies
  });

  return {
    symbol,
    generatedAt: new Date().toISOString(),
    strategy,
    parameters: {
      riskTolerance,
      investmentAmount
    }
  };
}

/**
 * Generate business recommendations based on market data
 * @param {Object} data - Market data to analyze
 * @returns {Promise<Array>} - Array of recommendations
 */
async function generateRecommendations(data) {
  try {
    const prompt = `Based on these articles: ${JSON.stringify(data, null, 2)}, suggest business opportunities, risks, and optimal timing for execution.`;
    
    const response = await client.chat.completions.create({
      model: 'gpt-4-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a market analysis expert. Provide clear, actionable business recommendations based on the provided market data.'
        },
        { 
          role: 'user', 
          content: prompt 
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    // Process the response into an array of recommendations
    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content in AI response');
    }
    
    // Split by new lines and filter out empty lines
    return content.split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0 && !line.match(/^[\s\-*]+$/));
      
  } catch (error) {
    console.error('Error generating recommendations:', error);
    // Return fallback recommendations if API call fails
    return [
      'Monitor market trends for emerging opportunities',
      'Consider diversifying investments to mitigate risks',
      'Review the competitive landscape for potential partnerships',
      'Stay updated with regulatory changes in the industry',
      'Consider customer feedback for product improvements'
    ];
  }
}

export {
  generateText,
  analyzeMarket,
  generateStrategy,
  generateRecommendations
};
