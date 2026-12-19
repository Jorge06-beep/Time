
const startButton = document.getElementById("startButton");

const adviceScreen = document.getElementById("adviceScreen");

//Screen
const homeScreen = document.getElementById("homeScreen");
const reflectionScreen = document.getElementById("reflectionScreen");
const questionScreen = document.getElementById("questionScreen");
const livedTimeScreen = document.getElementById("livedTimeScreen");
const batteryScreen = document.getElementById("batteryScreen");
const decadeScreen = document.getElementById("decadeScreen");
const screenTimeScreen = document.getElementById("screenTimeScreen");

const cursorLight = document.querySelector(".cursor-light");

const nameQuestion = document.getElementById("nameQuestion");
const ageQuestion = document.getElementById("ageQuestion");

const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");

//Button
const nameButton = document.getElementById("nameButton");
const ageButton = document.getElementById("ageButton");

const livedContinueButton =
    document.getElementById("livedContinueButton");

const batteryContinueButton =
    document.getElementById("batteryContinueButton");

const decadeContinueButton =
    document.getElementById("decadeContinueButton");

const screenTimeButton =
    document.getElementById("screenTimeButton");


//Nombre
const nameGreeting = document.getElementById("nameGreeting");


//Lived
const livedYears = document.getElementById("livedYears");
const livedWeeks = document.getElementById("livedWeeks");
const livedDays = document.getElementById("livedDays");
const livedSeconds = document.getElementById("livedSeconds");


//Battery
const batteryLevel = document.getElementById("batteryLevel");
const batteryPercentage =
    document.getElementById("batteryPercentage");

const batteryMessage =
    document.getElementById("batteryMessage");

const batteryWasted =
    document.getElementById("batteryWasted");

const batteryWastedInfo =
    document.getElementById("batteryWastedInfo");

const wastedLifeYears =
    document.getElementById("wastedLifeYears");


//Decadas
const decadeLabel =
    document.getElementById("decadeLabel");

const decadeTitle =
    document.getElementById("decadeTitle");

const decadeMessages =
    document.getElementById("decadeMessages");

const decadeFinal =
    document.getElementById("decadeFinal");


//Pantallas
const screenTimeQuestion =
    document.getElementById("screenTimeQuestion");

const screenTimeHours =
    document.getElementById("screenTimeHours");

let screenWasteHours = 0;
let livedTimer;
let finalStage = false;


//Datos del usuario
let userName = "";
let userAge = 0;
let lifeAge = 0; // edad con la parte del año ya cumplida


/* =========================
   LUZ DEL CURSOR
========================= */

document.addEventListener("mousemove", (event) => {

    cursorLight.style.left =
        event.clientX + "px";

    cursorLight.style.top =
        event.clientY + "px";

    cursorLight.style.opacity = "1";

});


/* =========================
   COMENZAR
========================= */

startButton.addEventListener("click", () => {

    if (homeScreen.classList.contains("hide")) return;
    startSound();

    homeScreen.classList.add("hide");

    setTimeout(() => {

        reflectionScreen.classList.add("show");

        startReflectionSequence();

    }, 2200);

});


/* =========================
   SECUENCIA DE REFLEXIÓN
========================= */

function startReflectionSequence() {

    const messages = [

        document.getElementById("message1"),
        document.getElementById("message2"),
        document.getElementById("message3"),
        document.getElementById("message4"),
        document.getElementById("message5"),
        document.getElementById("message6"),
        document.getElementById("message7"),
        document.getElementById("message8")

    ];


    let currentMessage = 0;


    function showNextMessage() {

        if (currentMessage >= messages.length) {

            finishReflection();

            return;

        }


        const current =
            messages[currentMessage];


        current.classList.add("active");


        let visibleTime = 4200;


        if (currentMessage === 0) {

            visibleTime = 3500;

        }


        // Trabajamos / Estudiamos / Jugamos...
        if (currentMessage === 2) {

            visibleTime = 7500;

        }


        // EL TIEMPO PASA.
        if (currentMessage === 5) {

            visibleTime = 5000;

        }


        // Para ti / Para mí / Para todos
        if (currentMessage === 6) {

            visibleTime = 6000;

        }


        if (currentMessage === 7) {

            visibleTime = 4500;

        }


        setTimeout(() => {

            current.classList.remove("active");

            current.classList.add("fade-out");


            setTimeout(() => {

                current.classList.remove("fade-out");

                currentMessage++;


                setTimeout(() => {

                    showNextMessage();

                }, 500);

            }, 2000);

        }, visibleTime);

    }


    showNextMessage();

}


/* =========================
   TERMINAR REFLEXIÓN
========================= */

function finishReflection() {

    reflectionScreen.classList.remove("show");


    setTimeout(() => {

        questionScreen.classList.add("show");


        setTimeout(() => {

            nameInput.focus();

        }, 1800);

    }, 2200);

}


/* =========================
   PREGUNTA DEL NOMBRE
========================= */

nameButton.addEventListener(
    "click",
    showAgeQuestion
);


nameInput.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Enter") {

            showAgeQuestion();

        }

    }
);


function showAgeQuestion() {

    if (!nameQuestion.classList.contains("active")) return;

    const name =
        nameInput.value.trim();


    if (name === "") {

        nameInput.focus();

        return;

    }


    userName = name;


    nameGreeting.textContent =
        `Encantado, ${userName}.`;


    nameQuestion.classList.remove("active");

    nameQuestion.classList.add("fade-out");


    setTimeout(() => {

        nameQuestion.classList.remove(
            "fade-out"
        );


        ageQuestion.classList.add(
            "active"
        );


        setTimeout(() => {

            ageInput.focus();

        }, 800);

    }, 1200);

}


/* =========================
   PREGUNTA DE EDAD
========================= */

ageButton.addEventListener(
    "click",
    saveAge
);


ageInput.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Enter") {

            saveAge();

        }

    }
);


const MAX_AGE = 83;
const ageError = document.getElementById("ageError");

ageInput.addEventListener("input", () => ageError.textContent = "");

function saveAge() {

    if (!ageQuestion.classList.contains("active")) return;

    const age =
        parseInt(ageInput.value);


    if (age > MAX_AGE) {

        ageError.textContent =
            `Esta experiencia llega hasta los ${MAX_AGE} años. Escribe una edad igual o menor.`;
        ageInput.focus();

        return;

    }

    if (
        isNaN(age) ||
        age < 1
    ) {

        ageInput.focus();

        return;

    }


    ageError.textContent = "";
    userAge = age;

    /* sin mes indicado se toma medio año, que es la media */
    const month = document.getElementById("birthMonth").value;
    lifeAge = age + (month === "" ? 0.5 : (new Date().getMonth() - month + 12) % 12 / 12);


    console.log(
        "Nombre:",
        userName
    );

    console.log(
        "Edad:",
        userAge
    );


    ageQuestion.classList.remove(
        "active"
    );

    ageQuestion.classList.add(
        "fade-out"
    );


    setTimeout(() => {

        ageQuestion.classList.remove(
            "fade-out"
        );


        questionScreen.classList.remove(
            "show"
        );


        setTimeout(() => {

            livedTimeScreen.classList.add(
                "show"
            );

            startLivedTime();

        }, 1800);

    }, 1200);

}


/* =========================
   TIEMPO VIVIDO
========================= */

function startLivedTime() {

    const millisecondsPerSecond = 1000;

    const secondsPerDay =
        24 * 60 * 60;

    const secondsPerYear =
        365.25 * secondsPerDay;


    const startingSeconds =
        Math.floor(
            lifeAge * secondsPerYear
        );


    const startTime = Date.now();


    function updateLivedTime() {

        const elapsedSeconds =
            Math.floor(
                (Date.now() - startTime) /
                millisecondsPerSecond
            );


        const totalSeconds =
            startingSeconds +
            elapsedSeconds;


        const totalDays =
            Math.floor(
                totalSeconds /
                secondsPerDay
            );


        const totalWeeks =
            Math.floor(
                totalDays / 7
            );


        livedYears.textContent =
            userAge.toLocaleString(
                "es-ES"
            );


        livedWeeks.textContent =
            totalWeeks.toLocaleString(
                "es-ES"
            );


        livedDays.textContent =
            totalDays.toLocaleString(
                "es-ES"
            );


        document.getElementById("livedHours").textContent =
            Math.floor(totalSeconds / 3600).toLocaleString("es-ES");
        document.getElementById("livedMinutes").textContent =
            Math.floor(totalSeconds / 60).toLocaleString("es-ES");

        livedSeconds.textContent =
            totalSeconds.toLocaleString(
                "es-ES"
            );


    }


    updateLivedTime();
    livedTimer = setInterval(updateLivedTime, 250);

}


/* =========================
   MOSTRAR BATERÍA
========================= */

function showBatteryScreen() {

    if (!livedTimeScreen.classList.contains("show")) return;
    clearInterval(livedTimer);

    livedTimeScreen.classList.remove(
        "show"
    );


    setTimeout(() => {

        batteryScreen.classList.add(
            "show"
        );

        startBattery();

    }, 2200);

}


/* =========================
   BATERÍA DE LA VIDA
========================= */

function startBattery() {

    const maximumAge = 84;


    let remainingPercentage =
        (
            (maximumAge - lifeAge) /
            maximumAge
        ) * 100;


    remainingPercentage =
        Math.max(
            0,
            Math.min(
                100,
                remainingPercentage
            )
        );


    batteryPercentage.textContent = "100";


    /*
     * La batería comienza llena
     * visualmente y se descarga hasta
     * el porcentaje de vida restante.
     */

    paintLife();


    /*
     * Mensaje después de la descarga.
     */

    setTimeout(() => {

        batteryMessage.classList.add(
            "show"
        );

    }, 9500);


    /*
     * Después aparece CONTINUAR.
     */

    setTimeout(() => {

        batteryContinueButton.classList.add(
            "show"
        );

    }, 11500);

}


/* =========================
   IR A LAS DÉCADAS
========================= */

batteryContinueButton.addEventListener(
    "click",
    showDecadeScreen
);


livedContinueButton.addEventListener(
    "click",
    showBatteryScreen
);


function showDecadeScreen() {

    if (!batteryScreen.classList.contains("show")) return;
    if (finalStage) return showEndScreen();

    batteryScreen.classList.remove(
        "show"
    );


    setTimeout(() => {

        decadeScreen.classList.add(
            "show"
        );

        startDecadeReflection();

    }, 2200);

}


/* =========================
   REFLEXIÓN SEGÚN EDAD
========================= */

function startDecadeReflection() {

    let data;


    if (userAge < 10) {

        data = {

            decade:
                "0 — 9 AÑOS",

            title:
                "Tu historia apenas ha comenzado.",

            messages: [

                "Has vivido tus primeros años.",

                "Has descubierto personas, lugares y cosas por primera vez.",

                "Muchas de las cosas que hoy forman parte de ti comenzaron aquí."

            ],

            final:
                "Todavía tienes por delante una enorme cantidad de primeras veces."

        };

    }


    else if (userAge < 20) {

        data = {

            decade:
                "10 — 19 AÑOS",

            title:
                "Una parte de tu infancia ya quedó atrás.",

            messages: [

                "Algunas personas que conociste entonces ya no forman parte de tu día a día.",

                "Algunos lugares que fueron importantes para ti ya han cambiado.",

                "Y probablemente hubo momentos que no sabías que serían las últimas veces."

            ],

            final:
                "Hay cosas que no volverán. Pero todavía quedan muchas primeras veces."

        };

    }


    else if (userAge < 30) {

        data = {

            decade:
                "20 — 29 AÑOS",

            title:
                "Estás construyendo la vida que recordarás.",

            messages: [

                "Algunas amistades cambiarán.",

                "Algunos caminos se abrirán y otros desaparecerán.",

                "Habrá decisiones que algún día recordarás como puntos de inflexión.",

                "Y algunas oportunidades pasarán sin que sepas que eran oportunidades."

            ],

            final:
                "Todavía hay muchísimo por vivir. Pero este momento tampoco volverá."

        };

    }


    else if (userAge < 40) {

        data = {

            decade:
                "30 — 39 AÑOS",

            title:
                "Ya has vivido una parte importante de tu historia.",

            messages: [

                "Personas que estaban contigo hace diez años quizá ya no están.",

                "Algunas decisiones ya forman parte de tu pasado.",

                "Algunas etapas terminaron sin que supieras que eran las últimas.",

                "El tiempo empieza a sentirse diferente cuando miras hacia atrás."

            ],

            final:
                "Todavía quedan muchas cosas por vivir. Pero algunas ya solo existen en tus recuerdos."

        };

    }


    else if (userAge < 50) {

        data = {

            decade:
                "40 — 49 AÑOS",

            title:
                "Hay más historia detrás de ti.",

            messages: [

                "Has vivido miles de días que nunca volverán a repetirse.",

                "Has conocido personas que cambiaron tu vida.",

                "Has tomado decisiones que ya no pueden deshacerse.",

                "Y algunas etapas que parecían eternas terminaron sin avisar."

            ],

            final:
                "El pasado sigue creciendo. El futuro, cada vez, es más concreto."

        };

    }


    else if (userAge < 60) {

        data = {

            decade:
                "50 — 59 AÑOS",

            title:
                "Muchas de las cosas que recuerdas alguna vez fueron tu presente.",

            messages: [

                "Algunas personas ya no están.",

                "Algunos lugares han cambiado.",

                "Algunas oportunidades desaparecieron.",

                "Y muchos momentos que parecían normales se convirtieron en recuerdos."

            ],

            final:
                "No puedes recuperar el tiempo que pasó. Pero todavía puedes decidir qué hacer con el que queda."

        };

    }


    else if (userAge < 70) {

        data = {

            decade:
                "60 — 69 AÑOS",

            title:
                "Has acumulado décadas de recuerdos.",

            messages: [

                "Hay voces que escuchabas habitualmente y que ya guardan silencio.",

                "Hay lugares que ahora solo existen en tu memoria.",

                "Hay personas que fueron importantes y que ya forman parte de tu historia.",

                "Y hay momentos que entonces parecían normales y hoy darías mucho por repetir."

            ],

            final:
                "El pasado no puede volver. Pero cada día que queda sigue siendo un día que nunca antes has vivido."

        };

    }


    else if (userAge < 80) {

        data = {

            decade:
                "70 — 79 AÑOS",

            title:
                "Gran parte de tu vida ya se ha convertido en recuerdos.",

            messages: [

                "Muchas de las personas que conociste ya forman parte de tu historia.",

                "Muchas primeras veces ya ocurrieron.",

                "Hay momentos que nunca volverán a suceder de la misma manera.",

                "Y cada día que pasa convierte un momento presente en un recuerdo."

            ],

            final:
                "Todavía existe tiempo. Y todavía existe algo que hacer con él."

        };

    }


    else {

        data = {

            decade:
                "80 AÑOS O MÁS",

            title:
                "Has vivido prácticamente una vida entera.",

            messages: [

                "Miles de días han pasado.",

                "Millones de segundos se han convertido en recuerdos.",

                "Personas, lugares, decisiones, encuentros y despedidas forman parte de tu historia.",

                "Casi todo lo que podía ser una primera vez ya ocurrió."

            ],

            final:
                "Y aun así, este momento sigue siendo presente."

        };

    }


    /*
     * Colocamos el contenido.
     */

    decadeLabel.textContent =
        data.decade;

    decadeTitle.textContent =
        data.title;

    decadeFinal.textContent =
        data.final;


    decadeMessages.innerHTML = "";


    /*
     * Creamos cada frase.
     */

    data.messages.forEach(
        (message) => {

            const element =
                document.createElement("p");

            element.classList.add(
                "decade-message"
            );

            element.textContent =
                message;

            decadeMessages.appendChild(
                element
            );

        }
    );


    /*
     * Reiniciamos estados.
     */

    decadeLabel.style.opacity = "0";

    decadeTitle.style.opacity = "0";

    decadeFinal.classList.remove(
        "show"
    );

    decadeContinueButton.classList.remove(
        "show"
    );


    /*
     * Aparece la etiqueta.
     */

    setTimeout(() => {

        decadeLabel.style.opacity =
            "1";

    }, 700);


    /*
     * Aparece el título.
     */

    setTimeout(() => {

        decadeTitle.style.opacity =
            "1";

    }, 1200);


    const messageElements =
        document.querySelectorAll(
            ".decade-message"
        );


    /*
     * Aparecen progresivamente.
     */

    messageElements.forEach(
        (message, index) => {

            setTimeout(() => {

                message.classList.add(
                    "show"
                );

            }, 2300 + index * 1800);

        }
    );


    /*
     * Mensaje final.
     */

    const finalDelay =
        2300 +
        data.messages.length * 1800 +
        1500;


    setTimeout(() => {

        decadeFinal.classList.add(
            "show"
        );

    }, finalDelay);


    /*
     * En lugar de CONTINUAR,
     * aparece la pregunta:
     *
     * ¿ESTÁS PREPARADO PARA EL CAMBIO?
     *
     * El botón será SÍ.
     */

    setTimeout(() => {

        decadeContinueButton.textContent =
            "Continuar";

        decadeContinueButton.classList.add(
            "show"
        );

    }, finalDelay + 2500);

}


/* =========================
   DESPUÉS DE LAS DÉCADAS
========================= */

decadeContinueButton.addEventListener(
    "click",
    showScreenTimeScreen
);


function showScreenTimeScreen() {

    if (!decadeScreen.classList.contains("show")) return;

    decadeScreen.classList.remove(
        "show"
    );


    setTimeout(() => {

        screenTimeScreen.classList.add(
            "show"
        );

        startScreenTimeReflection();

    }, 2200);

}


/* =========================
   REFLEXIÓN SOBRE PANTALLAS
========================= */

function startScreenTimeReflection() {

    const messages = [
        document.getElementById("screenMessage1"),
        document.getElementById("screenMessage2"),
        document.getElementById("screenMessage3"),
        document.getElementById("screenMessage4")
    ];

    let currentMessage = 0;

    function showNextMessage() {

        if (currentMessage >= messages.length) {

            showScreenTimeQuestion();

            return;
        }

        const current =
            messages[currentMessage];

        current.classList.add("active");

        let visibleTime = 4200;

        if (currentMessage === 0) {
            visibleTime = 4000;
        }

        if (currentMessage === 1) {
            visibleTime = 5000;
        }

        if (currentMessage === 2) {
            visibleTime = 4000;
        }

        if (currentMessage === 3) {
            visibleTime = 4000;
        }

        setTimeout(() => {

            current.classList.remove("active");

            current.classList.add("fade-out");

            setTimeout(() => {

                current.classList.remove("fade-out");

                currentMessage++;

                setTimeout(() => {

                    showNextMessage();

                }, 500);

            }, 1800);

        }, visibleTime);
    }

    showNextMessage();
}


/* =========================
   PREGUNTA DE TIEMPO
========================= */

function showScreenTimeQuestion() {

    screenTimeQuestion.classList.add(
        "show"
    );


    setTimeout(() => {

        screenTimeHours.focus();

    }, 1200);

}


/* =========================
   GUARDAR TIEMPO DE PANTALLA
========================= */

screenTimeButton.addEventListener(
    "click",
    saveScreenTime
);


screenTimeHours.addEventListener(
    "keydown",
    (event) => {

        if (event.key === "Enter") {

            saveScreenTime();

        }

    }
);


function saveScreenTime() {

    if (!screenTimeQuestion.classList.contains("show")) return;

    const hours =
        parseFloat(
            screenTimeHours.value
        );


    if (
        isNaN(hours) ||
        hours < 0 ||
        hours > 24
    ) {

        screenTimeHours.focus();

        return;

    }


    screenWasteHours = hours;


    console.log(
        "Horas perdidas frente a pantallas:",
        screenWasteHours
    );


    /*
     * Desaparece la pregunta.
     */

    screenTimeQuestion.classList.remove(
        "show"
    );


    setTimeout(() => {

        screenTimeScreen.classList.remove(
            "show"
        );


        setTimeout(() => {

            /*
             * Ahora empieza la parte
             * reflexiva final.
             */

            adviceScreen.classList.add(
                "show"
            );

            startAdviceSequence();

        }, 1800);

    }, 1200);

}


/* =========================
   CONSEJO
========================= */

function startAdviceSequence() {

    const messages = [

        document.getElementById(
            "adviceMessage1"
        ),

        document.getElementById(
            "adviceMessage2"
        ),

        document.getElementById(
            "adviceMessage3"
        ),

        document.getElementById(
            "adviceMessage4"
        )

    ];


    let currentMessage = 0;


    function showNextMessage() {

        if (
            currentMessage >=
            messages.length
        ) {

            showWastedTimeBattery();

            return;

        }


        const current =
            messages[currentMessage];


        current.classList.add(
            "active"
        );


        let visibleTime = 4200;


        if (
            currentMessage === 0
        ) {

            visibleTime = 4500;

        }


        if (
            currentMessage === 2
        ) {

            visibleTime = 5000;

        }


        if (
            currentMessage === 3
        ) {

            visibleTime = 5000;

        }


        setTimeout(() => {

            current.classList.remove(
                "active"
            );

            current.classList.add(
                "fade-out"
            );


            setTimeout(() => {

                current.classList.remove(
                    "fade-out"
                );

                currentMessage++;


                setTimeout(() => {

                    showNextMessage();

                }, 500);

            }, 1800);

        }, visibleTime);

    }


    showNextMessage();

}


/* =========================
   BATERÍA DEL TIEMPO PERDIDO
========================= */

function showWastedTimeBattery() {

    adviceScreen.classList.remove(
        "show"
    );


    setTimeout(() => {

        batteryScreen.classList.add(
            "show"
        );


        calculateFutureScreenTime();

    }, 2200);

}


/* =========================
   CALCULAR TIEMPO PERDIDO
========================= */

function calculateFutureScreenTime() {

    finalStage = true;
    batteryScreen.classList.add("wasted");

    const maximumAge = 84;


    /*
     * Años que le quedan a la persona
     * hasta los 84.
     */

    const remainingYears =
        Math.max(
            0,
            maximumAge - lifeAge
        );


    /*
     * Si, por ejemplo, pierde 4 horas
     * al día:
     *
     * 4 / 24 = 16.67%
     *
     * Por tanto, perdería ese porcentaje
     * de los años restantes.
     */

    const wastedYears =
        remainingYears *
        (screenWasteHours / 24);


    /*
     * Porcentaje de toda la vida
     * que representan esos años.
     */

    const wastedPercentage =
        (
            wastedYears /
            maximumAge
        ) * 100;


    /*
     * Porcentaje de vida que todavía
     * queda disponible.
     */

    const remainingPercentage =
        (
            remainingYears /
            maximumAge
        ) * 100;


    console.log(
        "Años restantes:",
        remainingYears
    );

    console.log(
        "Años perdidos por pantallas:",
        wastedYears
    );

    console.log(
        "Porcentaje de vida perdido:",
        wastedPercentage
    );


    /*
     * Mostramos los años perdidos.
     */

    


    batteryWastedInfo.classList.remove("show");
    batteryMessage.classList.remove("show");
    batteryContinueButton.classList.remove("show");
    wastedLifeYears.textContent = "0";
    setTimeout(() => burnLife(wastedYears), 1800);


    /*
     * Después aparece la explicación.
     */

    setTimeout(() => {

        batteryWastedInfo.classList.add(
            "show"
        );

    }, 1800);


    /*
     * Finalmente aparece el mensaje.
     */

    setTimeout(() => {

        batteryMessage.textContent =
            "El tiempo que pasa no se recupera.";

        batteryMessage.classList.add(
            "show"
        );

    }, 7500);


    /*
     * El botón final.
     */

    setTimeout(() => {

        batteryContinueButton.textContent =
            "CAMBIARLO";

        batteryContinueButton.classList.add(
            "show"
        );

    }, 9000);

}


