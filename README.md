# Guess My Number! 🎯

A fun and interactive number guessing game built with vanilla JavaScript, HTML, and CSS. Test your intuition and see how quickly you can guess the secret number!

## 🎮 How to Play

1. The game generates a random secret number between **1 and 20**
2. Enter your guess in the input field
3. Click the **"Check!"** button to submit your guess
4. You'll receive feedback:
   - **"Too high!"** or **"high!"** - if your guess is above the secret number
   - **"Too low!"** or **"low!"** - if your guess is below the secret number
   - **"🤞 correct Number!"** - when you guess correctly!
5. Each wrong guess decreases your score by 1 point
6. You start with **20 points** - try to guess the number with as many points remaining as possible!
7. Click **"Again!"** to start a new game

## ✨ Features

- 🎲 Random number generation (1-20)
- 📊 Score tracking system
- 🏆 High score persistence
- 💡 Smart feedback system (different messages based on how close you are)
- 🎨 Visual feedback (background color changes when you win)
- 🔄 Reset functionality to play again

## 📁 Project Structure

```
05-Guess-My-Number/
├── starter/
│   ├── index.html    # Main HTML structure
│   ├── style.css     # Styling and layout
│   └── script.js     # Game logic and interactivity
└── README.md         # This file
```

## 🚀 Getting Started

1. Clone or download this repository
2. Open the `starter/index.html` file in your web browser
3. Start guessing!

**Note:** No build process or dependencies required - just open the HTML file in any modern web browser!

## 🎯 Game Rules

- The secret number is between **1 and 20** (inclusive)
- You have **20 attempts** (points) to guess the number
- Each incorrect guess reduces your score by 1
- If your score reaches 0, you lose the game
- The high score tracks your best performance (highest score when you win)
- Invalid inputs (numbers outside 1-20 or non-numeric values) won't count as guesses

## 🛠️ Technologies Used

- **HTML5** - Structure and markup
- **CSS3** - Styling and visual design
- **Vanilla JavaScript** - Game logic and DOM manipulation

## 📝 Learning Objectives

This project demonstrates:
- DOM manipulation with `querySelector` and `textContent`
- Event handling with `addEventListener`
- Conditional logic and game state management
- Random number generation
- Score tracking and high score persistence
- User input validation
- Dynamic styling changes

## 🎨 Customization Ideas

Feel free to modify the game:
- Change the number range (e.g., 1-100)
- Adjust the starting score
- Add difficulty levels
- Implement a timer
- Add sound effects
- Create different themes


