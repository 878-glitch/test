document.addEventListener('DOMContentLoaded', () => {
    const chessboard = document.getElementById('chessboard');
    const runButton = document.getElementById('run-simulation');
    const correctCoordInput = document.getElementById('correct-coord');
    const guardOutput = document.getElementById('guard-output');
    const bobOutput = document.getElementById('bob-output');
    const verificationOutput = document.getElementById('verification-output');

    // --- Helper Functions ---
    function coordToIndex(coord) {
        const [row, col] = coord.split('-').map(Number);
        return (row - 1) * 8 + (col - 1);
    }

    function indexToCoord(index) {
        const row = Math.floor(index / 8) + 1;
        const col = (index % 8) + 1;
        return `${row}-${col}`;
    }

    // --- Alice's and Bob's Actions ---
    function aliceAction(correctCoord) {
        // 0 for Heads ('表'), 1 for Tails ('裏')
        let board = Array.from({ length: 64 }, () => Math.round(Math.random()));

        let currentXorSum = 0;
        board.forEach((coin, index) => {
            if (coin === 1) {
                currentXorSum ^= index;
            }
        });

        const correctIndex = coordToIndex(correctCoord);
        const flipIndex = currentXorSum ^ correctIndex;

        // Flip the coin at the calculated index
        board[flipIndex] = 1 - board[flipIndex];

        return board;
    }

    function bobAction(board) {
        let xorSum = 0;
        board.forEach((coin, index) => {
            if (coin === 1) {
                xorSum ^= index;
            }
        });
        return indexToCoord(xorSum);
    }

    // --- DOM Manipulation ---
    function renderBoard(board) {
        chessboard.innerHTML = '';
        for (let i = 0; i < 64; i++) {
            const square = document.createElement('div');
            square.className = 'square';

            const coin = document.createElement('div');
            coin.className = 'coin';
            if (board[i] === 0) {
                coin.classList.add('heads');
                coin.textContent = 'H';
            } else {
                coin.classList.add('tails');
                coin.textContent = 'T';
            }
            square.appendChild(coin);
            chessboard.appendChild(square);
        }
    }

    // --- Event Listener ---
    runButton.addEventListener('click', () => {
        const correctCoordinate = correctCoordInput.value;
        if (!/^[1-8]-[1-8]$/.test(correctCoordinate)) {
            alert('Please enter a valid coordinate in the format "row-col" (e.g., 3-2).');
            return;
        }

        const boardAfterAlice = aliceAction(correctCoordinate);
        const bobDecodedCoordinate = bobAction(boardAfterAlice);

        renderBoard(boardAfterAlice);

        guardOutput.textContent = correctCoordinate;
        bobOutput.textContent = bobDecodedCoordinate;

        if (correctCoordinate === bobDecodedCoordinate) {
            verificationOutput.textContent = 'Successful!';
            verificationOutput.style.color = 'green';
        } else {
            verificationOutput.textContent = 'Failed!';
            verificationOutput.style.color = 'red';
        }
    });

    // Initial render
    runButton.click();
});
