const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");

let gameStarted = false;
pauseBtn.style.backgroundColor = "grey";

const getGuestScore = document.getElementById("guest-score");
const getHomeScore = document.getElementById("home-score");

function startGame() {
    gameStarted = true;
    startBtn.style.backgroundColor = "green";
    pauseBtn.style.backgroundColor = "orange";
    startBtn.textContent = "In PLAY"
}

function pauseGame() {
    gameStarted = false;
    startBtn.style.backgroundColor = "#39eeee";
    pauseBtn.style.backgroundColor = "grey";
    startBtn.textContent = "RESUME";
}

// function updateHomeScore(points) {
//     const currentHomeScore = parseInt(getHomeScore.textContent);
//     if (gameStarted) {
//         getHomeScore.textContent = currentHomeScore + points;
//     }
//     scoreLeader();

// }
// function updateGuestScore(points) {
//     const currentGuestScore = parseInt(getGuestScore.textContent);
//     if (gameStarted) {
//         getGuestScore.textContent = currentGuestScore + points;
//     }
//     scoreLeader();
// }

function updateScore(team, points) {
    const currentGuestScore = parseInt(getGuestScore.textContent);
    const currentHomeScore = parseInt(getHomeScore.textContent);

    if (gameStarted) {
        if (team === "home") {
            getHomeScore.textContent = currentHomeScore + points;
        } else {
            getGuestScore.textContent = currentGuestScore + points;
        }
    }

    scoreLeader()
}


function resetScores() {
    getHomeScore.textContent = 0;
    getGuestScore.textContent = 0;
    gameStarted = false;
    pauseBtn.style.backgroundColor = "grey";
    startBtn.textContent = "START"
    startBtn.style.backgroundColor = "#18d935";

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