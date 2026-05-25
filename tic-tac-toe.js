let boxes=document.querySelectorAll(".box");
let reset=document.querySelector(".reset");
let turnO= false;
let msg=document.querySelector("#msg1");
let winContainer=document.querySelector(".win-container");
let drawContainer=document.querySelector(".draw-container");

let count=0;

let winPatterns=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

const newGame=()=>{
    for(let box of boxes){
        count=0;
        box.disabled=false;
        box.innerText="";
        drawContainer.classList.add("hide");
        winContainer.classList.add("hide");
    }
}

reset.addEventListener("click",newGame);

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        count++;
        if(turnO){
            box.style.color="#b0413e"
            box.innerText="O";
            box.disabled=true;//to prevent it from getting clicked again
            turnO=false;
        }
        else{
            box.style.color="#2b5bcd"
            box.innerText="X";
            box.disabled=true;
            turnO=true;
        }
        if(checkWinner()){
            for(let box of boxes){
                box.disabled=true;
            }
        }
        if(count==9){
            drawContainer.classList.remove("hide");
        }
    });
});

let checkWinner=()=>{
    for(let pattern of winPatterns){
        let ind1=pattern[0],ind2=pattern[1],ind3=pattern[2];
        if(boxes[ind1].innerText===boxes[ind2].innerText && boxes[ind3].innerText===boxes[ind1].innerText && boxes[ind2].innerText==boxes[ind3].innerText && boxes[ind1].innerText!=""){
            msg.innerText=`${boxes[ind1].innerText} Wins. Congratulations!!!`;
            winContainer.classList.remove("hide");
            return true;
        }
    }
    return false;
};

