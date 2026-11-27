const initBtn = document.getElementById("initBtn");
const statusBadge = document.getElementById("statusBadge");

let isOnline = false;

initBtn.addEventListener("click", function () {
  if (isOnline === false) {
    statusBadge.textContent = "SYSTEM ONLINE // NEURAL LINK ACTIVE";
    statusBadge.style.borderColor = "#00f3ff";
    statusBadge.style.color = "#00f3ff";
    initBtn.textContent = "Deactivate";
    isOnline = true;
  } else {
    statusBadge.textContent = "Techfest IIT Bombay // System Standby";
    statusBadge.style.borderColor = "#ff0055";
    statusBadge.style.color = "#ff0055";
    initBtn.textContent = "Initialize";
    isOnline = false;
  }
});
