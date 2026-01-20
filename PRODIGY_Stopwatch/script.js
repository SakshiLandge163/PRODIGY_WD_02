let startTime = 0;
let elapsed = 0;
let interval = null;
let running = false;
let laps = [];

const display = document.getElementById("display");
const lapsList = document.getElementById("laps");

function formatTime(ms) {
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    const cs = Math.floor((ms % 1000) / 10);

    return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}.${String(cs).padStart(2,"0")}`;
}

function update() {
    elapsed = Date.now() - startTime;
    display.textContent = formatTime(elapsed);
}

document.getElementById("start").onclick = () => {
    if (!running) {
        running = true;
        startTime = Date.now() - elapsed;
        interval = setInterval(update, 10);
    }
};

document.getElementById("pause").onclick = () => {
    running = false;
    clearInterval(interval);
};

document.getElementById("reset").onclick = () => {
    running = false;
    clearInterval(interval);
    elapsed = 0;
    laps = [];
    display.textContent = "00:00:00.00";
    lapsList.innerHTML = "";
};

document.getElementById("lap").onclick = () => {
    if (!running) return;

    laps.push(elapsed);
    renderLaps();
};

function renderLaps() {
    lapsList.innerHTML = "";
    const fastest = Math.min(...laps);

    laps.forEach((time, index) => {
        const li = document.createElement("li");
        li.textContent = `Lap ${index + 1} - ${formatTime(time)}`;
        if (time === fastest) li.classList.add("fastest");
        lapsList.appendChild(li);
    });
}

/* Dark Mode */
document.getElementById("themeToggle").onclick = () => {
    document.body.classList.toggle("dark");
};

/* Keyboard Shortcuts */
document.addEventListener("keydown", e => {
    if (e.key === "s") document.getElementById("start").click();
    if (e.key === "p") document.getElementById("pause").click();
    if (e.key === "r") document.getElementById("reset").click();
    if (e.key === "l") document.getElementById("lap").click();
});
