
const getGuestScore = document.getElementById("guest-score");
const getHomeScore = document.getElementById("home-score");

function updateHomeScore(points) {
    const currentHomeScore = parseInt(getHomeScore.textContent);
    getHomeScore.textContent = currentHomeScore + points;
    scoreLeader();
}

function updateGuestScore(points) {
    const currentGuestScore = parseInt(getGuestScore.textContent);
    getGuestScore.textContent = currentGuestScore + points;
    scoreLeader();
}

function resetScores() {
    getHomeScore.textContent = 0;
    getGuestScore.textContent = 0;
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