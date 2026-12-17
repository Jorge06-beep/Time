/* ===== Batería: 84 casillas, una por año ===== */
const lifeGrid = document.getElementById("lifeGrid");
const fmt = (n, d = 1) => n.toLocaleString("es-ES", { maximumFractionDigits: d });

/* Celdas en columnas: se vacían de arriba abajo y de derecha a izquierda */
const cellAt = k => lifeGrid.children[(20 - Math.floor(k / 4)) * 4 + (k % 4)];
const charge = used => batteryPercentage.textContent = fmt((84 - used) / 84 * 100);
let lifeTimers = [];

function buildLife() {
    lifeTimers.forEach(clearTimeout);
    lifeTimers = [];
    if (lifeGrid.children.length) return;
    for (let i = 0; i < 84; i++) lifeGrid.appendChild(document.createElement("i"));
}

/* Carga que le queda a la batería k cuando se han gastado "used" años */
const left = (k, used) => Math.max(0, Math.min(1, k + 1 - used));

function setCell(cell, level, emptyClass) {
    cell.style.setProperty("--level", level);
    cell.className = level > 0.999 ? "" : level < 0.001 ? emptyClass : "partial";
}

/* Los años vividos se descargan uno a uno; el año en curso queda a medias */
function paintLife() {
    buildLife();
    const lived = Math.min(lifeAge, 84);
    const cells = Math.ceil(lived);
    for (let k = 0; k < cells; k++)
        lifeTimers.push(setTimeout(() => {
            setCell(cellAt(k), left(k, lived), "lived");
            charge(Math.min(k + 1, lived));
        }, 1400 + k * (4000 / cells)));
}

/* Las pantallas siguen gastando la batería donde acabó lo vivido */
function burnLife(years) {
    buildLife();
    const lived = Math.min(lifeAge, 84);
    const end = Math.min(84, lived + years);
    for (let k = 0; k < Math.ceil(lived); k++) setCell(cellAt(k), left(k, lived), "lived");
    charge(lived);
    const first = Math.floor(lived);
    const cells = end - lived > 0.001 ? Math.ceil(end) - first : 0;
    const step = 5000 / Math.max(cells, 1);
    if (!cells) wastedLifeYears.textContent = fmt(years);
    for (let n = 0; n < cells; n++)
        lifeTimers.push(setTimeout(() => {
            const k = first + n;
            const used = Math.min(k + 1, end);
            cellAt(k).style.setProperty("--level", left(k, lived)); // parte desde su carga actual
            cellAt(k).className = "burning";
            lifeTimers.push(setTimeout(() => setCell(cellAt(k), left(k, end), "lost"), 1200));
            wastedLifeYears.textContent = fmt(used - lived);
            charge(used);
        }, n * step));
}

/* ===== Recorrido final ===== */
const endScreen = document.getElementById("endScreen");
const endContent = document.getElementById("endContent");
let timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));

function step(html, ready) {
    showAbout(false);
    timers.forEach(clearTimeout);
    timers = [];
    endContent.classList.add("out");
    later(() => {
        endContent.innerHTML = html;
        endContent.querySelectorAll("[data-name]").forEach(el => el.textContent = userName);
        endContent.classList.remove("out");
        endScreen.scrollTop = 0;
        if (ready) ready();
    }, 2000);
}
const $ = id => document.getElementById(id);
const on = (id, fn) => $(id).addEventListener("click", fn, { once: true });

/* Dibujos de línea */
const art = body => `<svg class="art" viewBox="0 0 200 120" aria-hidden="true">${body.replace(/<(path|circle) /g, '<$1 pathLength="1" ')}</svg>`;
const head = (x, y) => `<circle cx="${x}" cy="${y}" r="10"/>`;
const walker = x => head(x, 45) + `<path d="M${x} 55V82L${x-10} 108M${x} 82l10 26M${x-13} 78L${x} 63l13 15"/>`;
const ground = '<path d="M20 110H180"/>';
/* dibujos en orden: comida, plan fuera, casa, música */
const icons = [
    art('<circle cx="100" cy="62" r="42"/><circle cx="100" cy="62" r="27"/><path d="M32 22v24q0 10 10 10t10-10V22M42 22v82M158 104V22q14 12 12 44h-12"/>'),
    art(walker(60) + walker(105) + '<circle cx="163" cy="28" r="13"/><path d="M163 6v-3M163 50v3M141 28h-3M185 28h3"/>' + ground),
    art('<path d="M45 58L100 16l55 42M58 49v61h84V49"/><path d="M100 94C60 70 80 50 100 66c20-16 40 4 0 28z"/>'),
    art('<circle cx="65" cy="92" r="13"/><circle cx="135" cy="80" r="13"/><path d="M78 92V32l70-14v62M78 46l70-14"/>')
];
/* dibujos extra, uno por idea */
const PICS = {
    meal: icons[0], walk: icons[1], home: icons[2], music: icons[3],
    bed: art('<path d="M30 100V35M30 78h140v22M50 78V62h30v16M80 68h80q10 0 10 10"/>'),
    book: art('<path d="M100 35Q70 18 35 28v70q35-10 65 7q30-17 65-7V28q-35-10-65 7v70"/>'),
    star: art('<path d="M100 15l13 31 34 3-26 22 8 33-29-18-29 18 8-33-26-22 34-3z"/>'),
    clock: art('<circle cx="100" cy="60" r="44"/><path d="M100 32v28l20 13"/>'),
    ball: art('<circle cx="100" cy="60" r="44"/><path d="M56 60h88M100 16v88M68 29q28 31 0 62M132 29q-28 31 0 62"/>'),
    sun: art('<circle cx="100" cy="60" r="22"/><path d="M100 14v12M100 94v12M54 60h12M134 60h12M68 28l8 8M124 84l8 8M132 28l-8 8M76 84l-8 8"/>'),
    suitcase: art('<path d="M50 42h100v62H50zM80 42V24h40v18M75 42v62M125 42v62"/>'),
    screen: art('<path d="M35 25h130v70H35zM80 110h40M100 95v15"/>'),
    talk: art('<path d="M25 20h90v50H65L45 88V70H25zM130 45h45v45h-12v16l-18-16H90V82"/>'),
    call: art('<path d="M65 14l18 26-12 12q14 26 40 40l12-12 26 18q-6 18-24 16-68-10-80-80q2-16 20-20z"/>'),
    mountain: art('<path d="M20 105L75 35l30 38 20-25 55 57zM62 52l13 8 12-9"/>'),
    tree: art('<path d="M100 108V72M70 108h60"/><circle cx="100" cy="42" r="30"/>')
};

/* móvil con un reloj dentro: horas que se van */
const phone = art('<path d="M76 8h48q8 0 8 8v92q0 8-8 8H76q-8 0-8-8V16q0-8 8-8zM90 17h20"/><circle cx="100" cy="64" r="22"/><path d="M100 50v14l11 7"/>');
/* sol saliendo */
const sunrise = art('<path d="M62 92a38 38 0 0 1 76 0M20 92h160M100 40V20M63 55L49 41M137 55l14-14M47 78l-19-5M153 78l19-5M60 108h80"/>');
/* amor propio: un espejo que te devuelve un corazón */
const mirror = art('<circle cx="100" cy="50" r="44"/><path d="M93 94v17q0 7 7 7t7-7V94"/><path d="M100 72C76 58 78 36 90 36q8 0 10 9q2-9 10-9c12 0 14 22-10 36z"/>');

PICS.mirror = mirror;

/* 1. Cuántos años quieres recuperar */
function showEndScreen() {
    batteryScreen.classList.remove("show");
    const remaining = Math.max(0, 84 - lifeAge);
    const max = Math.round(remaining * screenWasteHours / 24 * 10) / 10;
    setTimeout(() => endScreen.classList.add("show"), 2000);
    if (!max) return showNotOneDay();

    step(`<h2><span data-name></span>, ¿cuántos años quieres recuperar?</h2>
        <p class="big"><span id="years"></span> años</p>
        <input type="range" id="slider" min="0.1" max="${max}" step="0.1" value="${max / 2}" aria-label="Años a recuperar">
        <p id="cost"></p><p id="brave" role="alert"></p>
        <button class="continue-button" id="next">ESTO QUIERO RECUPERAR</button>`, () => {
        const update = () => {
            const years = Number($("slider").value);
            const less = years * 24 / remaining;
            $("years").textContent = fmt(years);
            $("cost").textContent = `Tienes que quitar ${fmt(less)} h al día. Te quedarían ${fmt(screenWasteHours - less)} h de pantalla.`;
        };
        $("slider").addEventListener("input", () => { $("brave").textContent = ""; update(); });
        update();
        $("next").addEventListener("click", () => {
            const years = Number($("slider").value);
            if (years < 2 && max >= 2) {
                $("brave").textContent = "Menos de 2 años no es suficiente. Sé más valiente: ¿cuánto te atreves a cambiar?";
                return $("slider").focus();
            }
            showMoments(years);
        });
    });
}

/* 2. Qué cabe en ese tiempo */
let recovered = 0;

function showMoments(years) {
    recovered = years;
    const perYear = years * 8766 / (84 - lifeAge); // horas libres cada año
    const group = ageGroup(userAge);
    const pics = group.pics.split(" ");
    const scenes = group.scenes.map(([hours, max, text], i) => ({ hours, max, text, svg: PICS[pics[i]] }));
    const fit = scenes.filter(s => perYear >= s.hours);
    const list = fit.length ? fit : [scenes[2]];
    step(`<h2>Tendrías unas ${fmt(perYear, 0)} horas más cada año</h2><p>Por ejemplo, una de estas cosas:</p><div id="moment"></div>
        <button class="continue-button" id="next" hidden>SEGUIR</button>`, () => {
        let i = 0;
        const next = () => {
            const s = list[i], box = $("moment");
            box.className = "";
            box.innerHTML = `${s.svg}<p class="big">${fmt(Math.max(1, Math.floor(Math.min(perYear / s.hours, s.max))), 0)}</p><p>${s.text}</p>`;
            if (++i === list.length) return $("next").hidden = false;
            later(() => box.className = "blur", 5500);
            later(next, 7500);
        };
        next();
        on("next", showNotOneDay);
    });
}

/* 3. No es cosa de un día + elección */
function showNotOneDay() {
    step(`<h2>Esto no se consigue en un solo día.</h2><p>Se consigue decidiéndolo muchos días seguidos.</p>`,
        () => later(showChoice, 4500));
}

function showChoice() {
    step(`<h2><span data-name></span>, ¿qué quieres hacer con tu vida?</h2>
        <div class="choices">
            <button class="choice cold" id="stay">${phone}<span>Dejarlo como está</span></button>
            <button class="choice" id="change">${sunrise}<span>Cambiar</span></button>
        </div>
        <p class="hold-hint">Mantén pulsado para elegir</p>`, () => {
        holdToConfirm([[$("stay"), showWarning], [$("change"), showGoodLife]]);
    });
}

/* Suma los años poco a poco hasta el total */
function countYears(years, total) {
    $("counter").hidden = !years;
    const tenths = Math.round(years * 10);
    for (let n = 0; n <= tenths; n++)
        later(() => $("age").textContent = (n / 10).toLocaleString("es-ES", { minimumFractionDigits: 1 }),
            n / Math.max(tenths, 1) * total);
}

/* Frase y dibujo se funden a la vez */
function tellStory(id, texts, keys) {
    const pics = keys.split(" ");
    texts.forEach((text, i) => {
        later(() => [$("pic"), $(id)].forEach(el => el.classList.add("swap")), i * 5000);
        later(() => {
            $("pic").innerHTML = PICS[pics[i]];
            $(id).textContent = text;
            [$("pic"), $(id)].forEach(el => el.classList.remove("swap"));
        }, 1000 + i * 5000);
    });
}

/* 4a. No cambiar */
function showWarning() {
    step(`<h2>Algún día querrás recuperar este tiempo.</h2><p>Y será demasiado tarde.</p>`,
        () => later(showLostLife, 5000));
}

function showLostLife() {
    const lost = ageGroup(userAge).lost;
    const lostYears = Math.max(0, 84 - lifeAge) * screenWasteHours / 24;
    
    step(`<div class="lost-life"><i class="sun"></i><div id="pic">${phone}</div><p class="so-far">En ese tiempo perdido has...</p><p class="so-far" id="missed"></p><p id="counter"><span id="age">0</span> años perdidos</p></div>`, () => {
        const total = 25000;
        countYears(lostYears, total);
        tellStory("missed", lost, ageGroup(userAge).lostPics);
        later(() => step(`<h2>Ya no queda tiempo que recuperar.</h2>
            <p>Para ti, hoy, todavía sí.</p>
            <button class="continue-button" id="back">VOLVER A ELEGIR</button>`,
            () => { showAbout(true); on("back", showChoice); }), total + 2000);
    });
}

/* 4b. Cambiar: una vida aprovechada */
function showGoodLife() {
    const moments = ageGroup(userAge).gained;
    
    step(`<div class="good-life"><i class="sun"></i><div id="pic">${mirror}</div><p class="so-far">En este tiempo recuperado has...</p><p class="so-far" id="gained"></p><p id="counter"><span id="age">0</span> años recuperados</p></div>`, () => {
        const total = 25000;
        countYears(recovered, total);
        tellStory("gained", moments, ageGroup(userAge).gainedPics);
        later(showChange, total + 2500);
    });
}

/* 4c. Compromiso + recordatorio */
function showChange() {
    const t = new Date();
    t.setDate(t.getDate() + 1);
    const tomorrow = new Date(t - t.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    step(`<h2>El cambio eres tú.</h2><p>Solo tú lo vas a conseguir.</p>
        <label for="date">¿Qué día quieres que te lo recordemos?</label>
        <input type="date" id="date" min="${tomorrow}" value="${tomorrow}">
        <button class="continue-button" id="save">AÑADIR A MI CALENDARIO</button>
        <button class="link" id="skip">Seguir sin recordatorio</button>`, () => {
        $("save").addEventListener("click", () => {
            if (!$("date").value || $("date").value < tomorrow) return $("date").focus();
            downloadReminder($("date").value);
            showWarmEnd();
        });
        on("skip", showWarmEnd);
    });
}

function downloadReminder(date) {
    const day = date.replaceAll("-", "");
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Tiempo//ES", "BEGIN:VEVENT",
        `UID:${Date.now()}@tiempo`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d{3}/g, "")}`,
        `DTSTART;VALUE=DATE:${day}`, "SUMMARY:Tu tiempo es tuyo",
        "DESCRIPTION:Decidiste cambiar. Deja el móvil un rato.",
        "BEGIN:VALARM", "TRIGGER:PT10H", "ACTION:DISPLAY", "DESCRIPTION:Tu tiempo es tuyo", "END:VALARM",
        "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    link.download = "recordatorio.ics";
    link.click();
}

/* 5. Final cálido */
function showWarmEnd() {
    step(`${mirror}<h2>Todo va a ir bien, <span data-name></span>.</h2>
        <p>Hoy has dado el primer paso. Ahora cierra esto y ve a vivirlo.</p>
        <button class="continue-button" id="restart">VOLVER A EMPEZAR</button>`, () => {
        showAbout(true);
        on("restart", () => {
            document.body.classList.add("leaving");
            if (audioContext) masterGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.5);
            setTimeout(() => location.reload(), 2500);
        });
    });
}
