// Sample participants data
let participants = [];
let Dataloaded = false;

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsContainer = document.getElementById('resultsContainer');
const loadingSpinner = document.getElementById('loadingSpinner');

// Search on button click
searchBtn.addEventListener('click', performSearch);

// Search on Enter key
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
});

function performSearch() {
    const query = searchInput.value.trim();
    
    if (query.length === 0) {
        showMessage('Please enter a phone number or name to search', 'warning');
        return;
    }

    showLoading();
    
    setTimeout(() => {
        let results = [];
        
        // Check if query is numeric (phone number)
        if (/^\d+$/.test(query)) {
            // Check if it's exactly 10 digits
            if (query.length !== 10) {
                hideLoading();
                showMessage('Please enter a complete 10-digit phone number', 'warning');
                return;
            }
            // Search by exact phone number match
            results = participants.filter(p => p.phone === query);
            
            // If no results found with valid 10-digit number
            if (results.length === 0) {
                hideLoading();
                showMessage('No participant found with this phone number. Please verify your details and try again.', 'error');
                return;
            }
        } else {
            // Search by name
            if (query.length < 2) {
                hideLoading();
                showMessage('Please enter at least 2 characters to search by name', 'warning');
                return;
            }
            const queryLower = query.toLowerCase();
            results = participants.filter(p => 
                p.name.toLowerCase().includes(queryLower)
            );
            
            // If no results found with name search
            if (results.length === 0) {
                hideLoading();
                showMessage('No participant found with this name. Please verify your details and try again.', 'error');
                return;
            }
        }
        
        displayResults(results);
    }, 400);
}

function displayResults(results) {
    hideLoading();
    clearResults();

    const container = document.createElement('div');
    container.className = 'fade-in';

    if (results.length > 1) {
        const header = document.createElement('div');
        header.className = 'mb-4 sm:mb-5 text-center';
        header.innerHTML = `
            <span class="inline-block bg-teal-100 text-teal-700 text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 rounded-full border border-teal-200">
                ${results.length} participants found
            </span>
        `;
        container.appendChild(header);
    }

    const grid = document.createElement('div');
    grid.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5';
    
    results.forEach((participant) => {
        const card = createResultCard(participant);
        grid.appendChild(card);
    });
    
    container.appendChild(grid);
    resultsContainer.appendChild(container);
}

function createResultCard(participant) {
    const card = document.createElement('div');
    card.className = 'result-card bg-white rounded-lg shadow-sm border border-gray-200 p-5 sm:p-6';
    
    const maskedPhone = '******' + participant.phone.slice(-4);
    
    card.innerHTML = `
        <div>
            <div class="text-center mb-4 sm:mb-5">
                <div class="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-2">Bib Number</div>
                <div class="bib-number">${participant.bibNumber}</div>
            </div>
            
            <div class="border-t border-gray-200 pt-4 sm:pt-5 space-y-3 sm:space-y-4">
                <div>
                    <div class="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Name</div>
                    <div class="text-lg sm:text-xl font-bold text-gray-900">${participant.name}</div>
                </div>
                
                <div class="grid grid-cols-2 gap-2 sm:gap-3">
                    <div class="bg-teal-50 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 border border-teal-100">
                        <div class="text-xs text-teal-700 font-semibold mb-1">Category</div>
                        <div class="text-base sm:text-lg font-bold text-teal-900">${participant.category}</div>
                    </div>
                    <div class="bg-gray-50 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-100">
                        <div class="text-xs text-gray-600 font-semibold mb-1">Phone</div>
                        <div class="text-xs sm:text-sm font-mono font-bold text-gray-900">${maskedPhone}</div>
                    </div>
                </div>
                
                <div class="text-center pt-2">
                    <span class="inline-flex items-center gap-1.5 bg-teal-50 text-teal-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-teal-200">
                        <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                        </svg>
                        Registered
                    </span>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

function showMessage(message, type) {
    clearResults();
    const messageDiv = document.createElement('div');
    messageDiv.className = 'fade-in';
    
    let bgColor, borderColor, textColor, icon;
    
    if (type === 'error') {
        bgColor = 'bg-red-50';
        borderColor = 'border-red-200';
        textColor = 'text-red-800';
        icon = `<svg class="w-5 h-5 text-red-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
        </svg>`;
    } else {
        bgColor = 'bg-yellow-50';
        borderColor = 'border-yellow-200';
        textColor = 'text-yellow-800';
        icon = `<svg class="w-5 h-5 text-yellow-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/>
        </svg>`;
    }
    
    messageDiv.innerHTML = `
        <div class="bg-white rounded-lg shadow-sm border-2 ${borderColor} p-4 sm:p-5">
            <div class="flex items-start gap-3">
                ${icon}
                <p class="text-xs sm:text-sm font-medium ${textColor}">${message}</p>
            </div>
        </div>
    `;
    
    resultsContainer.appendChild(messageDiv);
}

function showLoading() {
    clearResults();
    searchBtn.disabled = true;
    loadingSpinner.classList.remove('hidden');
}

function hideLoading() {
    searchBtn.disabled = false;
    loadingSpinner.classList.add('hidden');
}

function clearResults() {
    resultsContainer.innerHTML = '';
}

// Load participants from external JSON
async function loadParticipants() {
    try {
        const response = await fetch('participants.json');
        if (response.ok) {
            const data = await response.json();
            participants = data;
            Dataloaded = true;
            console.log(`✅ Loaded ${participants.length} participants from participants.json`);
        }
    } catch (error) {
        console.log('⚠️ participants.json not found. Using empty data. Add participants.json for production.');
        console.log('📝 Expected format: [{"name":"John Doe","phone":"9876543210","bibNumber":"001","category":"5K"}]');
    }
}

// Initialize
loadParticipants();
searchInput.focus();