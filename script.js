
// Get HTML elements
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");
const ampmElement = document.getElementById("ampm");
const dateElement = document.getElementById("date");

const hourHand = document.getElementById("hourHand");
const minuteHand = document.getElementById("minuteHand");
const secondHand = document.getElementById("secondHand");

const formatToggle = document.getElementById("formatToggle");

// Default time format
let is24Hour = false;

// Update the clock
function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Handle 12-hour format
    const ampm = hours >= 12 ? "PM" : "AM";

    let displayHours = hours;

    if (!is24Hour) {
        displayHours = hours % 12 || 12;
    }

    // Add leading zeros
    hoursElement.textContent = String(displayHours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

    // Show AM/PM only in 12-hour mode
    ampmElement.textContent = is24Hour ? "" : ampm;

    // Display current date
    dateElement.textContent = now.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    // Calculate analog clock hand rotations
    const secondRotation = seconds * 6;
    const minuteRotation = minutes * 6 + seconds * 0.1;
    const hourRotation = (hours % 12) * 30 + minutes * 0.5;

    // Rotate analog clock hands
    secondHand.style.transform =
        `translateX(-50%) rotate(${secondRotation}deg)`;

    minuteHand.style.transform =
        `translateX(-50%) rotate(${minuteRotation}deg)`;

    hourHand.style.transform =
        `translateX(-50%) rotate(${hourRotation}deg)`;
}

// Toggle between 12-hour and 24-hour formats
formatToggle.addEventListener("click", function() {

    is24Hour = !is24Hour;

    if (is24Hour) {
        formatToggle.textContent = "Switch to 12-Hour Format";
    } else {
        formatToggle.textContent = "Switch to 24-Hour Format";
    }

    updateClock();
});

// Update clock every second
updateClock();
setInterval(updateClock, 1000);
