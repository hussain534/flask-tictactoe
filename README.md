# Flask Tic-Tac-Toe Game

An interactive tic-tac-toe game built with Flask, HTML, CSS, and JavaScript.

## Features

- Interactive web-based tic-tac-toe game
- Beautiful gradient UI with animations
- Real-time game state management
- Win detection and draw handling
- Reset/New Game functionality

## Project Structure

```
flask-tictactoe/
├── app.py                 # Flask application and game logic
├── requirements.txt       # Python dependencies
├── templates/
│   └── index.html        # Game interface HTML
├── static/
│   ├── css/
│   │   └── style.css     # Game styling
│   └── js/
│       └── game.js       # Game interactivity
└── venv/                 # Virtual environment
```

## Installation

1. Navigate to the project directory:
   ```bash
   cd flask-tictactoe
   ```

2. Activate the virtual environment:
   ```bash
   # Windows:
   venv\Scripts\activate

   # Linux/Mac:
   source venv/bin/activate
   ```

3. Install dependencies (already done):
   ```bash
   pip install -r requirements.txt
   ```

## Running the Game

1. Make sure you're in the project directory and the virtual environment is activated

2. Run the Flask application:
   ```bash
   python app.py
   ```

3. Open your web browser and navigate to:
   ```
   http://127.0.0.1:5000
   ```

4. Play the game! Click on any cell to make your move

## How to Play

- Players take turns clicking on empty cells
- Player X always goes first
- The first player to get 3 marks in a row (horizontally, vertically, or diagonally) wins
- If all cells are filled and no player has won, the game is a draw
- Click "New Game" to start over

## Technologies Used

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript
- **Styling**: Custom CSS with gradients and animations
- **State Management**: Flask sessions

Enjoy your game!
