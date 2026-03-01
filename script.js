

let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset");
let newgamebtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-container");

let turn0 = true;

const winpattern = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]];

const resetgame = () => {
        turn0 = true;
    enableBoxes();
    msgcontainer.classList.add("hide");
    }

boxes.forEach((box) => {
box.addEventListener("click",() => {
    console.log("hello bhaii");
    if(turn0){
        box.innerText="o";
        turn0=false;
    }else{
        box.innerText="x";
        turn0=true;
    }
    box.disabled = "true";

    checkwiner();
});
});

const disabledBoxes = ()=>{
    for(box of boxes){
        box.disabled = "true";
    }
};

const enableBoxes = ()=>{
    for(box of boxes){
        box.disabled = "false";
        box.innerText="";
    }
};

const showwinner = (winner)=>{
    msg.innerText =`Congratulation , Winner Is ${winner}!`;
    msgcontainer.classList.remove("hide");
    disabledBoxes();
};

const  checkwiner = ()=>{
for( let pattern of winpattern ){
  
    let position1= boxes[pattern[0]].innerText;
    let position2 = boxes[pattern[1]].innerText;
    let position3 = boxes[pattern[2]].innerText;

    if (position1!=""&&position2!=""&&position3!=""){
        if(position1===position2 && position2===position3){
            console.log("winner",position1);

            showwinner(position1);
        }
    }
}
}


newgamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);
 
