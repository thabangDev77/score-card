const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");

let gameStarted = false;

const getGuestScore = document.getElementById("guest-score");
const getHomeScore = document.getElementById("home-score");

function startGame() {
    if (!gameStarted) {
        gameStarted = true;
        startBtn.disabled = true;
        startBtn.style.backgroundColor = "green";
        pauseBtn.disabled = false;
    }
}



function updateHomeScore(points) {
    const currentHomeScore = parseInt(getHomeScore.textContent);
    if (gameStarted) {
        getHomeScore.textContent = currentHomeScore + points;
    }
    scoreLeader();
}

function updateGuestScore(points) {
    const currentGuestScore = parseInt(getGuestScore.textContent);
    if (gameStarted) {
        getGuestScore.textContent = currentGuestScore + points;
    }
    scoreLeader();
}

function resetScores() {
    getHomeScore.textContent = 0;
    getGuestScore.textContent = 0;
    gameStarted = false;
    startBtn.disabled = false;
    startBtn.style.backgroundColor = "";
    pauseBtn.disabled = true;
    scoreLeader();
}

function scoreLeader() {

    if (parseInt(getGuestScore.textContent) > parseInt(getHomeScore.textContent)) {
        getGuestScore.style.backgroundColor = "green";
        getHomeScore.style.backgroundColor = "red";
    } else if (parseInt(getHomeScore.textContent) > parseInt(getGuestScore.textContent)) {
        getHomeScore.style.backgroundColor = "green";
        getGuestScore.style.backgroundColor = "red";
    } else {
        getHomeScore.style.backgroundColor = "black";
        getGuestScore.style.backgroundColor = "black";
    }
}