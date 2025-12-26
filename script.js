let hoursInputEl = document.getElementById("hoursInput");
let minutesInputEl = document.getElementById("minutesInput");
let convertBtnEl = document.getElementById("convertBtn");
let timeInSecondsEl = document.getElementById("timeInSeconds");
let errorMsgEl = document.getElementById("errorMsg");

convertBtnEl.addEventListener("click", function() {
    // Parse the values as integers
    let hours = parseInt(hoursInputEl.value);
    let minutes = parseInt(minutesInputEl.value);

    // Reset error message and result
    errorMsgEl.textContent = "";
    timeInSecondsEl.textContent = "";

    // Validate if inputs are valid numbers
    if (isNaN(hours) || isNaN(minutes)) {
        errorMsgEl.textContent = "Please enter valid numbers for both hours and minutes.";
    } else if (hours < 0 || minutes < 0) {
        errorMsgEl.textContent = "Please enter positive values for hours and minutes.";
    } else {
        // Calculate total seconds
        let totalSeconds = (hours * 3600) + (minutes * 60);
        timeInSecondsEl.textContent = `Total Seconds: ${totalSeconds}`;
    }
});