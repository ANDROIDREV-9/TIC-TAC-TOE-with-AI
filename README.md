# Tic Tac Toe with Game Tree AI

A modern, interactive Tic Tac Toe game featuring an intelligent AI opponent powered by the Minimax algorithm with Alpha-Beta pruning.

![Tic Tac Toe Game](https://i.imgur.com/placeholder-image.png)

## 🎮 Features

- **Sleek, Modern UI**: Beautiful gradient backgrounds, glass-like effects, and smooth animations
- **Smart AI Opponent**: Powered by the Minimax algorithm with Alpha-Beta pruning
- **Multiple Difficulty Levels**: Choose from Easy, Medium, Hard, and Impossible modes
- **Interactive Gameplay**: Animated moves, visual feedback, and hover effects
- **Game Statistics**: Track your wins, losses, and draws
- **Responsive Design**: Works on desktop and mobile devices
- **Visual Feedback**: Winning animations, toast notifications, and confetti celebrations

## 🧠 AI Implementation

The game uses a sophisticated AI implementation based on:

- **Game Tree Data Structure**: Represents all possible game states
- **Minimax Algorithm**: Determines the optimal move by evaluating future game states
- **Alpha-Beta Pruning**: Optimizes the search by eliminating branches that won't affect the final decision
- **Difficulty Levels**: Controls the depth of the search tree and introduces randomness for easier levels

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies or installations required

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/tic-tac-toe-ai.git
   ```

2. Navigate to the project directory:
   ```bash
   cd tic-tac-toe-ai
   ```

3. Open `index.html` in your browser or use a local server:
   ```bash
   # Using Python's built-in HTTP server
   python -m http.server 8000
   ```

4. Visit `http://localhost:8000` in your browser

## 🎯 How to Play

1. The game starts with you as Player X
2. Click on any empty cell to make your move
3. The AI (Player O) will automatically make its move
4. The first player to get three of their marks in a row (horizontally, vertically, or diagonally) wins
5. If all cells are filled and no player has three in a row, the game ends in a draw
6. Use the "New Game" button to reset the board at any time
7. Change the AI difficulty using the dropdown menu

## 🧩 Project Structure

- `index.html`: Main HTML structure
- `style.css`: Styling and animations
- `game.js`: Game logic and AI implementation
  - `GameTreeNode`: Class for representing game states
  - `TicTacToeGame`: Main game class with UI interaction and game logic

## 🔍 Technical Details

### Game Tree Implementation

The game uses a tree data structure where:
- Each node represents a board state
- Children nodes represent possible next moves
- The tree is generated dynamically during gameplay

### Minimax Algorithm

The AI uses the Minimax algorithm to:
1. Build a game tree to a certain depth
2. Evaluate terminal states (win, loss, draw)
3. Propagate values up the tree
4. Choose the move with the maximum value

### Alpha-Beta Pruning

To optimize performance, the implementation includes Alpha-Beta pruning which:
- Reduces the number of nodes evaluated
- Maintains the same decision quality
- Allows for deeper searches in the same amount of time

### Difficulty Levels

- **Easy**: Limited search depth (1) with 50% random moves
- **Medium**: Moderate search depth (3)
- **Hard**: Deep search (5)
- **Impossible**: Maximum search depth (9) - unbeatable

## 🎨 UI Features

- **Animated X and O**: Custom-designed player symbols with animations
- **Winning Highlight**: Visual indication of the winning combination
- **Toast Notifications**: Informative messages about game events
- **Confetti Effect**: Celebration animation when the player wins
- **Hover Effects**: Visual feedback when hovering over cells
- **Animated Statistics**: Counters for wins, losses, and draws

## 🛠️ Future Improvements

- Add sound effects for moves and game events
- Implement a move history and undo functionality
- Add a two-player mode
- Create a mobile app version
- Implement additional AI algorithms for comparison

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by classic Tic Tac Toe games
- AI implementation based on game theory principles
- UI design inspired by modern web applications

---

Created by : Aniruddha 