let gameActive = true;
let currentPlayer = 'X';

const cells = document.querySelectorAll('.cell');
const statusDisplay = document.getElementById('status');
const currentPlayerDisplay = document.getElementById('current-player');
const resetBtn = document.getElementById('reset-btn');

// Add click event to each cell
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

// Add click event to reset button
resetBtn.addEventListener('click', resetGame);

async function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    // Check if cell is already filled or game is over
    if (clickedCell.textContent !== '' || !gameActive) {
        return;
    }

    try {
        const response = await fetch('/make_move', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                position: clickedCellIndex
            })
        });

        const data = await response.json();

        if (response.ok) {
            // Update the board
            updateBoard(data.board);

            // Check if game is over
            if (data.game_over) {
                gameActive = false;
                if (data.winner) {
                    statusDisplay.textContent = `Player ${data.winner} wins!`;
                    statusDisplay.classList.add('winner-message');
                } else if (data.draw) {
                    statusDisplay.textContent = "It's a draw!";
                }
            } else {
                // Update current player
                currentPlayer = data.current_player;
                currentPlayerDisplay.textContent = currentPlayer;
            }
        } else {
            console.error('Invalid move:', data.error);
        }
    } catch (error) {
        console.error('Error making move:', error);
    }
}

function updateBoard(board) {
    cells.forEach((cell, index) => {
        const value = board[index];
        cell.textContent = value;

        // Add class for styling
        if (value === 'X') {
            cell.classList.add('x');
        } else if (value === 'O') {
            cell.classList.add('o');
        }

        // Disable cell if filled
        if (value !== '') {
            cell.classList.add('disabled');
        }
    });
}

async function resetGame() {
    try {
        const response = await fetch('/reset', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        const data = await response.json();

        if (response.ok) {
            // Clear all cells
            cells.forEach(cell => {
                cell.textContent = '';
                cell.classList.remove('x', 'o', 'disabled');
            });

            // Reset game state
            gameActive = true;
            currentPlayer = data.current_player;
            currentPlayerDisplay.textContent = currentPlayer;
            statusDisplay.textContent = `Player ${currentPlayer}'s turn`;
            statusDisplay.classList.remove('winner-message');
        }
    } catch (error) {
        console.error('Error resetting game:', error);
    }
}
