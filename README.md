# Flappy Bird 2 🐦

A fun, modern recreation of the classic Flappy Bird game built with vanilla JavaScript and HTML5 Canvas!

## Features

✨ **Gameplay**
- Smooth bird physics with gravity and lift mechanics
- Randomly generated pipes with varying gaps
- Collision detection with pipes and ground
- Score tracking and high score persistence
- Game over screen with restart option

🎨 **Visual Design**
- Beautiful gradient background (sky effect)
- Animated bird with eyes and beak
- Green pipes with realistic styling
- Grass ground pattern
- Game over overlay

⌨️ **Controls**
- **SPACE key** - Make the bird flap/jump
- **Mouse Click** - Alternative control to flap
- **Start Button** - Begin the game
- **Restart Button** - Start a new game after game over

💾 **Features**
- High score saved to localStorage
- Responsive design (works on mobile and desktop)
- Smooth 60 FPS game loop

## How to Play

1. Open `index.html` in your web browser
2. Click "Start Game" or press SPACE to begin
3. Press SPACE or click to make the bird flap
4. Avoid the pipes and stay above the ground
5. Each pipe you pass increases your score by 1
6. Try to beat your high score!

## Files

- `index.html` - Main HTML structure
- `style.css` - Styling and responsive design
- `game.js` - Game logic and rendering

## Game Mechanics

- **Bird Physics**: The bird falls due to gravity and jumps when you flap
- **Pipe Generation**: Pipes are randomly generated with varying gap positions
- **Scoring**: You get 1 point for each pipe you successfully pass
- **Collision Detection**: Game ends if you hit a pipe or the ground
- **High Score**: Your best score is saved and displayed

## Technical Details

- Built with vanilla JavaScript (no libraries or frameworks)
- Uses HTML5 Canvas for rendering
- LocalStorage for high score persistence
- RequestAnimationFrame for smooth animation

## Future Enhancements

- Sound effects
- Difficulty levels
- Power-ups
- Leaderboard
- Mobile touch support
- Multiple game themes

---

**Enjoy the game! 🎮**
