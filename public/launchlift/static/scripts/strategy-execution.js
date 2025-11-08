// Execution Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the page
    initExecutionPage();
    
    // Load any saved trades
    loadTrades();
});

// Initialize the execution page
function initExecutionPage() {
    // Setup form submission
    const strategyForm = document.getElementById('strategyForm');
    if (strategyForm) {
        strategyForm.addEventListener('submit', handleStrategyGeneration);
    }
    
    // Setup execute trade button
    const executeBtn = document.getElementById('executeBtn');
    if (executeBtn) {
        executeBtn.addEventListener('click', handleTradeExecution);
    }
    
    // Setup save strategy button
    const saveStrategyBtn = document.getElementById('saveStrategyBtn');
    if (saveStrategyBtn) {
        saveStrategyBtn.addEventListener('click', saveStrategy);
    }
}

// Handle strategy generation form submission
async function handleStrategyGeneration(event) {
    event.preventDefault();
    
    const symbol = document.getElementById('symbol').value.trim().toUpperCase();
    const strategyType = document.getElementById('strategyType').value;
    const riskTolerance = document.getElementById('riskTolerance').value;
    const investmentAmount = parseFloat(document.getElementById('investmentAmount').value);
    
    if (!symbol || !strategyType || !riskTolerance || isNaN(investmentAmount) || investmentAmount <= 0) {
        appUtils.showError('Please fill in all fields with valid values');
        return;
    }
    
    try {
        // Show loading state
        const strategyOutput = document.getElementById('strategyOutput');
        strategyOutput.innerHTML = '<p>Generating trading strategy. This may take a moment...</p>';
        
        // In a real app, this would call your backend API
        // For now, we'll simulate a response
        setTimeout(() => {
            const strategy = generateMockStrategy(symbol, strategyType, riskTolerance, investmentAmount);
            displayStrategy(strategy);
            
            // Enable execute and save buttons
            document.getElementById('executeBtn').disabled = false;
            document.getElementById('saveStrategyBtn').disabled = false;
        }, 1500);
        
    } catch (error) {
        console.error('Error generating strategy:', error);
        appUtils.showError('Failed to generate trading strategy');
    }
}

// Generate a mock trading strategy
function generateMockStrategy(symbol, strategyType, riskTolerance, investmentAmount) {
    const strategies = {
        momentum: {
            name: 'Momentum Breakout',
            description: 'This strategy identifies and trades in the direction of strong price momentum.',
            entry: 'Enter on pullback to the 20-day moving average with increasing volume',
            exit: 'Exit when momentum starts to fade or price hits the take-profit target',
            risk: 'Medium'
        },
        meanReversion: {
            name: 'Mean Reversion',
            description: 'This strategy assumes that prices will revert to their mean or average.',
            entry: 'Enter when price is at the lower Bollinger Band and RSI is below 30',
            exit: 'Exit when price reaches the middle Bollinger Band or RSI crosses above 50',
            risk: 'Low to Medium'
        },
        breakout: {
            name: 'Breakout',
            description: 'This strategy enters trades when price breaks out of a defined range with high volume.',
            entry: 'Enter on a close above resistance with above-average volume',
            exit: 'Exit when price falls below the breakout level or hits the take-profit target',
            risk: 'High'
        },
        aiOptimized: {
            name: 'AI Optimized',
            description: 'This strategy uses machine learning to identify optimal entry and exit points based on historical patterns.',
            entry: 'AI-determined optimal entry based on multiple technical and fundamental factors',
            exit: 'AI-determined exit based on profit targets and risk parameters',
            risk: 'Customized to your risk tolerance'
        }
    };
    
    const strategy = strategies[strategyType] || strategies.aiOptimized;
    
    // Calculate position size based on risk tolerance and investment amount
    const positionSize = calculatePositionSize(investmentAmount, riskTolerance);
    
    // Generate entry and exit points
    const currentPrice = 150 + Math.random() * 100; // Simulated current price
    const entryPoints = [
        { price: (currentPrice * 0.98).toFixed(2), size: '30%' },
        { price: (currentPrice * 0.95).toFixed(2), size: '50%' },
        { price: (currentPrice * 0.92).toFixed(2), size: '20%' }
    ];
    
    const takeProfit = [
        { price: (currentPrice * 1.1).toFixed(2), size: '50%' },
        { price: (currentPrice * 1.2).toFixed(2), size: '30%' },
        { price: (currentPrice * 1.3).toFixed(2), size: '20%' }
    ];
    
    return {
        symbol,
        strategyType,
        strategyName: strategy.name,
        description: strategy.description,
        entryPoints,
        stopLoss: (currentPrice * 0.9).toFixed(2),
        takeProfit,
        positionSize,
        risk: strategy.risk,
        generatedAt: new Date().toISOString(),
        parameters: {
            riskTolerance,
            investmentAmount
        }
    };
}

// Calculate position size based on risk tolerance and investment amount
function calculatePositionSize(investmentAmount, riskTolerance) {
    const riskMultipliers = {
        low: 0.01,
        medium: 0.03,
        high: 0.05
    };
    
    const riskMultiplier = riskMultipliers[riskTolerance] || 0.02;
    const positionSize = investmentAmount * riskMultiplier * 10; // Simple calculation
    
    return {
        percentage: (riskMultiplier * 100).toFixed(1) + '%',
        amount: appUtils.formatCurrency(positionSize)
    };
}

// Display the generated strategy
function displayStrategy(strategy) {
    const strategyOutput = document.getElementById('strategyOutput');
    
    // Format entry points
    const entryPointsHtml = strategy.entryPoints.map((entry, index) => 
        `<li><strong>Entry ${index + 1}:</strong> $${entry.price} (${entry.size} of position)`
    ).join('');
    
    // Format take profit levels
    const takeProfitHtml = strategy.takeProfit.map((tp, index) => 
        `<li><strong>TP ${index + 1}:</strong> $${tp.price} (${tp.size} of position)`
    ).join('');
    
    // Create the strategy HTML
    strategyOutput.innerHTML = `
        <div class="strategy-header">
            <h3>${strategy.symbol} - ${strategy.strategyName}</h3>
            <p>${strategy.description}</p>
            <p><strong>Generated:</strong> ${appUtils.formatDate(strategy.generatedAt)}</p>
        </div>
        
        <div class="strategy-details">
            <div class="strategy-section">
                <h4>Entry Strategy</h4>
                <p>${strategy.entry}</p>
                <ul>${entryPointsHtml}</ul>
            </div>
            
            <div class="strategy-section">
                <h4>Exit Strategy</h4>
                <p>${strategy.exit || 'N/A'}</p>
                <p><strong>Stop Loss:</strong> $${strategy.stopLoss}</p>
                <p><strong>Take Profit Levels:</strong></p>
                <ul>${takeProfitHtml}</ul>
            </div>
            
            <div class="strategy-section">
                <h4>Risk Management</h4>
                <p><strong>Risk Level:</strong> ${strategy.risk}</p>
                <p><strong>Position Size:</strong> ${strategy.positionSize.amount} (${strategy.positionSize.percentage} of capital)</p>
                <p><strong>Max Drawdown:</strong> 10% of capital</p>
            </div>
        </div>
        
        <div class="strategy-notes">
            <h4>Additional Notes</h4>
            <p>This is a computer-generated strategy. Always conduct your own research and consider your risk tolerance before trading.</p>
            <p>In a production environment, this would be generated by a sophisticated AI model analyzing multiple data points.</p>
        </div>
    `;
    
    // Store the current strategy in a data attribute for later use
    strategyOutput.dataset.currentStrategy = JSON.stringify(strategy);
}

// Handle trade execution
async function handleTradeExecution() {
    const strategyOutput = document.getElementById('strategyOutput');
    const strategyData = strategyOutput.dataset.currentStrategy;
    
    if (!strategyData) {
        appUtils.showError('No strategy available to execute');
        return;
    }
    
    try {
        const strategy = JSON.parse(strategyData);
        const confirmTrade = confirm(`Execute trade for ${strategy.symbol} using ${strategy.strategyName} strategy?`);
        
        if (!confirmTrade) {
            return;
        }
        
        // In a real app, this would call your backend API to execute the trade
        // For now, we'll simulate a successful trade
        const trade = {
            id: `TRADE_${Date.now()}`,
            symbol: strategy.symbol,
            strategy: strategy.strategyName,
            status: 'COMPLETED',
            timestamp: new Date().toISOString(),
            details: {
                entryPrice: strategy.entryPoints[0].price,
                quantity: Math.floor(parseFloat(strategy.positionSize.amount.replace(/[^0-9.]/g, '')) / strategy.entryPoints[0].price),
                type: 'BUY',
                stopLoss: strategy.stopLoss,
                takeProfit: strategy.takeProfit[0].price
            }
        };
        
        // Save the trade
        saveTrade(trade);
        
        // Update the UI
        addTradeToHistory(trade);
        
        // Show success message
        appUtils.showSuccess(`Successfully executed trade for ${trade.details.quantity} shares of ${trade.symbol} at $${trade.details.entryPrice}`);
        
    } catch (error) {
        console.error('Error executing trade:', error);
        appUtils.showError('Failed to execute trade');
    }
}

// Save a trade to local storage
function saveTrade(trade) {
    try {
        // Get existing trades
        const trades = JSON.parse(localStorage.getItem('trades') || '[]');
        
        // Add new trade
        trades.unshift(trade);
        
        // Save back to local storage (limit to 50 most recent trades)
        localStorage.setItem('trades', JSON.stringify(trades.slice(0, 50)));
        
        return true;
    } catch (error) {
        console.error('Error saving trade:', error);
        return false;
    }
}

// Load trades from local storage
function loadTrades() {
    try {
        const trades = JSON.parse(localStorage.getItem('trades') || '[]');
        const tradesList = document.getElementById('tradesList');
        
        if (!tradesList) return;
        
        if (trades.length === 0) {
            tradesList.innerHTML = '<p>No recent trades. Execute a trade to see history.</p>';
            return;
        }
        
        // Display up to 5 most recent trades
        const recentTrades = trades.slice(0, 5);
        
        tradesList.innerHTML = `
            <div class="trades-header">
                <span>Symbol</span>
                <span>Type</span>
                <span>Price</span>
                <span>Status</span>
                <span>Date</span>
            </div>
            ${recentTrades.map(trade => `
                <div class="trade-item">
                    <span class="symbol">${trade.symbol}</span>
                    <span class="type ${trade.details.type.toLowerCase()}">${trade.details.type}</span>
                    <span class="price">$${trade.details.entryPrice}</span>
                    <span class="status ${trade.status.toLowerCase()}">${trade.status}</span>
                    <span class="date">${appUtils.formatDate(trade.timestamp)}</span>
                </div>
            `).join('')}
            ${trades.length > 5 ? `<p class="text-center">Showing 5 most recent of ${trades.length} total trades</p>` : ''}
        `;
        
    } catch (error) {
        console.error('Error loading trades:', error);
    }
}

// Save the current strategy
function saveStrategy() {
    const strategyOutput = document.getElementById('strategyOutput');
    const strategyData = strategyOutput.dataset.currentStrategy;
    
    if (!strategyData) {
        appUtils.showError('No strategy available to save');
        return;
    }
    
    try {
        const strategy = JSON.parse(strategyData);
        const strategies = JSON.parse(localStorage.getItem('savedStrategies') || '[]');
        
        // Check if strategy already exists
        const exists = strategies.some(s => 
            s.symbol === strategy.symbol && 
            s.strategyType === strategy.strategyType &&
            s.generatedAt === strategy.generatedAt
        );
        
        if (exists) {
            appUtils.showError('This strategy has already been saved');
            return;
        }
        
        // Add to saved strategies
        strategies.push(strategy);
        localStorage.setItem('savedStrategies', JSON.stringify(strategies));
        
        appUtils.showSuccess('Strategy saved successfully');
        
    } catch (error) {
        console.error('Error saving strategy:', error);
        appUtils.showError('Failed to save strategy');
    }
}

// Add a trade to the history display
function addTradeToHistory(trade) {
    const tradesList = document.getElementById('tradesList');
    
    if (!tradesList) return;
    
    // If this is the first trade, replace the "no trades" message
    if (tradesList.querySelector('p')) {
        tradesList.innerHTML = '';
        tradesList.innerHTML = `
            <div class="trades-header">
                <span>Symbol</span>
                <span>Type</span>
                <span>Price</span>
                <span>Status</span>
                <span>Date</span>
            </div>
        `;
    }
    
    // Add the new trade at the top
    const tradeItem = document.createElement('div');
    tradeItem.className = 'trade-item';
    tradeItem.innerHTML = `
        <span class="symbol">${trade.symbol}</span>
        <span class="type ${trade.details.type.toLowerCase()}">${trade.details.type}</span>
        <span class="price">$${trade.details.entryPrice}</span>
        <span class="status ${trade.status.toLowerCase()}">${trade.status}</span>
        <span class="date">${appUtils.formatDate(trade.timestamp)}</span>
    `;
    
    // Insert after the header
    tradesList.insertBefore(tradeItem, tradesList.firstChild.nextSibling);
}
