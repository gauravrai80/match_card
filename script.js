const icons = ["🍎","🍌","🍇","🍓","🍍","🥝","🍒","🍉"];
let gameBoard = document.getElementById("gameBoard");
let restartBtn = document.getElementById("restart");
let matches = document.getElementById("matches");

let cards = [];
let flippedCards=[];
let matchedPair =0;

//shuffle array function 
function shuffle(array){
    for(let i= array.length -1; i>0;i--){
        let j =Math.floor(Math.random()*(i+1));
        [array[i],array[j]]=[array[j],array[i]];
    }
}


//genrate board
function generateBoard(){
  gameBoard.innerHTML = "";
  matchedPair = 0;
  flippedCards= [];

  //duplicate and shuffle icons 
  let gameIcons = [...icons,...icons];
  shuffle(gameIcons);

  //creat cards 
  cards= gameIcons.map((icon,index)=>{
    let card = document.createElement("div");
    card.classList.add("card");
    card.dataset.icon = icon;

    card.innerHTML = `
    <div class = "card-inner">
    <div class = "card-front">${icon}</div>
    <div class = "card-back">?</div>
    </div>`;

    card.addEventListener("click",() => flipCard(card));
    gameBoard.appendChild(card);

    return card ; 
  })
}

function flipCard(card){
    if(flippedCards.length === 2||card.classList.contains("flipped")) return;
    card.classList.add("flipped");
    flippedCards.push(card);
    if(flippedCards.length === 2){
        checkMatch();
    }
}
function checkMatch(){
    let [card1, card2]=flippedCards;
    if(card1.dataset.icon === card2.dataset.icon){
        matchedPair++;
        flippedCards = [];
        updateScreen();
        //check win
        if(matchedPair==icons.length){
            setTimeout(() => alert("you won !"),300);
        }
    }else{
        setTimeout(()=>{
            card1.classList.remove("flipped");
            card2.classList.remove("flipped");
            flippedCards = []
        },1000);
    }
}
function updateScreen(){
    matches.textContent = String(matchedPair);
}
restartBtn.addEventListener("click", generateBoard());
generateBoard();