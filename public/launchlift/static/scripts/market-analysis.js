// Market Analysis Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize chart
    const ctx = document.getElementById('marketChart').getContext('2d');
    let marketChart = null;
    
    // Initialize tabs
    initTabs();
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize chart with empty data
    initChart();
    
    // Function to initialize the chart
    function initChart() {
        if (marketChart) {
            marketChart.destroy();
        }
        
        marketChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Price',
                    data: [],
                    borderColor: '#4361ee',
                    tension: 0.1,
                    fill: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    x: {
                        display: true,
                        title: {
                            display: true,
                            text: 'Date'
                        }
                    },
                    y: {
                        display: true,
                        title: {
                            display: true,
                            text: 'Price (USD)'
                        }
                    }
                }
            }
        });
    }
    
    // Setup event listeners for the market page
    function setupEventListeners() {
        // Search button click
        const searchBtn = document.getElementById('searchBtn');
        if (searchBtn) {
            searchBtn.addEventListener('click', handleSearch);
        }
        
        // Search on Enter key
        const symbolSearch = document.getElementById('symbolSearch');
        if (symbolSearch) {
            symbolSearch.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    handleSearch();
                }
            });
        }
        
        // Timeframe change
        const timeframeSelect = document.getElementById('timeframe');
        if (timeframeSelect) {
            timeframeSelect.addEventListener('change', handleTimeframeChange);
        }
        
        // Generate AI Insights button
        const generateInsightsBtn = document.getElementById('generateInsightsBtn');
        if (generateInsightsBtn) {
            generateInsightsBtn.addEventListener('click', generateAIInsights);
        }
    }
    
    // Handle search for a symbol
    async function handleSearch() {
        const symbol = document.getElementById('symbolSearch').value.trim().toUpperCase();
        if (!symbol) {
            appUtils.showError('Please enter a symbol');
            return;
        }
        
        try {
            // Show loading state
            toggleLoading(true);
            
            // Fetch market data
            const data = await fetchMarketData(symbol);
            
            // Update chart with new data
            updateChart(data);
            
            // Update analysis sections
            updateAnalysisSections(symbol, data);
            
            // Enable generate insights button
            const generateInsightsBtn = document.getElementById('generateInsightsBtn');
            if (generateInsightsBtn) {
                generateInsightsBtn.disabled = false;
            }
            
        } catch (error) {
            console.error('Error fetching market data:', error);
            appUtils.showError('Failed to fetch market data');
        } finally {
            toggleLoading(false);
        }
    }
    
    // Fetch market data from the API
    async function fetchMarketData(symbol) {
        try {
            const response = await appUtils.fetchData(`/market/data?symbol=${symbol}`);
            return response;
        } catch (error) {
            console.error('Error in fetchMarketData:', error);
            throw error;
        }
    }
    
    // Update the chart with new data
    function updateChart(data) {
        if (!data || !data['Time Series (Daily)']) {
            throw new Error('Invalid data format received');
        }
        
        const timeSeries = data['Time Series (Daily)'];
        const labels = [];
        const prices = [];
        
        // Convert time series data to arrays for the chart
        Object.entries(timeSeries).forEach(([date, values]) => {
            labels.unshift(date);
            prices.unshift(parseFloat(values['4. close']));
        });
        
        // Update chart data
        marketChart.data.labels = labels;
        marketChart.data.datasets[0].data = prices;
        marketChart.data.datasets[0].label = `${data['Meta Data']['2. Symbol']} Price`;
        
        // Update chart
        marketChart.update();
    }
    
    // Update analysis sections with data
    function updateAnalysisSections(symbol, data) {
        // Update technical analysis
        const technicalAnalysis = document.getElementById('technicalAnalysis');
        if (technicalAnalysis) {
            // In a real app, this would be more sophisticated analysis
            technicalAnalysis.innerHTML = `
                <h4>${symbol} Technical Analysis</h4>
                <p><strong>Current Price:</strong> $${data['Time Series (Daily)'][Object.keys(data['Time Series (Daily)'])[0]]['4. close']}</p>
                <p><strong>Daily Range:</strong> $${data['Time Series (Daily)'][Object.keys(data['Time Series (Daily)'])[0]]['3. low']} - $${data['Time Series (Daily)'][Object.keys(data['Time Series (Daily)'])[0]]['2. high']}</p>
                <p><strong>Volume:</strong> ${parseInt(data['Time Series (Daily)'][Object.keys(data['Time Series (Daily)'])[0]]['5. volume']).toLocaleString()}</p>
                <p class="mt-2">The chart shows the daily price movement. For more detailed technical analysis, please generate AI insights.</p>
            `;
        }
        
        // Update fundamental analysis
        const fundamentalAnalysis = document.getElementById('fundamentalAnalysis');
        if (fundamentalAnalysis) {
            fundamentalAnalysis.innerHTML = `
                <h4>${symbol} Fundamental Analysis</h4>
                <p>Fundamental data would be displayed here, including:</p>
                <ul>
                    <li>Company information</li>
                    <li>Financial statements</li>
                    <li>Valuation metrics</li>
                    <li>Analyst ratings</li>
                </ul>
                <p>This section would be populated with real fundamental data in a production environment.</p>
            `;
        }
        
        // Update sentiment analysis
        const sentimentAnalysis = document.getElementById('sentimentAnalysis');
        if (sentimentAnalysis) {
            sentimentAnalysis.innerHTML = `
                <h4>${symbol} Market Sentiment</h4>
                <p>Sentiment data would be displayed here, including:</p>
                <ul>
                    <li>News sentiment analysis</li>
                    <li>Social media sentiment</li>
                    <li>Market sentiment indicators</li>
                </ul>
                <p>This section would analyze and display market sentiment in a production environment.</p>
            `;
        }
    }
    
    // Generate AI-powered insights
    async function generateAIInsights() {
        const symbol = document.getElementById('symbolSearch').value.trim().toUpperCase();
        if (!symbol) {
            appUtils.showError('Please search for a symbol first');
            return;
        }
        
        const aiInsights = document.getElementById('aiInsights');
        if (!aiInsights) return;
        
        try {
            // Show loading state
            aiInsights.innerHTML = '<p>Generating AI-powered insights. This may take a moment...</p>';
            
            // In a real app, this would call your backend API which would use the LLM service
            // For now, we'll simulate a response
            setTimeout(() => {
                aiInsights.innerHTML = `
                    <h4>AI Analysis for ${symbol}</h4>
                    <p><strong>Market Trend:</strong> The stock shows a moderate uptrend with increasing volume, indicating strong buyer interest.</p>
                    <p><strong>Key Levels:</strong> 
                        <br>- Support: $${(parseFloat(marketChart.data.datasets[0].data[0]) * 0.97).toFixed(2)}
                        <br>- Resistance: $${(parseFloat(marketChart.data.datasets[0].data[0]) * 1.05).toFixed(2)}
                    </p>
                    <p><strong>Recommendation:</strong> Consider a buy on pullbacks towards the support level with appropriate risk management.</p>
                    <p><strong>Risk Factors:</strong> Watch for any negative market news or earnings reports that could impact the trend.</p>
                    <p class="text-muted">This is a simulated AI analysis. In a production environment, this would be generated by a sophisticated AI model analyzing multiple data points.</p>
                `;
            }, 1500);
            
        } catch (error) {
            console.error('Error generating AI insights:', error);
            aiInsights.innerHTML = '<p class="error">Failed to generate AI insights. Please try again later.</p>';
        }
    }
    
    // Handle timeframe change
    function handleTimeframeChange() {
        const timeframe = document.getElementById('timeframe').value;
        // In a real app, this would fetch new data based on the selected timeframe
        console.log('Timeframe changed to:', timeframe);
        // For now, we'll just update the chart title
        marketChart.options.scales.x.title.text = `Date (${timeframe.toUpperCase()})`;
        marketChart.update();
    }
    
    // Toggle loading state
    function toggleLoading(isLoading) {
        const searchBtn = document.getElementById('searchBtn');
        const symbolSearch = document.getElementById('symbolSearch');
        
        if (searchBtn) {
            searchBtn.disabled = isLoading;
            searchBtn.textContent = isLoading ? 'Loading...' : 'Search';
        }
        
        if (symbolSearch) {
            symbolSearch.disabled = isLoading;
        }
    }
});
