// Default symbols
const defaultSymbols = [
    { text: 'नमस्ते', emoji: '🙏', hindi: 'Namaste' },
    { text: 'हाँ', emoji: '✅', hindi: 'Yes' },
    { text: 'नहीं', emoji: '❌', hindi: 'No' },
    { text: 'धन्यवाद', emoji: '🙏', hindi: 'Thank you' },
    { text: 'कृपया', emoji: '🤲', hindi: 'Please' },
    { text: 'मदद', emoji: '🆘', hindi: 'Help' },
    { text: 'पानी', emoji: '💧', hindi: 'Water' },
    { text: 'खाना', emoji: '🍽️', hindi: 'Food' },
    { text: 'शौचालय', emoji: '🚽', hindi: 'Bathroom' },
    { text: 'दर्द', emoji: '😢', hindi: 'Pain' },
    { text: 'बिस्तर', emoji: '🛏️', hindi: 'Bed' },
    { text: 'डॉक्टर', emoji: '👨‍⚕️', hindi: 'Doctor' }
];

let currentSentence = [];
let userSymbols = [];

// Initialize app
function init() {
    loadUserSymbols();
    renderSymbols();
    updateSentenceDisplay();
}

// Load user symbols from localStorage
function loadUserSymbols() {
    const saved = localStorage.getItem('userSymbols');
    if (saved) {
        userSymbols = JSON.parse(saved);
    } else {
        userSymbols = [...defaultSymbols];
        saveUserSymbols();
    }
}

// Save user symbols to localStorage
function saveUserSymbols() {
    localStorage.setItem('userSymbols', JSON.stringify(userSymbols));
}

// Render symbol buttons
function renderSymbols() {
    const symbolGrid = document.getElementById('symbolGrid');
    symbolGrid.innerHTML = '';

    userSymbols.forEach((symbol, index) => {
        const btn = document.createElement('button');
        btn.className = 'symbol-btn';
        btn.innerHTML = `
            <span class="symbol-emoji">${symbol.emoji}</span>
            <span class="symbol-text">${symbol.text}</span>
            <button class="btn-delete-symbol" onclick="deleteSymbol(event, ${index})">✕</button>
        `;
        btn.onclick = (e) => {
            if (e.target.closest('.btn-delete-symbol')) return;
            addToSentence(symbol.text, symbol.hindi);
        };
        symbolGrid.appendChild(btn);
    });

    renderSavedSymbolsList();
}

// Add symbol to sentence
function addToSentence(text, hindi) {
    currentSentence.push({ text, hindi });
    updateSentenceDisplay();
}

// Update sentence display
function updateSentenceDisplay() {
    const display = document.getElementById('currentSentence');
    const sentenceText = currentSentence.map(s => s.text).join(' ');
    display.textContent = sentenceText || 'Ready to speak...';
}

// Speak sentence using Hindi voice
function speakSentence() {
    if (currentSentence.length === 0) {
        alert('Please select symbols first!');
        return;
    }

    // Combine all Hindi text
    const hindiText = currentSentence.map(s => s.hindi).join(' ');
    
    // Use Web Speech API with Hindi language
    const utterance = new SpeechSynthesisUtterance(hindiText);
    utterance.lang = 'hi-IN'; // Hindi (India)
    utterance.rate = 0.9; // Slightly slower for clarity
    utterance.pitch = 1;
    utterance.volume = 1;

    window.speechSynthesis.cancel(); // Cancel any ongoing speech
    window.speechSynthesis.speak(utterance);
}

// Clear sentence
function clearSentence() {
    currentSentence = [];
    updateSentenceDisplay();
    window.speechSynthesis.cancel();
}

// Add custom symbol
function addSymbol() {
    const nameInput = document.getElementById('symbolName');
    const emojiInput = document.getElementById('symbolEmoji');

    const text = nameInput.value.trim();
    const emoji = emojiInput.value.trim();

    if (!text || !emoji) {
        alert('Please enter both symbol text and emoji!');
        return;
    }

    // Convert text to Hindi if it's in English
    const hindiText = text; // Keep original, or add translation logic

    userSymbols.push({
        text: text,
        emoji: emoji,
        hindi: text
    });

    saveUserSymbols();
    renderSymbols();

    nameInput.value = '';
    emojiInput.value = '';

    alert(`✅ Symbol "${text}" added successfully!`);
}

// Delete symbol
function deleteSymbol(event, index) {
    event.stopPropagation();
    
    if (confirm(`Delete "${userSymbols[index].text}"?`)) {
        userSymbols.splice(index, 1);
        saveUserSymbols();
        renderSymbols();
    }
}

// Render saved symbols list
function renderSavedSymbolsList() {
    const symbolsList = document.getElementById('symbolsList');
    symbolsList.innerHTML = '';

    if (userSymbols.length === 0) {
        symbolsList.innerHTML = '<p style="color: #999;">No symbols yet. Add one above!</p>';
        return;
    }

    userSymbols.forEach((symbol, index) => {
        const item = document.createElement('div');
        item.className = 'symbol-item';
        item.innerHTML = `
            <div class="symbol-item-emoji">${symbol.emoji}</div>
            <div class="symbol-item-name">${symbol.text}</div>
            <button class="btn-delete-item" onclick="deleteSymbol(event, ${index})">✕</button>
        `;
        symbolsList.appendChild(item);
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        speakSentence();
    } else if (e.key === 'Escape') {
        clearSentence();
    }
});

// Initialize on page load
window.addEventListener('load', init);