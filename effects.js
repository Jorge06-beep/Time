/* Botones magnéticos suaves (solo con ratón) */
(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = -999, y = -999;
    const pulls = new Map(); // botón -> desplazamiento actual
    const limit = v => Math.max(-4, Math.min(4, v)); // como mucho 4 px

    addEventListener("pointermove", e => { x = e.clientX; y = e.clientY; });

    (function frame() {
        document.querySelectorAll("button:not(.link)").forEach(button => {
            const p = pulls.get(button) || { x: 0, y: 0 };
            const box = button.getBoundingClientRect();
            const dx = x - (box.left + box.width / 2 - p.x);
            const dy = y - (box.top + box.height / 2 - p.y);
            const near = Math.abs(dx) < box.width / 2 + 20 && Math.abs(dy) < box.height / 2 + 20;
            p.x += ((near ? limit(dx * 0.08) : 0) - p.x) * 0.08;
            p.y += ((near ? limit(dy * 0.08) : 0) - p.y) * 0.08;
            button.style.translate = `${p.x}px ${p.y}px`;
            pulls.set(button, p);
        });
        requestAnimationFrame(frame);
    })();
})();
