let countHomeEl = document.getElementById("home-score")
let countGuestEl = document.getElementById("guest-score")

let countHomeScore = 0;
let countGuestScore = 0;

function incrementHomeByOne(){
    countHomeScore += 1;
    countHomeEl.textContent = countHomeScore;
}

function incrementHomeByTwo(){
    countHomeScore += 2;
    countHomeEl.textContent = countHomeScore;
}

function incrementHomeByThree(){
    countHomeScore += 3;
    countHomeEl.textContent = countHomeScore;
}

function incrementGuestByOne(){
    countGuestScore += 1;
    countGuestEl.textContent = countGuestScore;
}

function incrementGuestByTwo(){
    countGuestScore += 2;
    countGuestEl.textContent = countGuestScore;
}

function incrementGuestByThree(){
    countGuestScore += 3;
    countGuestEl.textContent = countGuestScore;
}

function resetHomeScore(){
    countHomeEl.textContent = 0;
    countHomeScore = 0;
}

function resetGuestScore(){
    countGuestEl.textContent = 0;
    countGuestScore = 0;
}