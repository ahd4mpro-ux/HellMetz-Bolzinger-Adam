// Durée du compte à rebours
const duration =
    (164 * 24 * 60 * 60) + // jours
    (23 * 60 * 60) +      // heures
    (59 * 60) +           // minutes
    59;                   // secondes

// Date de fin = maintenant + durée
const targetDate = new Date(Date.now() + duration * 1000);

function updateCountdown() {
    let diff = Math.floor((targetDate - new Date()) / 1000);

    if (diff <= 0) {
        document.getElementById("days").textContent = 0;
        document.getElementById("hours").textContent = 0;
        document.getElementById("minutes").textContent = 0;
        document.getElementById("seconds").textContent = 0;
        return;
    }

    const days = Math.floor(diff / 86400);
    diff %= 86400;

    const hours = Math.floor(diff / 3600);
    diff %= 3600;

    const minutes = Math.floor(diff / 60);
    const seconds = diff % 60;

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

setInterval(updateCountdown, 1000);
updateCountdown();
