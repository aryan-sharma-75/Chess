console.log("Chess game project started ");
let div = document.getElementById("chessboard");
const turnDisplay = document.querySelector("#turn-display");
let square = div;

let currentTurn = "white";
let gameOver = false;
let lastMove = null;
let promotionPending = false;
let pendingPromotionPawn = null;
let moveHistory = [];
const moveList = document.querySelector("#move-list");
const capturedWhite = document.querySelector("#captured-white");
const capturedBlack = document.querySelector("#captured-black");

const pieceNotation = {
    king: "K",
    queen: "Q",
    rook: "R",
    bishop: "B",
    knight: "N",
    pawn: ""
};

function getSquareName(position) {
    let row = Math.floor(position / 8);
    let col = position % 8;

    let colNum = String.fromCharCode(col + 97);
    let rowNum = 8 - row;

    return colNum + rowNum;
}

// Rendering chess board
function createBoard() {
    for (let i = 1; i <= 8; i++) {
        for (let j = 1; j <= 8; j++) {
            square = document.createElement("div");
            square.classList.add("square");
            div.appendChild(square);
            // square.style.width = "70px";
            // square.style.height = "70px";

            if ((i + j) % 2 === 0) {
                square.style.backgroundColor = "#eeeed2";
            } else {
                square.style.backgroundColor = "#769656";
            }
        }
    }
}
createBoard();

// pieces information
let pieces = [
    // king
    {
        color: "white",
        type: "king",
        image: "images/pieces/white/king.png",
        position: 60
    },
    {
        color: "black",
        type: "king",
        image: "images/pieces/black/king.png",
        position: 4
    },
    // queen
    {
        color: "white",
        type: "queen",
        image: "images/pieces/white/queen.png",
        position: 59
    },
    {
        color: "black",
        type: "queen",
        image: "images/pieces/black/queen.png",
        position: 3
    },
    // rook
    {
        color: "white",
        type: "rook",
        image: "images/pieces/white/rook.png",
        position: 63
    },
    {
        color: "white",
        type: "rook",
        image: "images/pieces/white/rook.png",
        position: 56
    },
    {
        color: "black",
        type: "rook",
        image: "images/pieces/black/rook.png",
        position: 7
    },
    {
        color: "black",
        type: "rook",
        image: "images/pieces/black/rook.png",
        position: 0
    },
    // knight
    {
        color: "white",
        type: "knight",
        image: "images/pieces/white/knight.png",
        position: 62
    },
    {
        color: "white",
        type: "knight",
        image: "images/pieces/white/knight.png",
        position: 57
    },
    {
        color: "black",
        type: "knight",
        image: "images/pieces/black/knight.png",
        position: 6
    },
    {
        color: "black",
        type: "knight",
        image: "images/pieces/black/knight.png",
        position: 1
    },
    //bishop
    {
        color: "white",
        type: "bishop",
        image: "images/pieces/white/bishop.png",
        position: 61
    },
    {
        color: "white",
        type: "bishop",
        image: "images/pieces/white/bishop.png",
        position: 58
    },
    {
        color: "black",
        type: "bishop",
        image: "images/pieces/black/bishop.png",
        position: 5
    },
    {
        color: "black",
        type: "bishop",
        image: "images/pieces/black/bishop.png",
        position: 2
    },
    // white pawn 
    {
        color: "white",
        type: "pawn",
        image: "images/pieces/white/pawn.png",
        position: 55
    },
    {
        color: "white",
        type: "pawn",
        image: "images/pieces/white/pawn.png",
        position: 54
    },
    {
        color: "white",
        type: "pawn",
        image: "images/pieces/white/pawn.png",
        position: 53
    },
    {
        color: "white",
        type: "pawn",
        image: "images/pieces/white/pawn.png",
        position: 52
    },
    {
        color: "white",
        type: "pawn",
        image: "images/pieces/white/pawn.png",
        position: 51
    },
    {
        color: "white",
        type: "pawn",
        image: "images/pieces/white/pawn.png",
        position: 50
    },
    {
        color: "white",
        type: "pawn",
        image: "images/pieces/white/pawn.png",
        position: 49
    },
    {
        color: "white",
        type: "pawn",
        image: "images/pieces/white/pawn.png",
        position: 48
    },
    // black pawn 
    {
        color: "black",
        type: "pawn",
        image: "images/pieces/black/pawn.png",
        position: 8
    },
    {
        color: "black",
        type: "pawn",
        image: "images/pieces/black/pawn.png",
        position: 9
    },
    {
        color: "black",
        type: "pawn",
        image: "images/pieces/black/pawn.png",
        position: 10
    },
    {
        color: "black",
        type: "pawn",
        image: "images/pieces/black/pawn.png",
        position: 11
    },
    {
        color: "black",
        type: "pawn",
        image: "images/pieces/black/pawn.png",
        position: 12
    },
    {
        color: "black",
        type: "pawn",
        image: "images/pieces/black/pawn.png",
        position: 13
    },
    {
        color: "black",
        type: "pawn",
        image: "images/pieces/black/pawn.png",
        position: 14
    },
    {
        color: "black",
        type: "pawn",
        image: "images/pieces/black/pawn.png",
        position: 15
    },
];

function isKingInCheck(color) {

    let king = div.querySelector(
        `img[data-type="king"][data-color="${color}"]`
    );

    if (king === null) {
        return false;
    }

    let kingSquare = king.parentElement;
    let kingPosition = Array.from(div.children).indexOf(kingSquare);

    let opponentColor = color === "white" ? "black" : "white";

    return isSquareAttacked(kingPosition, opponentColor);
}
function isSquareAttacked(position, attackerColor) {

    let attackerPieces = div.querySelectorAll(
        `img[data-color="${attackerColor}"]`
    );

    for (let piece of attackerPieces) {

        let pieceType = piece.dataset.type;

        if (pieceType === "pawn") {

            let piecePosition = Array.from(div.children).indexOf(piece.parentElement);
            let pieceColumn = piecePosition % 8;

            if (attackerColor === "white") {

                if (pieceColumn < 7 && position === piecePosition - 7) {
                    return true;
                }

                if (pieceColumn > 0 && position === piecePosition - 9) {
                    return true;
                }
            }
            else {

                if (pieceColumn > 0 && position === piecePosition + 7) {
                    return true;
                }

                if (pieceColumn < 7 && position === piecePosition + 9) {
                    return true;
                }
            }
        }

        if (pieceType === "knight") {
            let piecePosition = Array.from(div.children).indexOf(piece.parentElement);

            let row = Math.floor(piecePosition / 8);
            let column = piecePosition % 8;

            let targetRow = Math.floor(position / 8);
            let targetColumn = position % 8;

            let rowDifference = Math.abs(row - targetRow);
            let columnDifference = Math.abs(column - targetColumn);

            if ((rowDifference === 2 && columnDifference === 1) || (rowDifference === 1 && columnDifference === 2)) {
                return true;
            }
        }

        if (pieceType === "bishop") {
            let piecePosition = Array.from(div.children).indexOf(piece.parentElement);

            let row = Math.floor(piecePosition / 8);
            let column = piecePosition % 8;

            let targetRow = Math.floor(position / 8);
            let targetColumn = position % 8;

            let rowDifference = Math.abs(row - targetRow);
            let columnDifference = Math.abs(column - targetColumn);


            if (rowDifference === columnDifference && isValidMove(piecePosition, position, piece)) {
                return true;
            }

        }

        if (pieceType === "rook") {
            let piecePosition = Array.from(div.children).indexOf(piece.parentElement);

            let row = Math.floor(piecePosition / 8);
            let column = piecePosition % 8;

            let targetRow = Math.floor(position / 8);
            let targetColumn = position % 8;

            let rowDifference = Math.abs(row - targetRow);
            let columnDifference = Math.abs(column - targetColumn);


            if ((rowDifference === 0 || columnDifference === 0) && isValidMove(piecePosition, position, piece)) {
                return true;
            }

        }

        if (pieceType === "queen") {
            let piecePosition = Array.from(div.children).indexOf(piece.parentElement);

            let row = Math.floor(piecePosition / 8);
            let column = piecePosition % 8;

            let targetRow = Math.floor(position / 8);
            let targetColumn = position % 8;

            let rowDifference = Math.abs(row - targetRow);
            let columnDifference = Math.abs(column - targetColumn);


            if (((rowDifference === 0 || columnDifference === 0) || (rowDifference === columnDifference)) && isValidMove(piecePosition, position, piece)) {
                return true;
            }
        }

        if (pieceType === "king") {
            let piecePosition = Array.from(div.children).indexOf(piece.parentElement);

            let row = Math.floor(piecePosition / 8);
            let column = piecePosition % 8;

            let targetRow = Math.floor(position / 8);
            let targetColumn = position % 8;

            let rowDifference = Math.abs(row - targetRow);
            let columnDifference = Math.abs(column - targetColumn);


            if (rowDifference <= 1 && columnDifference <= 1 && (rowDifference !== 0 || columnDifference !== 0)) {
                return true;
            }
        }


    }
    return false;
}

function isLegalMove(start, end, piece) {

    // Store original square
    let originalSquare = piece.parentElement;

    let startPosition = Array.from(div.children).indexOf(start);
    let endPosition = Array.from(div.children).indexOf(end);

    let isCastling = (
        piece.dataset.type === "king" &&
        Math.abs(endPosition - startPosition) === 2
    );

    let rookStart = null;
    let rookEnd = null;
    let rook = null;

    if (isCastling) {

        let color = piece.dataset.color;

        if (endPosition > startPosition) {
            rookStart = color === "white" ? 63 : 7;
            rookEnd = endPosition - 1;
        }
        else {
            rookStart = color === "white" ? 56 : 0;
            rookEnd = endPosition + 1;
        }

        rook = div.children[rookStart].querySelector("img");
    }
    // Store captured piece, if any
    let capturedPiece = end.querySelector("img");

    let isEnPassant = (
        piece.dataset.type === "pawn" &&
        canEnPassant(startPosition, endPosition, piece)
    );

    let enPassantCapturedPawn = null;

    if (isEnPassant) {
        enPassantCapturedPawn = div.children[lastMove.end].querySelector("img");
    }

    // Temporarily remove captured piece
    if (capturedPiece !== null) {
        capturedPiece.remove();
    }

    // Temporarily remove En Passant captured pawn
    if (isEnPassant) {
        enPassantCapturedPawn.remove();
    }

    // Temporarily move the piece
    end.appendChild(piece);

    // Temporarily move the rook during castling
    if (isCastling) {
        div.children[rookEnd].appendChild(rook);
    }

    // Check whether own king is in check
    let isCheck = isKingInCheck(piece.dataset.color);

    // Restore original position
    originalSquare.appendChild(piece);

    // Restore rook to its original position
    if (isCastling) {
        div.children[rookStart].appendChild(rook);
    }

    // Restore captured piece
    if (capturedPiece !== null) {
        end.appendChild(capturedPiece);
    }

    // Restore En Passant captured pawn
    if (isEnPassant) {
        div.children[lastMove.end].appendChild(enPassantCapturedPawn);
    }

    // Return result
    return !isCheck;
}

function highlightKingInCheck() {

    let colors = ["white", "black"];

    // Remove previous check highlights
    for (let square of div.children) {
        square.classList.remove("king-in-check");
    }

    colors.forEach(color => {

        let king = div.querySelector(
            `img[data-type="king"][data-color="${color}"]`
        );

        // Highlight king if it is in check
        if (isKingInCheck(color)) {
            king.parentElement.classList.add("king-in-check");
        }

    });
}

function hasAnyLegalMoves(color) {

    let pieces = div.querySelectorAll(`img[data-color="${color}"]`);
    let squares = div.querySelectorAll(".square");

    for (let piece of pieces) {
        for (let square of squares) {
            let start = Array.from(div.children).indexOf(piece.parentElement);
            let end = Array.from(div.children).indexOf(square);

            let targetImage = square.querySelector("img");

            // Don't allow capturing our own pieces
            if (targetImage !== null && targetImage.dataset.color === color) {
                continue;
            }

            if (isValidMove(start, end, piece) && isLegalMove(div.children[start], square, piece)) {
                return true;
            }
        }
    }
    return false;

}

function canCastle(color, side) {

    let king = div.querySelector(`img[data-type="king"][data-color="${color}"]`);

    if (!king || king.dataset.hasMoved === "true") {
        return false;
    }

    let rookPosition;

    if (color === "white" && side === "king") {
        rookPosition = 63;
    }
    else if (color === "white" && side === "queen") {
        rookPosition = 56;
    }
    else if (color === "black" && side === "queen") {
        rookPosition = 0;
    } else if (color === "black" && side === "king") {
        rookPosition = 7;
    }
    else {
        return false;
    }

    let rook = div.children[rookPosition].querySelector("img");

    if (rook === null || rook.dataset.type !== "rook" || rook.dataset.color !== color || rook.dataset.hasMoved === "true") {
        return false;
    }

    let emptySquares = [];

    if (side === "king") {
        emptySquares = color === "white" ? [61, 62] : [5, 6];
    }
    else if (side === "queen") {
        emptySquares = color === "white" ? [57, 58, 59] : [1, 2, 3];
    }

    for (let position of emptySquares) {
        let piece = div.children[position].querySelector("img");

        if (piece !== null) {
            return false;
        }

    }

    if (isKingInCheck(color)) {
        return false;
    }

    let kingPath = [];

    if (side === "king") {
        kingPath = color === "white" ? [61, 62] : [5, 6];
    }
    else if (side === "queen") {
        kingPath = color === "white" ? [59, 58] : [3, 2];
    }

    let opponentColor = color === "white" ? "black" : "white";

    for (let position of kingPath) {

        if (isSquareAttacked(position, opponentColor)) {
            return false;
        }
    }
    return true;
}

function canEnPassant(start, end, piece) {

    if (lastMove === null) {
        return false;
    }

    if (
        lastMove.piece !== "pawn" ||
        !lastMove.isTwoSquareMove ||
        lastMove.color === piece.dataset.color
    ) {
        return false;
    }

    let startRow = Math.floor(start / 8);
    let startCol = start % 8;

    let lastMoveEndRow = Math.floor(lastMove.end / 8);
    let lastMoveEndCol = lastMove.end % 8;

    if (
        startRow !== lastMoveEndRow ||
        Math.abs(startCol - lastMoveEndCol) !== 1
    ) {
        return false;
    }

    let endRow = Math.floor(end / 8);
    let endCol = end % 8;

    if (piece.dataset.color === "white") {
        if (endRow !== startRow - 1) {
            return false;
        }
    }
    else {
        if (endRow !== startRow + 1) {
            return false;
        }
    }

    if (endCol !== lastMoveEndCol) {
        return false;
    }

    let targetPiece = div.children[end].querySelector("img");

    if (targetPiece !== null) {
        return false;
    }

    let adjacentPiece = div.children[lastMove.end].querySelector("img");

    if (
        adjacentPiece === null ||
        adjacentPiece.dataset.type !== "pawn" ||
        adjacentPiece.dataset.color === piece.dataset.color
    ) {
        return false;
    }

    return true;
}

function checkGameStatus(color) {
    let check = isKingInCheck(color)
    let legalMove = hasAnyLegalMoves(color)

    if (check && !legalMove) {
        console.log("Checkmate");
        gameOver = true;

        let winner = color === "white" ? "Black" : "White";
        turnDisplay.textContent = `Checkmate! ${winner} Wins!`;

    }
    else if (check && legalMove) {
        turnDisplay.textContent = `${color} is in Check!`;
    }
    else if (!check && legalMove) {
        turnDisplay.textContent = `${color}'s Turn`;
    }
    else if (!check && !legalMove) {
        console.log("Stalemate");
        gameOver = true;

        turnDisplay.textContent = "Draw! Stalemate";
    }
}

function isValidPawnMove(start, end, color) {

    let startColumn = start % 8;
    let targetImage = div.children[end].querySelector("img");

    // White pawn moves upward (index decreases)
    if (color === "white") {

        // Move one square forward
        if (end === start - 8) {
            return div.children[end].querySelector("img") === null;
        }

        if (startColumn > 0 && end === start - 9 && targetImage !== null && targetImage.dataset.color !== color) {
            return true;
        }
        if (startColumn < 7 && end === start - 7 && targetImage !== null && targetImage.dataset.color !== color) {
            return true;
        }

        // Move two squares forward from the starting position
        if (start >= 48 && start <= 55 && end === start - 16) {

            let middlePosition = start - 8;

            if (
                div.children[middlePosition].querySelector("img") === null &&
                div.children[end].querySelector("img") === null
            ) {
                return true;
            }
        }
    }

    // Black pawn moves downward (index increases)
    else {

        // Move one square forward
        if (end === start + 8) {
            return div.children[end].querySelector("img") === null;
        }

        if (startColumn > 0 && end === start + 7 && targetImage !== null && targetImage.dataset.color !== color) {
            return true;
        }
        if (startColumn < 7 && end === start + 9 && targetImage !== null && targetImage.dataset.color !== color) {
            return true;
        }

        // Move two squares forward from the starting position
        if (start >= 8 && start <= 15 && end === start + 16) {

            let middlePosition = start + 8;

            if (
                div.children[middlePosition].querySelector("img") === null &&
                div.children[end].querySelector("img") === null
            ) {
                return true;
            }
        }
    }

    return false;
}

function isValidKnightMove(start, end) {

    let startRow = Math.floor(start / 8);
    let startCol = start % 8;

    let targetRow = Math.floor(end / 8);
    let targetCol = end % 8;

    let rowDifference = targetRow - startRow;
    let colDifference = targetCol - startCol;


    if ((rowDifference === 2 || rowDifference === -2) && (colDifference === 1 || colDifference === -1)) {
        return true;
    }

    else if ((rowDifference === 1 || rowDifference === -1) && (colDifference === 2 || colDifference === -2)) {
        return true;
    }

    else {
        return false;
    }
}

function isValidBishopMove(start, end) {

    if (start === end) {
        return false;
    }

    let startRow = Math.floor(start / 8);
    let startCol = start % 8;

    let targetRow = Math.floor(end / 8);
    let targetCol = end % 8;

    let rowDifference = targetRow - startRow;
    let colDifference = targetCol - startCol;

    if (Math.abs(rowDifference) !== Math.abs(colDifference)) {   // abs checks the absolute values ignoring the signs
        return false;
    }

    let rowStep = rowDifference > 0 ? 1 : -1;
    let colStep = colDifference > 0 ? 1 : -1;

    let currentRow = startRow + rowStep;
    let currentCol = startCol + colStep;


    while (currentRow !== targetRow) {
        let position = currentRow * 8 + currentCol;

        if (div.children[position].querySelector("img")) {
            return false;
        }

        currentRow += rowStep;
        currentCol += colStep;
    }

    return true;
}

function isValidRookMove(start, end) {

    if (start === end) {
        return false;
    }

    let startRow = Math.floor(start / 8);
    let startCol = start % 8;

    let targetRow = Math.floor(end / 8);
    let targetCol = end % 8;

    let rowDifference = targetRow - startRow;
    let colDifference = targetCol - startCol;

    if (rowDifference !== 0 && colDifference !== 0) {
        return false;
    }

    let rowStep = 0;
    let colStep = 0;

    if (rowDifference === 0) {
        // Horizontal movement
        colStep = colDifference > 0 ? 1 : -1;
    } else {
        // Vertical movement
        rowStep = rowDifference > 0 ? 1 : -1;
    }

    let currentRow = startRow + rowStep;
    let currentCol = startCol + colStep;

    while (currentRow !== targetRow || currentCol !== targetCol) {
        let position = currentRow * 8 + currentCol;

        if (div.children[position].querySelector("img")) {
            return false;
        }

        currentCol += colStep;
        currentRow += rowStep;
    }
    return true;

}

function isValidQueenMove(start, end) {
    return isValidRookMove(start, end) || isValidBishopMove(start, end);
}

function isValidKingMove(start, end) {
    if (start === end) {
        return false;
    }

    let startRow = Math.floor(start / 8);
    let startCol = start % 8;

    let targetRow = Math.floor(end / 8);
    let targetCol = end % 8;

    let rowDifference = targetRow - startRow;
    let colDifference = targetCol - startCol;

    if (Math.abs(rowDifference) > 1 || Math.abs(colDifference) > 1) {
        return false;
    }
    return true;
}

function isValidMove(start, end, piece) {

    if (piece.dataset.type === "pawn") {
        if (canEnPassant(start, end, piece)) {
            return true;
        }

        return isValidPawnMove(start, end, piece.dataset.color);
    }
    else if (piece.dataset.type === "knight") {
        return isValidKnightMove(start, end);
    }
    else if (piece.dataset.type === "bishop") {
        return isValidBishopMove(start, end);
    }
    else if (piece.dataset.type === "rook") {
        return isValidRookMove(start, end);
    }
    else if (piece.dataset.type === "queen") {
        return isValidQueenMove(start, end);
    }

    else if (piece.dataset.type === "king") {

        // Normal king movement
        if (isValidKingMove(start, end)) {
            return true;
        }

        // Castling must happen on the same row
        if (Math.floor(start / 8) !== Math.floor(end / 8)) {
            return false;
        }

        // King must start from the e-file
        if (start % 8 !== 4) {
            return false;
        }

        let side;

        if (end % 8 === 6) {
            side = "king";
        }
        else if (end % 8 === 2) {
            side = "queen";
        }
        else {
            return false;
        }

        return canCastle(piece.dataset.color, side);
    }

}

function clearHighlights() {
    for (let square of div.children) {
        square.classList.remove("valid-move");
        square.classList.remove("valid-move-red");

        if (square.dataset.originalColor) {
            square.style.backgroundColor = square.dataset.originalColor;
            delete square.dataset.originalColor;
        }
    }
}

function highlightValidMoves() {

    let start = Array.from(div.children).indexOf(selectedSquare);

    for (let square of div.children) {
        let end = Array.from(div.children).indexOf(square);
        let targetImage = square.querySelector("img");
        let isValid = isValidMove(start, end, selectedPiece);
        let isLegal = isValid && isLegalMove(selectedSquare, square, selectedPiece);

        if (isLegal && targetImage === null) {
            square.classList.add("valid-move");
        }
        if (
            targetImage !== null && isLegal
            && selectedPiece.dataset.color !== targetImage.dataset.color
        ) {
            square.classList.add("valid-move-red");
        }
    }

}

// rendering pieces on the board at their starting position 
let selectedPiece = null;
let selectedSquare = null;

function placePieces() {
    for (let piece of pieces) {
        let pieceImage = document.createElement("img");
        pieceImage.src = piece.image;
        // pieceImage.style.height = "60px";
        // pieceImage.style.width = "60px";

        pieceImage.dataset.color = piece.color;
        pieceImage.dataset.type = piece.type;
        pieceImage.dataset.hasMoved = "false";

        pieceImage.addEventListener("click", (event) => {

            if (gameOver) {
                return;
            }

            if (promotionPending) {
                return;
            }

            if (pieceImage.dataset.color !== currentTurn) {
                return;
            }

            // deselection code
            event.stopPropagation();

            if (pieceImage === selectedPiece) {
                clearHighlights();
                selectedPiece = null;
                selectedSquare = null;

                return;
            }

            // Let the square's click handler validate a capture
            if (
                selectedPiece !== null &&
                pieceImage.dataset.color !== selectedPiece.dataset.color
            ) {
                return;
            }

            clearHighlights();

            if (selectedSquare !== null) {
                selectedSquare.style.backgroundColor =
                    selectedSquare.dataset.originalColor;
            }

            let currentSquare = pieceImage.parentElement;

            currentSquare.dataset.originalColor =
                currentSquare.style.backgroundColor;

            currentSquare.style.backgroundColor = "#f6f669";

            selectedPiece = pieceImage;
            selectedSquare = currentSquare;

            highlightValidMoves();
        });

        div.children[piece.position].appendChild(pieceImage);
    }
}
placePieces();

function addSquareListeners() {
    for (let square of div.children) {
        square.addEventListener("click", () => {

            if (gameOver) {
                return;
            }

            if (promotionPending) {
                return;
            }

            let targetImage = square.querySelector("img");

            if (selectedPiece === null) {
                return;
            }

            // Allow movement only to an empty square or an opponent's square
            if (
                targetImage !== null &&
                targetImage.dataset.color === selectedPiece.dataset.color
            ) {
                return;
            }

            let start = Array.from(div.children).indexOf(selectedSquare);
            let end = Array.from(div.children).indexOf(square);

            // check valid move
            if (!isValidMove(start, end, selectedPiece)) {
                return;
            }
            if (!isLegalMove(selectedSquare, square, selectedPiece)) {
                return;
            }

            clearHighlights();

            // Capture an opponent's piece if present
            if (targetImage !== null) {
                let capturedPiece = {
                    type: targetImage.dataset.type,
                    color: targetImage.dataset.color,
                    src: targetImage.src
                };

                let capturedImage = document.createElement("img");

                capturedImage.src = capturedPiece.src;
                capturedImage.style.width = "35px";

                if (capturedPiece.color === "white") {
                    capturedWhite.appendChild(capturedImage);
                } else {
                    capturedBlack.appendChild(capturedImage);
                }

                targetImage.remove();
            }

            // Handle En Passant capture
            if (
                selectedPiece.dataset.type === "pawn" &&
                canEnPassant(start, end, selectedPiece)
            ) {
                let capturedPawn = div.children[lastMove.end].querySelector("img");

                let capturedImage = document.createElement("img");

                capturedImage.src = capturedPawn.src;
                capturedImage.style.width = "35px";

                if (capturedPawn.dataset.color === "white") {
                    capturedWhite.appendChild(capturedImage);
                } else {
                    capturedBlack.appendChild(capturedImage);
                }

                capturedPawn.remove();
            }

            let pieceType = selectedPiece.dataset.type;
            let pieceColor = selectedPiece.dataset.color;

            let notation = pieceNotation[pieceType];
            let startSquare = getSquareName(start);
            let endSquare = getSquareName(end);

            let moveText = `${notation}${startSquare} -> ${endSquare}`;

            moveHistory.push({
                color: pieceColor,
                text: moveText
            });

            let li = document.createElement("li");
            li.textContent = `${pieceColor}: ${moveText}`;
            moveList.appendChild(li);

            moveList.scrollTop = moveList.scrollHeight;

            square.appendChild(selectedPiece);
            selectedPiece.dataset.hasMoved = "true";
            let startRow = Math.floor(start / 8);
            let endRow = Math.floor(end / 8);

            lastMove = {
                piece: selectedPiece.dataset.type,
                color: selectedPiece.dataset.color,
                start: start,
                end: end,
                isTwoSquareMove: Math.abs(endRow - startRow) === 2
            };

            if (
                selectedPiece.dataset.type === "king" &&
                Math.abs(end - start) === 2
            ) {
                let rookStart;
                let rookEnd;

                let color = selectedPiece.dataset.color;

                if (end > start) {
                    // Kingside
                    rookStart = color === "white" ? 63 : 7;
                    rookEnd = end - 1;
                }
                else {
                    // Queenside
                    rookStart = color === "white" ? 56 : 0;
                    rookEnd = end + 1;
                }

                let rook = div.children[rookStart].querySelector("img");

                div.children[rookEnd].appendChild(rook);
                rook.dataset.hasMoved = "true";
            }

            // Check for pawn promotion
            if (selectedPiece.dataset.type === "pawn" && (endRow === 0 || endRow === 7)) {
                promotionPending = true;
                pendingPromotionPawn = selectedPiece;

                document.getElementById("promotion-modal").style.display = "block";

                selectedPiece = null;
                selectedSquare = null;

                return;
            }

            selectedPiece = null;
            selectedSquare = null;

            // Turn management
            if (currentTurn === "white") {
                currentTurn = "black";
            } else {
                currentTurn = "white";
            }

            turnDisplay.textContent = "Turn : " + currentTurn;

            highlightKingInCheck();
            checkGameStatus(currentTurn);
        });
    }
}
addSquareListeners();

// Handle pawn promotion choice
document.querySelectorAll("#promotion-options button").forEach(button => {

    button.addEventListener("click", () => {

        let selectedType = button.dataset.piece;
        let color = pendingPromotionPawn.dataset.color;

        // Change pawn into the selected piece
        pendingPromotionPawn.dataset.type = selectedType;
        pendingPromotionPawn.src = `images/pieces/${color}/${selectedType}.png`;

        // Close promotion box
        document.getElementById("promotion-modal").style.display = "none";

        pendingPromotionPawn = null;
        promotionPending = false;

        // Switch turn
        currentTurn = currentTurn === "white" ? "black" : "white";
        turnDisplay.textContent = `Turn : ${currentTurn}`;

        // Update game status
        highlightKingInCheck();
        checkGameStatus(currentTurn);
    });

});

function resetGame() {
    // Clear the existing board
    div.innerHTML = "";

    // Reset game variables
    currentTurn = "white";
    gameOver = false;
    lastMove = null;
    promotionPending = false;
    pendingPromotionPawn = null;
    selectedPiece = null;
    selectedSquare = null;

    // Reset turn display
    turnDisplay.textContent = `Turn : ${currentTurn}`;

    // Hide promotion modal
    document.getElementById("promotion-modal").style.display = "none";

    // Recreate the game
    createBoard();
    placePieces();
    addSquareListeners();

    // Reset move history
    moveHistory = [];
    moveList.innerHTML = "";

    capturedWhite.innerHTML = "";
    capturedBlack.innerHTML = "";
}

const restartBtn = document.querySelector("#restart-btn");
restartBtn.addEventListener("click", () => {
    resetGame();
});
