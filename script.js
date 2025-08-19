const HomeScore = document.getElementById("HomeScore");
const GuestScore = document.getElementById("GuestScore");
let HomeCount = 0;
let GuestCount = 0;

function addOneHome() {
    HomeCount += 1;;
    HomeScore.textContent = HomeCount;
}

function addTwoHome() {
    HomeCount += 2;
    HomeScore.textContent = HomeCount;
}

function addThreeHome() {
    HomeCount += 3;
    HomeScore.textContent = HomeCount;
}

function addOneGuest() {
    GuestCount += 1;
    GuestScore.textContent = GuestCount;
}

function addTwoGuest() {
    GuestCount += 2;
    GuestScore.textContent = GuestCount;
}

function addThreeGuest() {
    GuestCount += 3;
    GuestScore.textContent = GuestCount;
}

function resetScore() {
    HomeCount = 0;
    GuestCount = 0;
    HomeScore.textContent = HomeCount;
    GuestScore.textContent = GuestCount;
}