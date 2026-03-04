
function updateHomeScore(points) {
    const getHomeScore = document.getElementById("home-score");
    const currentHomeScore = parseInt(getHomeScore.textContent);
    getHomeScore.textContent = currentHomeScore + points;
}

function updateGuestScore(points) {
    const getGuestScore = document.getElementById("guest-score");
    const currentGuestScore = parseInt(getGuestScore.textContent);
    getGuestScore.textContent = currentGuestScore + points;
}