from flask import Flask, render_template, jsonify, request, session
import secrets

app = Flask(__name__)
app.secret_key = secrets.token_hex(16)

def check_winner(board):
    """Check if there's a winner on the board"""
    # Check rows
    for i in range(0, 9, 3):
        if board[i] == board[i+1] == board[i+2] and board[i] != '':
            return board[i]

    # Check columns
    for i in range(3):
        if board[i] == board[i+3] == board[i+6] and board[i] != '':
            return board[i]

    # Check diagonals
    if board[0] == board[4] == board[8] and board[0] != '':
        return board[0]
    if board[2] == board[4] == board[6] and board[2] != '':
        return board[2]

    return None

def is_board_full(board):
    """Check if the board is full"""
    return '' not in board

@app.route('/')
def index():
    """Render the main game page"""
    session['board'] = [''] * 9
    session['current_player'] = 'X'
    return render_template('index.html')

@app.route('/make_move', methods=['POST'])
def make_move():
    """Handle a player's move"""
    data = request.json
    position = data.get('position')

    if 'board' not in session:
        session['board'] = [''] * 9
        session['current_player'] = 'X'

    board = session['board']
    current_player = session['current_player']

    # Check if position is valid
    if position < 0 or position > 8 or board[position] != '':
        return jsonify({'error': 'Invalid move'}), 400

    # Make the move
    board[position] = current_player
    session['board'] = board

    # Check for winner
    winner = check_winner(board)
    if winner:
        return jsonify({
            'board': board,
            'winner': winner,
            'game_over': True
        })

    # Check for draw
    if is_board_full(board):
        return jsonify({
            'board': board,
            'winner': None,
            'game_over': True,
            'draw': True
        })

    # Switch player
    session['current_player'] = 'O' if current_player == 'X' else 'X'

    return jsonify({
        'board': board,
        'current_player': session['current_player'],
        'game_over': False
    })

@app.route('/reset', methods=['POST'])
def reset():
    """Reset the game"""
    session['board'] = [''] * 9
    session['current_player'] = 'X'
    return jsonify({
        'board': session['board'],
        'current_player': session['current_player']
    })

if __name__ == '__main__':
    app.run(debug=True)
