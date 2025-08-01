const container = document.querySelector("#container");
function makeSquares() {
    for (let i = 0; i < 256; i++) {
        const square = document.createElement("div");
        container.appendChild(square);
        square.classList.add("square");
        square.addEventListener("mouseover", function() {
            square.style.backgroundColor = "black";
        });
    }
}
makeSquares();

const btn = document.querySelector("button");
btn.addEventListener("click", function() {
    container.innerHTML = "";
   let newgrid = Number(prompt("How many squares?"));
    while (isNaN(newgrid) || newgrid < 1 || newgrid > 100) {
        newgrid = Number(prompt("Please enter a number between 1 and 100:"));
}
    function makeNewSquares() {
        for (let i = 0; i < (newgrid * newgrid); i++) {
            const newSquares = document.createElement("div");
            const squareSize = 960 / newgrid + "px";
            newSquares.style.width = squareSize;
            newSquares.style.height = squareSize;
            newSquares.classList.add("newSquare");
            newSquares.addEventListener("mouseover", function () {
                let r = Math.floor(Math.random() * 256);
                let g = Math.floor(Math.random() * 256);
                let b = Math.floor(Math.random() * 256);
                newSquares.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            });
            container.appendChild(newSquares);
        }
    }
    makeNewSquares();
});




