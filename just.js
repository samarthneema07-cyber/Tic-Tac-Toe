let boxes = document.querySelectorAll(".box");
let ressetbtn = document.querySelector(".reset");
let mssg = document.querySelector(".msg-container");
let win = document.querySelector("#winner");
let newbtn = document.querySelector(".new-btn");
let turnO = true;
let winningpat = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [3, 4, 5],
    [6, 7, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6]
];
const reset = () => {
    turnO = true;
    enable();
    mssg.classList.add("hide");
    count = 0;
}

let count = 0;
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.style.color = "black";
            turnO = false;
            count++;
             console.log(count);
        }
        else {
            box.innerText = "X";
            turnO = true;
            count++;
           box.style.color = "#b0413e";
           console.log(count);
        }
       
        box.disabled = true;
        checkwinner();

    });

});


const enable = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = " ";
    }
}

const disabled = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}

const showwinner = (winner) => {
    win.innerText = `congratulations ! , winner ${winner}`;
    disabled();
    mssg.classList.remove("hide");
}

checkwinner = () => {
    for (let pattern of winningpat) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if (pos1 === pos2 && pos2 === pos3) {

                showwinner(pos1);
            }
            else if(count === 9){
              win.innerText = "ohh no game is draw";
              mssg.classList.remove("hide");
            }
        }
    }
}

newbtn.addEventListener("click", reset);
ressetbtn.addEventListener("click", reset);