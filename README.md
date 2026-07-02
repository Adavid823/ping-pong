# 🏓 Ping Pong Game

A modern, feature-rich Ping Pong game built with HTML, CSS, and JavaScript. Play against the computer with adjustable difficulty levels or challenge a friend in two-player mode.
https://adavid823.github.io/ping-pong/
## Features

- **Two Game Modes**
  - 🤖 **Play vs Computer** - Test your skills against an AI opponent
  - 👥 **Two Players** - Play locally with a friend on the same keyboard

- **Difficulty Levels** (for Computer mode)
  - **Easy** - Slower AI with higher reaction delay and error margin
  - **Medium** - Balanced AI speed and accuracy
  - **Hard** - Fast, precise AI that provides a real challenge

- **Score System**
  - Real-time score tracking for both players
  - Clear scoreboard with player labels
  - 60-second timed matches with win, lose, or draw outcomes
  - Result popup displayed at the end of each match

- **Modern UI**
  - Clean menu interface for game selection
  - Responsive design with smooth animations
  - Visual feedback for selected options
  - Animated result popup with Play Again and Back to Menu options
  - Back-to-menu functionality during gameplay

## How to Play

### Starting the Game

1. Open `index.html` in a web browser
2. Select your preferred game mode from the menu:
   - Click "🤖 Play vs Computer" for single-player mode
   - Click "👥 Two Players" for local multiplayer
3. If playing vs Computer, select a difficulty level (Easy, Medium, or Hard)
4. Click "▶ START GAME" to begin

### Controls

#### Player 1 (Left Paddle)
- **W** - Move paddle up
- **S** - Move paddle down

#### Player 2 (Right Paddle)
- **↑ (Arrow Up)** - Move paddle up
- **↓ (Arrow Down)** - Move paddle down

### Game Rules

- The ball bounces off the top and bottom walls
- Hit the ball with your paddle to send it to the opponent
- If the ball passes your paddle and hits the wall behind you, your opponent scores
- The game continues indefinitely - play until you decide to return to the menu
- Click "← Back to Menu" at any time to return to the main menu and start a new game

## Game Mechanics

### Ball Physics
- Faster base ball speed for more intense gameplay
- Ball speed increases by 5% after each paddle hit
- Ball angle changes based on where it hits the paddle (edges create steeper angles)
- Random initial direction and angle for variety

### AI Behavior (Computer Mode)
The AI difficulty affects three parameters:
- **AI Speed**: How fast the paddle can move
- **Reaction Delay**: How quickly the AI responds to ball movement
- **Error Margin**: How much the AI may miss the perfect ball position

| Difficulty | AI Speed | Reaction Delay | Error Margin |
|------------|----------|----------------|--------------|
| Easy       | 3        | 20px           | 30px         |
| Medium     | 5        | 10px           | 15px         |
| Hard       | 8        | 5px            | 5px          |

## Technical Details

### Technologies Used
- **HTML5** - Canvas element for game rendering
- **CSS3** - Styling and animations
- **JavaScript (ES6+)** - Game logic and interactivity

### File Structure
```
simple-ping-pong-game-main/
├── index.html      # Main HTML structure with menu and game pages
├── style.css       # Styling for menu, game interface, and animations
├── script.js       # Game logic, AI implementation, and event handling
└── README.md       # Project documentation
```

### Key Components

#### HTML Structure
- **Menu Page**: Game mode selection and difficulty options
- **Game Page**: Canvas, scoreboard, timer, player labels, and controls info
- **Result Popup**: Win/lose/draw overlay with final score and action buttons
- **Responsive layout** that centers content on screen

#### CSS Features
- Flexbox for layout management
- CSS transitions for smooth button hover effects
- Custom styling for selected states
- Dark theme with high contrast for better visibility

#### JavaScript Architecture
- **Game State Management**: Tracks mode, difficulty, scores, and running state
- **Event Handling**: Keyboard input for paddle control, button clicks for menu navigation
- **Game Loop**: Uses `requestAnimationFrame` for smooth 60fps rendering
- **Collision Detection**: AABB (Axis-Aligned Bounding Box) for paddle-ball collisions
- **AI Logic**: Difficulty-based paddle movement with randomized error margins

## Setup Instructions

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies or installations required

### Running the Game

1. **Clone or download** the project files
2. **Navigate** to the project directory
3. **Open** `index.html` in your web browser
   - Double-click the file, or
   - Right-click and select "Open with" → your preferred browser
4. **Start playing** using the menu interface

### Alternative: Local Server (Optional)
If you prefer running through a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server installed)
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## Customization

### Adjusting Game Parameters

Edit the constants in `script.js`:

```javascript
const paddleWidth = 12;      // Paddle width in pixels
const paddleHeight = 80;     // Paddle height in pixels
const paddleMargin = 12;     // Distance from wall
const ballSize = 14;         // Ball diameter in pixels
const ballBaseSpeedX = 8;    // Horizontal ball speed
const ballBaseSpeedY = 5;    // Vertical ball speed base
const gameDuration = 60;     // Match length in seconds
```

### Modifying Difficulty Settings

Edit the `difficultySettings` object in `script.js` (lines 32-36):

```javascript
const difficultySettings = {
  easy: { aiSpeed: 3, aiReactionDelay: 20, aiErrorMargin: 30 },
  medium: { aiSpeed: 5, aiReactionDelay: 10, aiErrorMargin: 15 },
  hard: { aiSpeed: 8, aiReactionDelay: 5, aiErrorMargin: 5 }
};
```

### Changing Canvas Size

Modify the canvas dimensions in `index.html` (line 48):

```html
<canvas id="pong" width="800" height="400"></canvas>
```

## Browser Compatibility

- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

Tested on modern browsers. May require polyfills for older browsers.

## Future Enhancements

Potential features for future versions:
- Sound effects for paddle hits and scoring
- Pause/resume functionality
- Adjustable match duration
- Power-ups and special abilities
- Online multiplayer mode
- High score tracking with local storage

## License

This project is open source and available for educational purposes.

## Credits

Created as a simple yet engaging ping pong game demonstrating HTML5 Canvas, CSS3 styling, and JavaScript game development fundamentals.
