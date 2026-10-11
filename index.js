console.log("Chess game project started ");
let div = document.getElementById("chessboard");
let square = div;

for(let i = 1; i <= 8 ; i++){
    for(let j = 1; j <= 8; j++){
        square = document.createElement("div");
        div.appendChild(square);
        square.style.width = "60px";
        square.style.height = "60px";
        
        if((i+j) % 2 == 0){
            square.style.backgroundColor = "#eeeed2";
        }else{
            square.style.backgroundColor = "#769656";
        }
    }
}

let pieces = [
    // king
    {
        color : "white",
        type : "king",
        image : "images/pieces/white/king.png",
        position: 60        
    },
    {
        color : "black",
        type : "king",
        image : "images/pieces/black/king.png",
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

let selectedPiece = null;
let selectedSquare = null;

for(let piece of pieces){
    let pieceImage = document.createElement("img");
    pieceImage.src = piece.image;
    pieceImage.style.height = "60px";
    pieceImage.style.width = "60px";

    pieceImage.addEventListener("click", () => {
        if(selectedSquare !== null){
            selectedSquare.style.backgroundColor = selectedSquare.dataset.originalColor;
        }

        let currentSquare = pieceImage.parentElement;

        currentSquare.dataset.originalColor = currentSquare.style.backgroundColor;
        currentSquare.style.backgroundColor = "#f6f669";

        selectedPiece = pieceImage;
        selectedSquare = currentSquare;    
    });

    div.children[piece.position].appendChild(pieceImage);
}

for (let square of div.children) {
    square.addEventListener("click", () => {
        if(selectedPiece !== null && square.children.length === 0){
            square.appendChild(selectedPiece);
            selectedSquare.style.backgroundColor = selectedSquare.dataset.originalColor;

            selectedPiece = null;
            selectedSquare = null;
        }
    });
}