//your JS code here. If required.
function updateTimer() {
  const timerElement = document.getElementById("timer");

  // Get current date/time
  const now = new Date();

  // Format to readable string (example: "Mon Sep 16 2025, 14:30:05")
  const formatted = now.toLocaleString();

  // Update the p tag
  timerElement.textContent = formatted;
}

// Run immediately once
updateTimer();

// Update every second
setInterval(updateTimer, 1000);
