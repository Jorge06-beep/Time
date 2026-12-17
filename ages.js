/* Actividades y frases según la edad.
   scenes: [horas que cuesta, máximo realista al año, texto], en el orden de los dibujos:
   comida, plan fuera, casa, música.
   gained / lost: completan "En este tiempo ... has..." */
const AGE_GROUPS = [
    { until: 17,
      pics: "meal walk talk music", gainedPics: "bed book star walk star", lostPics: "clock walk talk ball sun",
      scenes: [[1, 150, "cenas en casa contando cómo te ha ido"], [2, 80, "tardes en la calle con tus amigos"],
               [1, 100, "ratos con tus abuelos"], [15, 12, "canciones que aprendes a tocar"]],
      gained: ["Dormido bien antes de clase.", "Aprobado eso que se te resistía.", "Apuntado a algo que te daba vergüenza.",
               "Hecho amigos fuera de la pantalla.", "Descubierto lo que se te da bien."],
      lost: ["Estudiado a última hora, otra vez.", "Faltado a la quedada con tus amigos.", "Contestado sin mirar a quien te hablaba.",
             "Dejado el deporte que te gustaba.", "Pasado el verano en tu cuarto."] },
    { until: 29,
      pics: "meal mountain call music", gainedPics: "book suitcase star talk mirror", lostPics: "clock suitcase screen call bed",
      scenes: [[3, 60, "cenas con amigos sin mirar el móvil"], [6, 30, "excursiones de un día"],
               [0.5, 100, "llamadas a casa para preguntar qué tal"], [15, 12, "canciones que aprendes a tocar"]],
      gained: ["Terminado ese curso que empezaste.", "Hecho ese viaje que siempre aplazabas.", "Probado un trabajo o proyecto propio.",
               "Cuidado a los amigos que importan.", "Aprendido a estar a gusto contigo."],
      lost: ["Dejado el proyecto para el mes que viene.", "Dicho que no a aquel viaje.", "Visto la vida de otros en vez de vivir la tuya.",
             "Perdido el contacto con un buen amigo.", "Trasnochado sin recordar para qué."] },
    { until: 49,
      pics: "meal tree home music", gainedPics: "tree ball music home bed", lostPics: "clock tree ball screen home",
      scenes: [[1.5, 150, "cenas en familia sin pantallas en la mesa"], [3, 50, "tardes de parque o campo con los tuyos"],
               [0.5, 200, "ratos de juego o conversación en casa"], [15, 8, "canciones que aprendes a tocar"]],
      gained: ["Estado presente mientras los tuyos crecían.", "Recuperado el deporte y la energía.", "Retomado una afición que era solo tuya.",
               "Visitado a tus padres sin prisa.", "Descansado sin sentir culpa."],
      lost: ["Respondido «ahora voy» demasiadas veces.", "Perdido etapas que no se repiten.", "Aplazado la revisión médica y el deporte.",
             "Cenado cada uno con su pantalla.", "Dejado la visita a tus padres para otro día."] },
    { until: 64,
      pics: "meal walk call music", gainedPics: "walk talk book star sun", lostPics: "clock walk meal book screen",
      scenes: [[2, 80, "comidas largas con los tuyos"], [2, 100, "caminatas que cuidan tu salud"],
               [0.5, 150, "llamadas a hijos, hermanos o amigos"], [10, 10, "canciones que aprendes o recuperas"]],
      gained: ["Ganado salud caminando cada día.", "Reencontrado a viejos amigos.", "Enseñado a alguien lo que sabes.",
               "Empezado eso que dejaste a los veinte.", "Preparado la etapa que viene con ilusión."],
      lost: ["Pensado que ya era tarde para empezar.", "Dejado el paseo para mañana.", "Cancelado aquella comida de amigos.",
             "Guardado sin contar lo que sabes hacer.", "Mirado fotos ajenas en vez de hacer las tuyas."] },
    { until: Infinity,
      pics: "meal walk talk music", gainedPics: "talk walk home book sun", lostPics: "talk screen call walk screen",
      scenes: [[2, 100, "comidas con familia o amigos"], [1, 200, "paseos tranquilos en buena compañía"],
               [0.5, 200, "conversaciones con nietos, familia o vecinos"], [3, 40, "ratos de música, coro o baile"]],
      gained: ["Contado tus historias a quien quiere oírlas.", "Mantenido las piernas fuertes paseando.", "Visto a los tuyos más a menudo.",
               "Aprendido algo nuevo, porque sí.", "Disfrutado las mañanas sin prisa."],
      lost: ["Dejado esas historias sin contar.", "Pasado las tardes delante de la tele.", "Esperado a que te llamaran.",
             "Perdido el paseo de cada día.", "Mirado una pantalla con visita en casa."] }
];

const ageGroup = age => AGE_GROUPS.find(group => age <= group.until);
