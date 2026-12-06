
const ui = document.getElementById("ui");
const totalItems = 100;

for (let i = 0; i < totalItems; i++) {

    const t = (Math.PI * 2 * i) / totalItems;

    // Heart shape formula
    const x = 16 * Math.pow(Math.sin(t), 3);

    const y = -(
        13 * Math.cos(t)
        - 5 * Math.cos(2 * t)
        - 2 * Math.cos(3 * t)
        - Math.cos(4 * t)
    );

    const love = document.createElement("div");
    love.className = "love";

    const distance = Math.sqrt(x * x + y * y);
    const angle = Math.atan2(x, y) * (180 / Math.PI);

    love.style.setProperty("--distance", `${distance * 7}px`);
    love.style.setProperty("--angle", `${angle}deg`);

    love.style.animationDelay = `${i * 0.02}s`;

    love.innerHTML = `
        <div class="love_word">Sokeen Khan </div>
    `;

    ui.appendChild(love);
}
