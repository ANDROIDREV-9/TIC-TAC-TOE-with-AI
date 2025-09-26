// Game state constants
const PLAYER_X = 'X';
const PLAYER_O = 'O';
const EMPTY = '';

// Game Tree Node class for AI decision making
class GameTreeNode {
    constructor(board, player, depth = 0, move = null) {
        this.board = [...board]; // Copy of the board state
        this.player = player;    // Player who made the move to reach this state
        this.depth = depth;      // Current depth in the game tree
        this.move = move;        // The move (index) that led to this state
        this.children = [];      // Child nodes
        this.score = null;       // Evaluation score
    }
    
    // Generate all possible next moves
    generateChildren() {
        const nextPlayer = this.player === PLAYER_X ? PLAYER_O : PLAYER_X;
        
        for (let i = 0; i < this.board.length; i++) {
            if (this.board[i] === EMPTY) {
                const newBoard = [...this.board];
                newBoard[i] = this.player;
                
                const childNode = new GameTreeNode(newBoard, nextPlayer, this.depth + 1, i);
                this.children.push(childNode);
            }
        }
        
        return this.children;
    }
}

// Main game class
class TicTacToeGame {
    constructor() {
        this.board = Array(9).fill(EMPTY);
        this.currentPlayer = PLAYER_X; // X starts
        this.gameOver = false;
        this.winner = null;
        this.difficulty = 'medium'; // Default difficulty
        this.stats = {
            wins: 0,
            losses: 0,
            draws: 0
        };
        this.isAIThinking = false;
        this.moveHistory = [];
        
        // DOM elements
        this.cells = document.querySelectorAll('.cell');
        this.statusElement = document.getElementById('status');
        this.resetButton = document.getElementById('reset-button');
        this.difficultySelect = document.getElementById('difficulty');
        this.winsElement = document.getElementById('wins-count');
        this.lossesElement = document.getElementById('losses-count');
        this.drawsElement = document.getElementById('draws-count');
        this.container = document.querySelector('.container');
        
        // Event listeners
        this.cells.forEach((cell, index) => {
            cell.addEventListener('click', () => this.handleCellClick(index));
            
            
            // Add hover effect for empty cells
            cell.addEventListener('mouseenter', () => {
                if (this.board[index] === EMPTY && !this.gameOver && this.currentPlayer === PLAYER_X) {
                    cell.classList.add('hover-x');
                }
            });
            
            cell.addEventListener('mouseleave', () => {
                cell.classList.remove('hover-x');
            });
        });
        
        this.resetButton.addEventListener('click', () => this.resetGame());
        this.difficultySelect.addEventListener('change', (e) => {
            this.difficulty = e.target.value;
            this.showToast(`Difficulty set to ${e.target.value}`);
        });
        
        // Initialize the game
        this.updateStatus();
        this.updateStats();
        
        // Add welcome animation
        this.showWelcomeAnimation();
        
        // Add CSS for new animations
        this.addAnimationStyles();
    }
    
    // Add CSS for animations
    addAnimationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .animate-move {
                animation: cellClick 0.3s ease-out;
            }
            
            @keyframes cellClick {
                0% { transform: scale(0.8); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }
            
            .hover-x::before,
            .hover-x::after {
                content: '';
                position: absolute;
                width: 60%;
                height: 8px;
                background: rgba(255, 75, 43, 0.3);
                border-radius: 5px;
                top: 50%;
                left: 20%;
                transition: all 0.2s ease;
            }
            
            .hover-x::before {
                transform: translateY(-50%) rotate(45deg);
            }
            
            .hover-x::after {
                transform: translateY(-50%) rotate(-45deg);
            }
            
            .toast {
                position: fixed;
                top: 20px;
                left: 50%;
                transform: translateX(-50%) translateY(-20px);
                background: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 12px 24px;
                border-radius: 50px;
                z-index: 1000;
                opacity: 0;
                transition: all 0.3s ease;
                font-family: 'Poppins', sans-serif;
                font-weight: 500;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            }
            
            .reset-animation {
                animation: resetCell 0.3s ease-out;
            }
            
            @keyframes resetCell {
                0% { transform: rotateY(0deg); }
                100% { transform: rotateY(180deg); }
            }
            
            .winner-human {
                animation: winnerHuman 2s ease;
            }
            
            .winner-ai {
                animation: winnerAI 2s ease;
            }
            
            @keyframes winnerHuman {
                0%, 100% { box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2); }
                50% { box-shadow: 0 0 50px rgba(46, 204, 113, 0.8); }
            }
            
            @keyframes winnerAI {
                0%, 100% { box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2); }
                50% { box-shadow: 0 0 50px rgba(231, 76, 60, 0.8); }
            }
            
            .confetti {
                position: absolute;
                width: 10px;
                height: 10px;
                background-color: #f00;
                border-radius: 50%;
                pointer-events: none;
                opacity: 0;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Welcome animation
    showWelcomeAnimation() {
        const title = document.querySelector('h1');
        title.style.opacity = '0';
        title.style.transform = 'translateY(-20px)';
        
        setTimeout(() => {
            title.style.transition = 'all 0.8s ease-out';
            title.style.opacity = '1';
            title.style.transform = 'translateY(0)';
        }, 300);
        
        this.cells.forEach((cell, index) => {
            cell.style.opacity = '0';
            cell.style.transform = 'scale(0.8)';
            
            setTimeout(() => {
                cell.style.transition = 'all 0.5s ease-out';
                cell.style.opacity = '1';
                cell.style.transform = 'scale(1)';
            }, 500 + index * 100);
        });
    }
    
    // Show toast notification
    showToast(message) {
        // Remove existing toast if any
        const existingToast = document.querySelector('.toast');
        if (existingToast) {
            existingToast.remove();
        }
        
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        // Animate in
        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(-50%) translateY(0)';
        }, 10);
        
        // Remove after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(-50%) translateY(-20px)';
            
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }
    
    // Create confetti effect
    createConfetti() {
        const colors = ['#ff4b2b', '#2575fc', '#6a11cb', '#2ecc71', '#f1c40f', '#e74c3c'];
        const container = document.body;
        
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = -10 + 'px';
            confetti.style.transform = 'scale(' + (Math.random() * 0.5 + 0.5) + ')';
            container.appendChild(confetti);
            
            const animationDuration = Math.random() * 3 + 2;
            const animationDelay = Math.random() * 2;
            
            confetti.animate([
                { transform: 'translate3d(0, 0, 0) rotate(0deg)', opacity: 1 },
                { transform: 'translate3d(' + (Math.random() * 200 - 100) + 'px, ' + (window.innerHeight + 100) + 'px, 0) rotate(' + (Math.random() * 720 - 360) + 'deg)', opacity: 0 }
            ], {
                duration: animationDuration * 1000,
                delay: animationDelay * 1000,
                fill: 'forwards'
            });
            
            setTimeout(() => {
                confetti.remove();
            }, (animationDuration + animationDelay) * 1000);
        }
    }
    
    // Handle cell click
    handleCellClick(index) {
        // Ignore if cell is already filled, game is over, or AI is thinking
        if (this.board[index] !== EMPTY || this.gameOver || this.isAIThinking || this.currentPlayer !== PLAYER_X) {
            return;
        }
        
        // Make player's move with animation
        this.animateMove(index, () => {
            // Make player's move
            this.makeMove(index);
            
            // Check game status after player's move
            if (!this.checkGameStatus()) {
                // If game is not over, make AI move
                this.isAIThinking = true;
                this.statusElement.textContent = 'AI is thinking...';
                this.statusElement.classList.add('pulse');
                
                setTimeout(() => {
                    this.statusElement.classList.remove('pulse');
                    this.makeAIMove();
                    this.isAIThinking = false;
                    this.checkGameStatus();
                }, 800);
            }
        });
    }
    
    // Animate a move
    animateMove(index, callback) {
        const cell = this.cells[index];
        cell.classList.add('animate-move');
        
        setTimeout(() => {
            cell.classList.remove('animate-move');
            if (callback) callback();
        }, 300);
    }
    
    // Make a move
    makeMove(index) {
        this.board[index] = this.currentPlayer;
        this.moveHistory.push({
            player: this.currentPlayer,
            position: index
        });
        this.updateBoard();
        this.switchPlayer();
    }
    
    // Make AI move
    makeAIMove() {
        if (this.gameOver) return;
        
        const bestMove = this.getBestMove();
        if (bestMove !== null) {
            this.animateMove(bestMove, () => {
                this.makeMove(bestMove);
            });
        }
    }
    
    // Get best move for AI using Minimax algorithm
    getBestMove() {
        // For easy difficulty, sometimes make a random move
        if (this.difficulty === 'easy' && Math.random() < 0.5) {
            const emptyIndices = this.board.map((cell, index) => cell === EMPTY ? index : null).filter(index => index !== null);
            if (emptyIndices.length > 0) {
                return emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
            }
        }
        
        // Create root node of game tree
        const rootNode = new GameTreeNode([...this.board], this.currentPlayer);
        rootNode.generateChildren();
        
        let bestScore = -Infinity;
        let bestMove = null;
        
        // For each possible move, calculate the minimax score
        for (const child of rootNode.children) {
            const score = this.minimax(child, 0, false, -Infinity, Infinity);
            
            if (score > bestScore) {
                bestScore = score;
                bestMove = child.move;
            }
        }
        
        return bestMove;
    }
    
    // Minimax algorithm with Alpha-Beta pruning
    minimax(node, depth, isMaximizing, alpha, beta) {
        // Terminal conditions
        const winner = this.checkWinner(node.board);
        
        if (winner === PLAYER_X) {
            return -10 + depth; // Player X (human) wins
        }
        
        if (winner === PLAYER_O) {
            return 10 - depth; // Player O (AI) wins
        }
        
        if (this.isBoardFull(node.board)) {
            return 0; // Draw
        }
        
        // Maximum depth for different difficulty levels
        const maxDepth = this.difficulty === 'hard' ? 9 : (this.difficulty === 'medium' ? 3 : 1);
        
        if (depth >= maxDepth) {
            return 0;
        }
        
        // Generate children if not already generated
        if (node.children.length === 0) {
            node.generateChildren();
        }
        
        if (isMaximizing) {
            let maxScore = -Infinity;
            
            for (const child of node.children) {
                const score = this.minimax(child, depth + 1, false, alpha, beta);
                maxScore = Math.max(maxScore, score);
                alpha = Math.max(alpha, score);
                
                if (beta <= alpha) {
                    break; // Beta cut-off
                }
            }
            
            return maxScore;
        } else {
            let minScore = Infinity;
            
            for (const child of node.children) {
                const score = this.minimax(child, depth + 1, true, alpha, beta);
                minScore = Math.min(minScore, score);
                beta = Math.min(beta, score);
                
                if (beta <= alpha) {
                    break; // Alpha cut-off
                }
            }
            
            return minScore;
        }
    }
    
    // Check if there's a winner
    checkWinner(board) {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];
        
        for (const pattern of winPatterns) {
            const [a, b, c] = pattern;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a];
            }
        }
        
        return null;
    }
    
    // Check game status (win, draw, or continue)
    checkGameStatus() {
        const winner = this.checkWinner(this.board);
        
        if (winner) {
            this.gameOver = true;
            this.winner = winner;
            
            if (winner === PLAYER_X) {
                this.stats.wins++;
                this.statusElement.textContent = 'You win!';
                this.showToast('Congratulations! You win! 🎉');
                this.container.classList.add('winner-human');
                this.createConfetti();
                setTimeout(() => this.container.classList.remove('winner-human'), 2000);
            } else {
                this.stats.losses++;
                this.statusElement.textContent = 'AI wins!';
                this.showToast('AI wins this round! 🤖');
                this.container.classList.add('winner-ai');
                setTimeout(() => this.container.classList.remove('winner-ai'), 2000);
            }
            
            this.highlightWinningCells();
            this.updateStats();
            return true;
        } else if (this.isBoardFull(this.board)) {
            this.gameOver = true;
            this.stats.draws++;
            this.statusElement.textContent = 'Draw!';
            this.showToast('It\'s a draw! 🤝');
            this.updateStats();
            return true;
        }
        
        this.updateStatus();
        return false;
    }
    
    // Highlight winning cells
    highlightWinningCells() {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6]             // Diagonals
        ];
        
        for (const pattern of winPatterns) {
            const [a, b, c] = pattern;
            if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
                // Animate winning cells one by one
                setTimeout(() => {
                    this.cells[a].classList.add('win');
                }, 0);
                
                setTimeout(() => {
                    this.cells[b].classList.add('win');
                }, 200);
                
                setTimeout(() => {
                    this.cells[c].classList.add('win');
                }, 400);
                
                break;
            }
        }
    }
    
    // Check if board is full
    isBoardFull(board) {
        return board.every(cell => cell !== EMPTY);
    }
    
    // Switch player
    switchPlayer() {
        this.currentPlayer = this.currentPlayer === PLAYER_X ? PLAYER_O : PLAYER_X;
    }
    
    // Update the board display
    updateBoard() {
        this.cells.forEach((cell, index) => {
            cell.textContent = ''; // Clear text content as we're using CSS for X and O
            cell.classList.remove('x', 'o');
            
            if (this.board[index] === PLAYER_X) {
                cell.classList.add('x');
            } else if (this.board[index] === PLAYER_O) {
                cell.classList.add('o');
            }
        });
    }
    
    // Update game status
    updateStatus() {
        const newStatus = `${this.currentPlayer === PLAYER_X ? 'Your' : 'AI\'s'} turn`;
        
        if (this.statusElement.textContent !== newStatus) {
            this.statusElement.classList.add('pulse');
            this.statusElement.textContent = newStatus;
            
            setTimeout(() => {
                this.statusElement.classList.remove('pulse');
            }, 500);
        }
    }
    
    // Update stats display
    updateStats() {
        // Animate stats update
        const animateValue = (element, start, end, duration) => {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                const value = Math.floor(progress * (end - start) + start);
                element.textContent = value;
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        };
        
        // Get current displayed values
        const currentWins = parseInt(this.winsElement.textContent) || 0;
        const currentLosses = parseInt(this.lossesElement.textContent) || 0;
        const currentDraws = parseInt(this.drawsElement.textContent) || 0;
        
        // Animate to new values
        animateValue(this.winsElement, currentWins, this.stats.wins, 500);
        animateValue(this.lossesElement, currentLosses, this.stats.losses, 500);
        animateValue(this.drawsElement, currentDraws, this.stats.draws, 500);
    }
    
    // Reset the game
    resetGame() {
        // Add reset animation
        this.cells.forEach(cell => {
            cell.classList.add('reset-animation');
        });
        
        setTimeout(() => {
            this.board = Array(9).fill(EMPTY);
            this.currentPlayer = PLAYER_X;
            this.gameOver = false;
            this.winner = null;
            this.moveHistory = [];
            
            this.cells.forEach(cell => {
                cell.textContent = '';
                cell.classList.remove('x', 'o', 'win', 'reset-animation');
            });
            
            this.updateStatus();
            this.showToast('Game reset! Your turn.');
        }, 300);
    }
}

// Initialize the game when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const game = new TicTacToeGame();
});