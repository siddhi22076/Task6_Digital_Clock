
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const ampmElement = document.getElementById("ampm");
const dayElement = document.getElementById("day");
const dateElement = document.getElementById("date");

const formatBtn = document.getElementById("formatBtn");

let is24Hour = false;

// Update the digital clock
function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Set AM or PM
    let ampm = hours >= 12 ? "PM" : "AM";

    // Convert time into 12-hour format
    if (!is24Hour) {
        hours = hours % 12 || 12;
    }

    // Display time with two digits
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

    // Show AM/PM only in 12-hour format
    if (is24Hour) {
        ampmElement.style.display = "none";
    } else {
        ampmElement.style.display = "inline";
        ampmElement.textContent = ampm;
    }

    // Display current day and date
    const options = { weekday: "long" };
    dayElement.textContent = now.toLocaleDateString("en-US", options);

    const dateOptions = {
        day: "2-digit",
        month: "long",
        year: "numeric"
    };

    dateElement.textContent = now.toLocaleDateString("en-GB", dateOptions);
}

// Switch between 12-hour and 24-hour formats
formatBtn.addEventListener("click", function () {

    is24Hour = !is24Hour;

    if (is24Hour) {
        formatBtn.textContent = "Switch to 12H";
    } else {
        formatBtn.textContent = "Switch to 24H";
    }

    updateClock();
});

// Update clock every second
updateClock();
setInterval(updateClock, 1000);
