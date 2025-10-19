function updateTime() {
  const now = new Date();
  const utcDate = now.toUTCString().split(" ").slice(0, 4).join(" ");
  const milliseconds = Date.now();

  document.getElementById(
    "utc-time"
  ).textContent = `UTC Date: ${utcDate} | Time in milliseconds: ${milliseconds}`;
}

updateTime();

setInterval(updateTime, 1000);
