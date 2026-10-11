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
            square.style.backgroundColor = "#769656";
        }else{
            square.style.backgroundColor = "#eeeed2";
        }
    }
}