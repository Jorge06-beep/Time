/* Sonido de fondo con Web Audio. Los acordes se programan con antelación
   en el reloj de audio, así no dependen de los temporizadores de la página. */
let audioContext, masterGain, muted = false, nextChord = 0, chordIndex = 0;
const VOLUME = 0.22;

const chords = [
    [130.81, 196.00, 329.63, 493.88],
    [110.00, 164.81, 261.63, 392.00],
    [87.31, 174.61, 261.63, 329.63],
    [98.00, 146.83, 246.94, 329.63]
];

function note(freq, start, length, volume) {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, audioContext.currentTime);
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + length * 0.4);
    gain.gain.linearRampToValueAtTime(0, start + length);
    osc.connect(gain).connect(masterGain);
    osc.onended = () => gain.disconnect();
    osc.start(start);
    osc.stop(start + length);
}

/* Mantiene programados los próximos 30 segundos, sin amontonar acordes */
function schedule() {
    const now = audioContext.currentTime;
    if (nextChord < now) nextChord = now + 0.1;
    while (nextChord < now + 30) {
        const chord = chords[chordIndex++ % chords.length];
        chord.forEach(freq => note(freq, nextChord, 11, 0.16));
        note(chord[2] * 2, nextChord + 3 + Math.random() * 3, 3, 0.04);
        nextChord += 8;
    }
}

function startSound() {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context || audioContext) return;

    audioContext = new Context({ latencyHint: "playback" }); // búfer grande: menos chasquidos
    const compressor = audioContext.createDynamicsCompressor(); // evita saturación
    masterGain = audioContext.createGain();
    masterGain.gain.value = VOLUME;
    masterGain.connect(compressor).connect(audioContext.destination);

    schedule();
    setInterval(schedule, 2000);

    /* Pausa limpia al salir de la pestaña y recuperación al volver */
    const wake = () => { if (!document.hidden && audioContext.state !== "running") audioContext.resume(); };
    document.addEventListener("visibilitychange", () => document.hidden ? audioContext.suspend() : wake());
    addEventListener("pointerdown", wake);
    addEventListener("keydown", wake);

    const button = document.getElementById("soundButton");
    button.hidden = false;
    button.addEventListener("click", () => {
        muted = !muted;
        masterGain.gain.setTargetAtTime(muted ? 0 : VOLUME, audioContext.currentTime, 0.3);
        button.textContent = muted ? "Activar sonido" : "Silenciar";
    });
}
