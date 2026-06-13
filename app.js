// 
let isstart = false;
let score = 0;
const newImg = document.createElement("img");
let h3 = document.querySelector("h3");
let interval;
let body = document.querySelector("body");
document.addEventListener("keypress", () => {
    if (isstart) return;

    isstart = true;

   
    h3.textContent = "score:"+score;

        interval = setInterval(showghost,2000);
        newImg.addEventListener("click",(e)=>{
        ifclicked();
         e.stopPropagation();  
        });
        document.addEventListener("click",wrong);
    
    
});

function showghost() {
    let randomHole = Math.floor(Math.random() * 8) + 1;

    let hole = document.getElementById(`hole${randomHole}`);

    
    newImg.src = "cute.png";

    hole.appendChild(newImg);
}

function ifclicked(){
        console.log("ghost clicked");
        score++;
        h3.textContent = "score:"+score;
}
function wrong(){
        let bgchange = setInterval(()=>{
            body.style.backgroundColor = "red";
        },200);
        setTimeout(()=>{
            clearInterval(bgchange);
            body.style.backgroundColor = "white";
        },500);
        console.log("wrong clicked");
        h3.textContent="OUT!! restart by pressing any key";
        isstart = false;
        score = 0;
        clearInterval(interval);
}
