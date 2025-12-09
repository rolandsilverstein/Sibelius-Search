// Global variables
let allData = [];
let filteredData = [];
let currentPage = 1;
const itemsPerPage = 20;

// Initialize the application
async function init() {
    try {
        const response = await fetch('sibelius_data.json');
        allData = await response.json();
        filteredData = [...allData];
        
        populateFilters();
        displayResults();
        updateStats();
        
        // Add event listeners
        document.getElementById('searchBox').addEventListener('input', debounce(handleSearch, 300));
        document.getElementById('genreFilter').addEventListener('change', handleFilter);
        document.getElementById('labelFilter').addEventListener('change', handleFilter);
        document.getElementById('typeFilter').addEventListener('change', handleFilter);
        document.getElementById('liveFilter').addEventListener('change', handleFilter);
        document.getElementById('resetBtn').addEventListener('click', resetFilters);
        document.getElementById('prevBtn').addEventListener('click', () => changePage(-1));
        document.getElementById('nextBtn').addEventListener('click', () => changePage(1));
        
    } catch (error) {
        document.getElementById('results').innerHTML = 
            '<div class="no-results">Error loading data. Please ensure sibelius_data.json is in the same directory.</div>';
        console.error('Error loading data:', error);
    }
}

// Populate filter dropdowns
function populateFilters() {
    const genres = [...new Set(allData.map(item => item.Genre).filter(Boolean))].sort();
    const labels = [...new Set(allData.map(item => item.Label).filter(Boolean))].sort();
    const types = [...new Set(allData.map(item => item.Type).filter(Boolean))].sort();
    
    populateSelect('genreFilter', genres);
    populateSelect('labelFilter', labels);
    populateSelect('typeFilter', types);
}

function populateSelect(selectId, options) {
    const select = document.getElementById(selectId);
    const defaultOption = select.querySelector('option[value=""]');
    select.innerHTML = '';
    select.appendChild(defaultOption);
    
    options.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option;
        optionElement.textContent = option;
        select.appendChild(optionElement);
    });
}

// Search functionality
function handleSearch() {
    const searchTerm = document.getElementById('searchBox').value.toLowerCase();
    applyFilters(searchTerm);
}

// Filter functionality
function handleFilter() {
    const searchTerm = document.getElementById('searchBox').value.toLowerCase();
    applyFilters(searchTerm);
}

function applyFilters(searchTerm = '') {
    const genreFilter = document.getElementById('genreFilter').value;
    const labelFilter = document.getElementById('labelFilter').value;
    const typeFilter = document.getElementById('typeFilter').value;
    const liveFilter = document.getElementById('liveFilter').value;
    
    filteredData = allData.filter(item => {
        // Text search across all fields
        const matchesSearch = !searchTerm || Object.values(item).some(value => 
            value && value.toString().toLowerCase().includes(searchTerm)
        );
        
        // Genre filter
        const matchesGenre = !genreFilter || item.Genre === genreFilter;
        
        // Label filter
        const matchesLabel = !labelFilter || item.Label === labelFilter;
        
        // Type filter
        const matchesType = !typeFilter || item.Type === typeFilter;
        
        // Live filter
        const matchesLive = !liveFilter || 
            (liveFilter === 'yes' && item['Live?'] && item['Live?'].toString().toLowerCase().includes('yes')) ||
            (liveFilter === 'no' && (!item['Live?'] || !item['Live?'].toString().toLowerCase().includes('yes')));
        
        return matchesSearch && matchesGenre && matchesLabel && matchesType && matchesLive;
    });
    
    currentPage = 1;
    displayResults();
    updateStats();
}

// Display results
function displayResults() {
    const resultsDiv = document.getElementById('results');
    const paginationDiv = document.getElementById('pagination');
    
    if (filteredData.length === 0) {
        resultsDiv.innerHTML = '<div class="no-results">No recordings found matching your criteria.</div>';
        paginationDiv.style.display = 'none';
        return;
    }
    
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageData = filteredData.slice(startIndex, endIndex);
    
    resultsDiv.innerHTML = pageData.map(item => createResultCard(item)).join('');
    
    // Update pagination
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    if (totalPages > 1) {
        paginationDiv.style.display = 'flex';
        document.getElementById('pageInfo').textContent = `Page ${currentPage} of ${totalPages}`;
        document.getElementById('prevBtn').disabled = currentPage === 1;
        document.getElementById('nextBtn').disabled = currentPage === totalPages;
    } else {
        paginationDiv.style.display = 'none';
    }
}

function createResultCard(item) {
    const safeValue = (value) => value && value !== 'null' && value !== 'NaN' ? value : '—';
    
    return `
        <div class="result-card">
            <div class="result-title">${safeValue(item.Title)}</div>
            
            <div class="result-meta">
                ${item.Opus ? `
                    <div class="meta-item">
                        <div class="meta-label">Opus</div>
                        <div class="meta-value">${safeValue(item.Opus)}</div>
                    </div>
                ` : ''}
                ${item.JS ? `
                    <div class="meta-item">
                        <div class="meta-label">JS</div>
                        <div class="meta-value">${safeValue(item.JS)}</div>
                    </div>
                ` : ''}
                ${item.Genre ? `
                    <div class="meta-item">
                        <div class="meta-label">Genre</div>
                        <div class="meta-value">${safeValue(item.Genre)}</div>
                    </div>
                ` : ''}
                ${item.Label ? `
                    <div class="meta-item">
                        <div class="meta-label">Label</div>
                        <div class="meta-value">${safeValue(item.Label)}</div>
                    </div>
                ` : ''}
                ${item.Type ? `
                    <div class="meta-item">
                        <div class="meta-label">Type</div>
                        <div class="meta-value">${safeValue(item.Type)}</div>
                    </div>
                ` : ''}
            </div>
            
            <div class="result-details">
                ${item.Conductor ? `
                    <div class="detail-row">
                        <div class="detail-label">Conductor:</div>
                        <div>${safeValue(item.Conductor)}</div>
                    </div>
                ` : ''}
                ${item.Soloist ? `
                    <div class="detail-row">
                        <div class="detail-label">Soloist:</div>
                        <div>${safeValue(item.Soloist)}</div>
                    </div>
                ` : ''}
                ${item.Orchestra ? `
                    <div class="detail-row">
                        <div class="detail-label">Orchestra:</div>
                        <div>${safeValue(item.Orchestra)}</div>
                    </div>
                ` : ''}
                ${item.Ensemble ? `
                    <div class="detail-row">
                        <div class="detail-label">Ensemble:</div>
                        <div>${safeValue(item.Ensemble)}</div>
                    </div>
                ` : ''}
                ${item.Chorus ? `
                    <div class="detail-row">
                        <div class="detail-label">Chorus:</div>
                        <div>${safeValue(item.Chorus)}</div>
                    </div>
                ` : ''}
                ${item['Recording Date'] ? `
                    <div class="detail-row">
                        <div class="detail-label">Recorded:</div>
                        <div>${safeValue(item['Recording Date'])}</div>
                    </div>
                ` : ''}
                ${item['Issue Date'] ? `
                    <div class="detail-row">
                        <div class="detail-label">Issued:</div>
                        <div>${safeValue(item['Issue Date'])}</div>
                    </div>
                ` : ''}
                ${item['Live?'] ? `
                    <div class="detail-row">
                        <div class="detail-label">Live:</div>
                        <div>${safeValue(item['Live?'])}</div>
                    </div>
                ` : ''}
                ${item.No ? `
                    <div class="detail-row">
                        <div class="detail-label">Catalog No:</div>
                        <div>${safeValue(item.No)}</div>
                    </div>
                ` : ''}
                ${item.Excerpt ? `
                    <div class="detail-row">
                        <div class="detail-label">Excerpt:</div>
                        <div>${safeValue(item.Excerpt)}</div>
                    </div>
                ` : ''}
                ${item.Notes ? `
                    <div class="detail-row">
                        <div class="detail-label">Notes:</div>
                        <div>${safeValue(item.Notes)}</div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

// Update statistics
function updateStats() {
    const count = filteredData.length;
    const total = allData.length;
    const text = count === total 
        ? `Showing all ${total.toLocaleString()} recordings`
        : `Found ${count.toLocaleString()} of ${total.toLocaleString()} recordings`;
    document.getElementById('resultsCount').textContent = text;
}

// Reset all filters
function resetFilters() {
    document.getElementById('searchBox').value = '';
    document.getElementById('genreFilter').value = '';
    document.getElementById('labelFilter').value = '';
    document.getElementById('typeFilter').value = '';
    document.getElementById('liveFilter').value = '';
    
    filteredData = [...allData];
    currentPage = 1;
    displayResults();
    updateStats();
}

// Pagination
function changePage(direction) {
    currentPage += direction;
    displayResults();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Debounce utility
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
