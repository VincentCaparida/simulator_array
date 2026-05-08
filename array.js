let array = [];

function renderArray() {
    const container = document.getElementById('arrayContainer');
    const stats = document.getElementById('stats');
    
    if (array.length === 0) {
        container.innerHTML = '<div class="empty-state">Array is empty. Add some numbers!</div>';
        stats.innerHTML = 'Length: 0 | Waiting for numbers...';
        return;
    }

    container.innerHTML = array.map((val, idx) => `
        <div class="array-element">
            <span class="index">[${idx}]</span>
            <span class="value">${val}</span>
            <button class="remove-btn" onclick="removeElement(${idx})">×</button>
        </div>
    `).join('');

    // Update stats
    const sum = array.reduce((a, b) => a + b, 0);
    const avg = (sum / array.length).toFixed(2);
    const min = Math.min(...array);
    const max = Math.max(...array);
    stats.innerHTML = `
        <strong>Length:</strong> ${array.length} | 
        <strong>Sum:</strong> ${sum} | 
        <strong>Avg:</strong> ${avg} | 
        <strong>Min:</strong> ${min} | 
        <strong>Max:</strong> ${max}
    `;
}

function addElement() {
    const input = document.getElementById('inputValue');
    const value = parseFloat(input.value);
    
    if (isNaN(value)) {
        alert('Please enter a valid number');
        return;
    }
    
    array.push(value);
    input.value = '';
    input.focus();
    renderArray();
}

function removeElement(index) {
    array.splice(index, 1);
    renderArray();
}

function clearArray() {
    array = [];
    renderArray();
}

// Theme toggle
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    
    if (currentTheme === 'light') {
        body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'dark');
    } else {
        body.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
}

// Load saved theme
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
    }
}

// Allow Enter key to add element
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('inputValue').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addElement();
        }
    });

    loadTheme();
    renderArray();
});
