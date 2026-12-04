const yes = document.getElementById("yes");
const no = document.getElementById("no");
const msgs = ["Are you sure? 🥺", "Really?", "Think again…", "Last chance!", "Okay, you’re teasing 😤"];
let tries = 0;

// "No" now works normally (and with the Tab + Enter keys)
no.addEventListener("click", () => {
no.textContent = msgs[Math.min(tries, msgs.length - 1)];
tries++;
yes.style.transform = `scale(${Math.min(1 + tries * 0.1, 1.5)})`;
});

// Confetti
const cv = document.getElementById("c");
const ctx = cv.getContext("2d");
let bits = [];
cv.width = innerWidth;
cv.height = innerHeight;

function tick() {
ctx.clearRect(0, 0, cv.width, cv.height);
bits.forEach(b => {
b.x += b.vx; b.y += b.vy; b.vy += 0.35; b.a -= 0.008;
ctx.globalAlpha = Math.max(b.a, 0);
ctx.fillStyle = b.c;
ctx.fillRect(b.x, b.y, b.r, b.r * 1.6);
});
bits = bits.filter(b => b.a > 0 && b.y < cv.height + 20);
if (bits.length) requestAnimationFrame(tick);
}

yes.addEventListener("click", () => {
no.classList.add("hidden");
document.getElementById("ask").classList.add("hidden");
document.getElementById("done").classList.remove("hidden");
const cols = ["#c47a8c", "#8f4f63", "#ecd3d8", "#e8b4bf", "#ffffff"];
for (let i = 0; i < 160; i++) {
bits.push({ x: innerWidth / 2, y: innerHeight / 3, vx: (Math.random() - .5) * 14, vy: Math.random() * -12 - 2, r: Math.random() * 6 + 3, c: cols[i % 5], a: 1 });
}
tick();
});
