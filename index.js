let homeScore = 0;
let homeScoreElement = document.getElementById("home-score");

function add1home() {
    homeScore += 1;
    homeScoreElement.textContent = homeScore;
}

function add2home() {
    homeScore += 2;
    homeScoreElement.textContent = homeScore;
}

function add3home() {
    homeScore += 3;
    homeScoreElement.textContent = homeScore;
}

let guestScore = 0;
let guestScoreElement = document.getElementById("guest-score");

function add1guest() {
    guestScore += 1;
    guestScoreElement.textContent = guestScore;
}

function add2guest() {
    guestScore += 2;
    guestScoreElement.textContent = guestScore;
}

function add3guest() {
    guestScore += 3;
    guestScoreElement.textContent = guestScore;
}

function reset() {
    homeScore = 0;
    guestScore = 0;
    homeScoreElement.textContent = homeScore;
    guestScoreElement.textContent = guestScore;
}
