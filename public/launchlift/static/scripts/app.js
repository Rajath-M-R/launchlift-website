// Main JavaScript for the application

document.addEventListener('DOMContentLoaded', function() {
    // Initialize any global functionality
    initTabs();
    setupEventListeners();
});

// Initialize tab functionality
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons and panes
            const tabId = this.getAttribute('data-tab');
            const tabContainer = this.closest('.tabs').parentElement;
            
            // Update active button
            tabContainer.querySelectorAll('.tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            this.classList.add('active');
            
            // Show corresponding tab pane
            tabContainer.querySelectorAll('.tab-pane').forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === tabId) {
                    pane.classList.add('active');
                }
            });
        });
    });
}

// Setup event listeners for the application
function setupEventListeners() {
    // Quick Analysis button
    const quickAnalysisBtn = document.getElementById('quickAnalysisBtn');
    if (quickAnalysisBtn) {
        quickAnalysisBtn.addEventListener('click', function() {
            window.location.href = '/market.html';
        });
    }
    
    // View Portfolio button
    const viewPortfolioBtn = document.getElementById('viewPortfolioBtn');
    if (viewPortfolioBtn) {
        viewPortfolioBtn.addEventListener('click', function() {
            alert('Portfolio feature coming soon!');
        });
    }
    
    // Market Overview button
    const marketOverviewBtn = document.getElementById('marketOverviewBtn');
    if (marketOverviewBtn) {
        marketOverviewBtn.addEventListener('click', function() {
            window.location.href = '/market.html';
        });
    }
}

// Helper function to make API calls
async function fetchData(endpoint, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        }
    };
    
    if (data && (method === 'POST' || method === 'PUT')) {
        options.body = JSON.stringify(data);
    }
    
    try {
        const response = await fetch(`/api${endpoint}`, options);
        const responseData = await response.json();
        
        if (!response.ok) {
            throw new Error(responseData.error || 'Something went wrong');
        }
        
        return responseData;
    } catch (error) {
        console.error('API Error:', error);
        showError(error.message);
        throw error;
    }
}

// Show error message to user
function showError(message) {
    // You can implement a more sophisticated error notification system here
    alert(`Error: ${message}`);
}

// Show success message to user
function showSuccess(message) {
    // You can implement a more sophisticated success notification system here
    alert(`Success: ${message}`);
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Format date
function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

// Export functions that will be used in other files
window.appUtils = {
    fetchData,
    showError,
    showSuccess,
    formatCurrency,
    formatDate
};
