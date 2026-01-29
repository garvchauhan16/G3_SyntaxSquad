/* ================= GLOBAL STATE ================= */

let ecoPoints = localStorage.getItem("ecoPoints")
  ? parseInt(localStorage.getItem("ecoPoints"))
  : 0;

let savedWater = 0;
let trees = 8;

document.getElementById("points").innerText = ecoPoints;

/* ================= NAVIGATION ================= */

function switchPage(id) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  setTimeout(() => {
    if (airMap) airMap.invalidateSize();
    if (treeMap) treeMap.invalidateSize();
  }, 300);
}

/* ================= TOAST ================= */

function notify(text) {
  const t = document.getElementById("toast");
  t.innerText = text;
  t.style.display = "block";
  setTimeout(() => (t.style.display = "none"), 2500);
}

/* ================= ECO POINTS ================= */

function addPoints(p) {
  ecoPoints += p;
  document.getElementById("points").innerText = ecoPoints;
  localStorage.setItem("ecoPoints", ecoPoints);
  notify(`Eco Points +${p}`);
}

/* ================= WASTE SORTING ================= */

function sortWaste() {
  const r = ["Recyclable", "Organic", "Hazardous"];
  document.getElementById("wasteResult").innerText =
    r[Math.floor(Math.random() * 3)];
  addPoints(10);
}

/* ================= AQI ================= */

let currentAQI = 45;

animateValue("aqi", 0, currentAQI, 1200);
document.getElementById("airValue").innerText = currentAQI;

setInterval(() => {
  currentAQI = Math.floor(Math.random() * 60) + 20;
  document.getElementById("airValue").innerText = currentAQI;
  document.getElementById("aqi").innerText = currentAQI;
}, 15000);

function animateValue(id, start, end, duration) {
  let obj = document.getElementById(id),
    range = end - start,
    startTime = null;

  function step(ts) {
    if (!startTime) startTime = ts;
    let progress = Math.min((ts - startTime) / duration, 1);
    obj.innerText = Math.floor(progress * range + start);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ================= WATER ================= */

function logWater() {
  savedWater += 10;
  document.getElementById(
    "waterSaved"
  ).innerText = `Saved today: ${savedWater}L`;
  addPoints(5);
}

/* ================= TREES ================= */

function plantTree() {
  trees++;
  document.getElementById("treeCount").innerText = `Trees nearby: ${trees}`;
  L.marker([
    30.7333 + Math.random() / 200,
    76.7794 + Math.random() / 200
  ]).addTo(treeMap);
  addPoints(10);
}

/* ================= COMMUNITY ================= */

function like(btn) {
  let n = parseInt(btn.innerText.split(" ")[1]);
  btn.innerText = "❤️ " + (n + 1);
  addPoints(5);
}

/* ================= CHART ================= */

new Chart(document.getElementById("waterChart"), {
  type: "line",
  data: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [
      {
        data: [40, 55, 45, 60, 42, 50, 48],
        fill: true
      }
    ]
  }
});

/* ================= AIR MAP ================= */

const airMap = L.map("airMap").setView([30.7333, 76.7794], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(airMap);

L.circle([30.735, 76.78], {
  radius: 700
})
  .addTo(airMap)
  .bindPopup("High Traffic Zone");

L.circle([30.728, 76.775], {
  radius: 500
})
  .addTo(airMap)
  .bindPopup("Moderate AQI");

/* ================= TREE MAP ================= */

const treeMap = L.map("treeMap").setView([30.7333, 76.7794], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(treeMap);

for (let i = 0; i < trees; i++) {
  L.marker([
    30.7333 + Math.random() / 150,
    76.7794 + Math.random() / 150
  ]).addTo(treeMap);
}

document.getElementById("treeCount").innerText = `Trees nearby: ${trees}`;

/* ================= ALERT TIMESTAMPS ================= */

document.querySelectorAll(".alert").forEach(a => {
  const time = new Date().toLocaleTimeString();
  a.innerHTML += `<small style="display:block;opacity:.5">Updated ${time}</small>`;
});
