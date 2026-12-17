/* Botón «Conóceme»: el menú crece desde el propio botón */

/* CAMBIA ESTO por tu usuario de Instagram (sin @) */
const INSTAGRAM = "jorge.pm_06";
/* Cuando tengas tu web de webs, pon aquí su dirección */
const PORTFOLIO = "";

const about = document.getElementById("about");
const aboutButton = document.getElementById("aboutButton");

document.getElementById("igLink").href = `https://instagram.com/${INSTAGRAM}`;
if (PORTFOLIO) {
    const link = document.getElementById("webLink");
    link.href = PORTFOLIO;
    link.textContent = "Mis webs";
}

function toggleMenu(open) {
    about.classList.toggle("open", open);
    aboutButton.setAttribute("aria-expanded", open);
}

function showAbout(visible) {
    about.hidden = !visible;
    toggleMenu(false);
}

aboutButton.addEventListener("click", () => toggleMenu(!about.classList.contains("open")));
addEventListener("pointerdown", e => { if (!about.contains(e.target)) toggleMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape") toggleMenu(false); });
document.getElementById("startButton").addEventListener("click", () => showAbout(false));

/* Mantener pulsado para confirmar */
function holdToConfirm(buttons, time = 1500) {
    let timer, done = false;
    buttons.forEach(([button, action]) => {
        const vibrate = ms => { if (navigator.vibrate && navigator.userActivation?.hasBeenActive !== false) navigator.vibrate(ms); };
        const cancel = () => {
            if (!button.classList.contains("holding")) return;
            clearTimeout(timer);
            button.classList.remove("holding");
            vibrate(0);
        };
        const start = () => {
            if (done) return;
            cancel();
            button.classList.add("holding");
            vibrate(time);
            timer = setTimeout(() => { done = true; action(); }, time);
        };
        const isKey = e => e.key === "Enter" || e.key === " ";

        button.addEventListener("pointerdown", e => { if (e.button === 0) start(); });
        ["pointerup", "pointerleave", "pointercancel", "blur", "keyup"].forEach(type => button.addEventListener(type, cancel));
        button.addEventListener("keydown", e => { if (isKey(e)) { e.preventDefault(); if (!e.repeat) start(); } });
        button.addEventListener("contextmenu", e => e.preventDefault());
    });
}
