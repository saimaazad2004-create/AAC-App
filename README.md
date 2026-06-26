# 🗣️ AAC - Hindi Voice Communication App

An Augmentative and Alternative Communication (AAC) web application that helps users communicate using symbols with Hindi voice output.

## Features

✅ **Hindi Voice Support** - Press symbols to hear clear Hindi voice output
- Uses Web Speech API with Hindi (India) language support
- Smooth and natural voice pronunciation

✅ **Symbol-Based Communication** - Intuitive button-based interface
- Pre-loaded with 12 common Hindi symbols
- Emoji-based visual representation
- Customizable sentences

✅ **Customize Symbols** - Create and manage your own symbols
- Add custom text and emoji combinations
- Save symbols to localStorage for persistence
- Delete unwanted symbols
- Entire collection saved automatically

✅ **Responsive Design** - Works on all devices
- Desktop, tablet, and mobile friendly
- Touch-optimized interface
- Accessible buttons and controls

✅ **Easy to Use**
- Click symbols to build sentences
- Press "Speak" button or hit Enter to hear the sentence in Hindi
- Press "Clear" button or hit Escape to reset
- No complex setup required

## Default Symbols

| Symbol | Emoji | Hindi |
|--------|-------|-------|
| नमस्ते | 🙏 | Namaste (Hello) |
| हाँ | ✅ | Yes |
| नहीं | ❌ | No |
| धन्यवाद | 🙏 | Thank You |
| कृपया | 🤲 | Please |
| मदद | 🆘 | Help |
| पानी | 💧 | Water |
| खाना | 🍽️ | Food |
| शौचालय | 🚽 | Bathroom |
| दर्द | 😢 | Pain |
| बिस्तर | 🛏️ | Bed |
| डॉक्टर | 👨‍⚕️ | Doctor |

## How to Use

1. **Open the App**: Open `index.html` in a web browser

2. **Select Symbols**:
   - Click any symbol button to add it to your sentence
   - Build your desired message

3. **Speak**:
   - Click the "🔊 Speak" button to hear the sentence in Hindi
   - Or press Enter on your keyboard

4. **Clear**:
   - Click "🗑️ Clear" to reset the sentence
   - Or press Escape

5. **Customize**:
   - Scroll down to "Customize Symbols" section
   - Enter symbol text (e.g., "Hello", "Good Morning")
   - Enter emoji (e.g., "👋", "🌅")
   - Click "➕ Add Symbol"
   - Your custom symbol appears in the grid and is automatically saved

## Technical Details

### Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Speech Synthesis**: Web Speech API
- **Storage**: Browser localStorage
- **Language**: Hindi (hi-IN)

### Browser Support
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Android)

### Voice Quality
- Uses native browser text-to-speech engine
- Hindi language (India) locale: `hi-IN`
- Adjustable rate, pitch, and volume
- Works offline (no internet required after loading)

## File Structure

```
AAC-App/
├── index.html      # Main HTML structure
├── styles.css      # Styling and responsive design
├── script.js       # Core functionality and logic
└── README.md       # This file
```

## Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/saimaazad2004-create/AAC-App.git
   ```

2. Open in browser:
   - Simply double-click `index.html`
   - Or use a local server:
     ```bash
     python -m http.server 8000
     # Then visit http://localhost:8000
     ```

## Data Persistence

- All custom symbols are saved to browser's localStorage
- Symbols persist across browser sessions
- To reset to default symbols, clear browser data or manually delete symbols
- No server required - everything works locally

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Enter | Speak current sentence |
| Escape | Clear sentence |

## Accessibility

- Large, easy-to-tap buttons (touch-friendly)
- Clear visual feedback on button interactions
- High contrast colors for visibility
- Emoji support for visual recognition
- Voice output for auditory communication

## Future Enhancements

- [ ] Add more pre-loaded Hindi phrases
- [ ] Multi-language support
- [ ] Category-based symbol organization
- [ ] Export/Import custom symbols
- [ ] Phrase history
- [ ] User profiles
- [ ] Grammar correction for complex sentences
- [ ] Voice customization options
- [ ] Sound effects for button press

## License

MIT License - Free to use and modify

## Support

For issues, suggestions, or contributions, please create an issue or pull request on GitHub.

## Author

Created for accessibility and communication support
