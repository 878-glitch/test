import random

# Helper functions to convert between coordinate notations

def coord_to_index(coord):
    """Converts coordinate string 'row-col' to an integer index (0-63)."""
    row, col = map(int, coord.split('-'))
    return (row - 1) * 8 + (col - 1)

def index_to_coord(index):
    """Converts an integer index (0-63) to coordinate string 'row-col'."""
    row = index // 8 + 1
    col = index % 8 + 1
    return f"{row}-{col}"

def Alice_action(correct_coord):
    """
    Generates a random board and flips one coin to encode the correct coordinate.
    'H' (Heads) is represented by 0, 'T' (Tails) by 1.
    """
    # Generate a random board state (list of 64 0s or 1s)
    board = [random.choice([0, 1]) for _ in range(64)]

    # Calculate the XOR sum of the indices of all tails-up coins
    current_xor_sum = 0
    for i in range(64):
        if board[i] == 1:
            current_xor_sum ^= i

    # Get the index of the correct square
    correct_index = coord_to_index(correct_coord)

    # Determine which coin to flip
    flip_index = current_xor_sum ^ correct_index

    # Flip the coin at the calculated index
    board[flip_index] = 1 - board[flip_index] # Flips 0 to 1 and 1 to 0

    # Format the board for output as requested in the image (表裏)
    formatted_board = ""
    for i in range(8):
        row_str = "".join(["裏" if coin == 1 else "表" for coin in board[i*8:(i+1)*8]])
        formatted_board += row_str + "\n"

    return formatted_board.strip()

def Bob_action(board_str):
    """
    Reads the board state and determines the correct square's coordinate.
    """
    # Convert the formatted board string back to a list of 0s and 1s
    board = []
    rows = board_str.strip().split('\n')
    for row in rows:
        for char in row:
            board.append(1 if char == "裏" else 0)

    # Calculate the XOR sum of the indices of all tails-up coins
    xor_sum = 0
    for i in range(64):
        if board[i] == 1:
            xor_sum ^= i

    # Convert the resulting index back to a coordinate string
    return index_to_coord(xor_sum)

# Verification
if __name__ == "__main__":
    # The guard gives Alice the "correct" coordinate
    correct_coordinate = "3-2"

    # Alice takes her action
    board_after_alice = Alice_action(correct_coordinate)

    # Bob takes his action
    bob_decoded_coordinate = Bob_action(board_after_alice)

    # Verify Bob's result
    print(f"The guard points to: {correct_coordinate}")
    print("Alice receives the board and flips one coin.")
    print("Bob sees the final board:")
    print(board_after_alice)
    print(f"\nBob decodes the position as: {bob_decoded_coordinate}")

    assert correct_coordinate == bob_decoded_coordinate

    print("\nVerification successful: Bob correctly identified the square!")
