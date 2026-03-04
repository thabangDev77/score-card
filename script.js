
const getGuestScore = document.getElementById("guest-score");
const getHomeScore = document.getElementById("home-score");

function updateHomeScore(points) {
    const currentHomeScore = parseInt(getHomeScore.textContent);
    getHomeScore.textContent = currentHomeScore + points;
}

function updateGuestScore(points) {
    const currentGuestScore = parseInt(getGuestScore.textContent);
    getGuestScore.textContent = currentGuestScore + points;
}

function resetScores() {
    getHomeScore.textContent = 0;
    getGuestScore.textContent = 0;
}