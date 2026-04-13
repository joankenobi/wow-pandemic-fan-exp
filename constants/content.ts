export const contentData = {
  welcome: {
    title: 'Bienvenido',
    text: 'Selecciona una opción del menú para ver la información.',
  },
  unoVsTodos: {
    title: 'Uno vs. Todos - Jugador Lich King',
    text: [
      'Un jugador asume el papel del Rey Lich, aumentando el posible recuento de jugadores a 6.',
      'Después de que todos los jugadores de héroes han tomado su turno, el jugador de Lich King toma su turno. Al comienzo del turno del jugador de Lich King, obtienen una serie de acciones basadas en la cantidad de jugadores de héroes, como se detalla a continuación.',
      '● 1, 2 o 3 jugadores de héroes: 2 acciones',
      '● 4 jugadores de héroes: 3 acciones',
      '● 5 jugadores de héroes: 4 acciones',
      'Acciones', // Title for actions section
      'Cuando hay menos de 5 jugadores de héroes, el jugador de Lich King puede guardar cualquier acción no utilizada hasta su próximo turno, pero no pueden exceder las 4 acciones guardadas.',
      'En el turno del jugador de Lich King, pueden usar sus acciones para realizar las siguientes habilidades, con algunas habilidades que cuestan más de 1 acción para realizar.',
      '● 1 Acción - Ataque con Necrofago: Elija 1 Héroe que esté en un espacio con al menos 1 Necrofago y lance 1 dado. Por cada éxito, causó 1 daño a ese héroe. El héroe y otros héroes en su espacio pueden jugar cartas de "defender" para evitar el daño.',
      '● 1 Acción - Hungers de Frostmourne: elija 1 héroe que esté en el espacio de la ciudadela de Icecrown y lance 1 dado. Por cada éxito, causa 1 daño a ese héroe. El héroe y otros héroes en su espacio pueden jugar cartas de "defender" para evitar el daño. (No puedes realizar esta acción hasta que las 3 misiones se hayan completado).',
      '● 1 Acción - Mover Necrofago: elija 1 Necrofago y muévalo a un espacio conectado. No puedes mover un Necrofago a un espacio que ya tiene 3 Necrofagos.',
      '● 2 Acciones - Cambiar regiones: mueva al Rey Lich a una región de su elección. (Una vez que se hayan completado las 3 misiones, ya no puedes realizar esta acción).',
      '● 2 Acciones - Ejercer influencia: elija 1 región. La presencia del Rey de Lich también afectará a esa región hasta el comienzo de su próximo turno.',
      '● 2 Acciones - Invocar Abominación: si hay 0 abominaciones en el juego, coloque 1 abominación en uno de los siguientes espacios de su elección.',
      '○ El espacio de la ciudadela de Icecrown o un espacio conectado. (No puedes colocar una abominación en el espacio de la ciudadela de Icecrown hasta que se hayan completado las 3 misiones).',
      '○ Un espacio de misión o un espacio conectado.',
      '○ Uno de los espacios iniciales de los jugadores de héroes o un espacio conectado.',
      '● 3 Acciones - active las abominaciones: activar el paso "activar abominaciones".',
      '● 3 Acciones - Explosión del cadáver: elija un espacio con al menos 1 Necrofago y al menos 1 héroe. Deseche cualquier número de Necrofagos en ese espacio, dar 1 daño a cada héroe en ese espacio por cada 1 Necrofago descartado. Alternativamente, elija un espacio con al menos 1 abominación y al menos 1 héroe en él. Deseche cualquier cantidad de abominaciones en ese espacio, causando 2 daños a cada héroe en ese espacio por cada 1 abominación descartada. El héroe (ES) y otros héroes en el espacio pueden jugar cartas de "defender" para evitar el daño.',
      '● 4 Acciones - Desfile: la presencia del Rey de Lich también afectará a todas las regiones hasta el comienzo de su próximo turno.',
      '● 4 Acciones - Invocar Necrofagos: desencadenan el paso de "Invocar Necrofagos". Voltear, uno a la vez, Como muchas cartas de despliegue desde la parte superior del mazo de despliegue igual a la mitad de la tasa de despliegue actual (que se muestra por la pista de despliegue), redondeadas.',
    ],
  },
  superAbominations: {
    title: 'Super Abominations',
    text: [
      'Haz clic en los botones para generar Super Abominaciones al azar. Cada botón mostrará su propio resultado.',
      'Personaliza cada abominación con los colores de WoW haciendo clic en el círculo de color. Puedes elegir entre 16 colores temáticos del juego o crear tu propio color. Las selecciones se guardarán automáticamente y permanecerán incluso si recargas la página.',
      'Activa la opción "Evitar repetir habilidades" para que cada abominación tenga una habilidad única. Una vez que aparezca una habilidad no volverá a aparecer en ninguna abominación. Cuando todas sean destruidas, usa el botón para comenzar una nueva invasión.'
    ],
    abilities: [
      {
        name: "Blindado",
        description: "La abominación requiere 1 daño más para la derrota, y cualquier héroe que luche contra él o contribuya con cartas a otro héroe que lucha contra él no puede jugar más de 1 carta de 'combate'."
      },
      {
        name: "Ataque de fragmentación",
        description: "Después de que un héroe realiza una accion de combate y no logra derrotar a la abominación, Da 1 daño a un héroe en un espacio conectado (elija qué héroe si son equidistantes)."
      },
      {
        name: "Cadenas constrictivas",
        description: "Los héroes no pueden abandonar el espacio de la abominación. Si quieren moverse a través de su espacio, su movimiento terminará en su espacio y perderán cualquier movimiento sobrante que puedan haber tenido (afecta a las cartas de 'travesia')."
      },
      {
        name: "Veneno corrosivo",
        description: "Si la abominación daña a un héroe durante una pelea o el paso de 'activar abominaciones', no causa daño. En cambio, durante el próximo turno del héroe, sufrirán 1 daño cada vez que tomen la acción de pelea. No pueden jugar cartas de 'defender' para evitar el daño."
      },
      {
        name: "PRIPPE",
        description: "Si la abominación daña a un héroe durante una pelea o el paso de 'activar abominaciones', el héroe no puede jugar cartas de 'viajar' durante su próximo turno. (Esto no se aplica a las cartas contribuyentes cuando se realiza una mision)."
      },
      {
        name: "Huelga debilitante",
        description: "Si la abominación daña a un héroe durante una pelea o el paso de 'activar abominaciones', El héroe debe descartar 1 carta de su mano. Si no tienen ninguna tarjeta para descartar, sufren 1 daño. Además, el límite de su mano se reduce de 7 a 6 hasta después de haber sacado 2 cartas del mazo de héroes al completar su próximo turno."
      },
      {
        name: "Huelga desmoralizadora",
        description: "Si la abominación daña a un héroe durante una pelea o el paso de 'activar abominaciones', el héroe no puede contribuir con cartas cuando ellos u otro héroe realiza una mision, dura hasta el final de su próximo turno."
      },
      {
        name: "Enfurto",
        description: "Cuando un héroe lucha contra la abominación, no puede jugar más de 1 carta de 'defender'. Después de que un héroe lo derrota Inmediatamente hace 1 daño al héroe y el héroe no puede jugar cartas de 'defender' para evitar el daño."
      },
      {
        name: "Slurry",
        description: "Después de que un héroe pelea y no logra derrotar a la abominación, tira 2 dados para atacar al héroe y al héroe se tira 2 dados para defenderse (también pueden jugar cartas de 'defender'). Cualquier daño infligido por esta habilidad se suma al 1 daño que normalmente haría la abominación."
      },
      {
        name: "Frenzy",
        description: "Cuando un héroe lucha contra la abominación, inmediatamente hace 1 daño al héroe y el héroe no puede jugar cartas de 'defender' para evitar el daño."
      },
      {
        name: "Huelga de odio",
        description: "Después de que un héroe pelea y no pierda la abominación, Elige al héroe en su espacio o un espacio conectado que tiene la salud actual más alta y les da 1 daño (elija qué héroe si tienen la misma salud actual)."
      },
      {
        name: "Crack de cabeza",
        description: "Si la abominación daña a un héroe durante una pelea o el paso de 'activar abominaciones', Ni el héroe ni sus aliados pueden usar ni beneficiarse de sus habilidades hasta el final del próximo turno de ese héroe."
      },
      {
        name: "Carne inmolada",
        description: "Cuando un héroe se mueve al espacio de la abominación por primera vez en su turno, inmediatamente sufren 1 daño y no pueden jugar cartas de 'defender' para evitar el daño."
      },
      {
        name: "Mind Pot",
        description: "Si la abominación dañara a un héroe durante una pelea o el paso de 'activar abominaciones', no causa daño. En cambio, durante el próximo turno del héroe, sufrirán 1 daño cada vez que tomen la acción de misiones. No pueden jugar cartas de 'defender' para evitar el daño."
      },
      {
        name: "Huelga mortal",
        description: "Si la abominación daña a un héroe durante una pelea o el paso de 'activar abominaciones', el héroe no puede jugar cartas de 'sanar' o beneficiarse de las cartas de 'sanar' de otros héroes hasta el final de su próximo turno. (Esto no se aplica a las cartas contribuyentes cuando se se realiza una mision)."
      },
      {
        name: "Rend",
        description: "Si la abominación dañara a un héroe durante una pelea o el paso de 'activar abominaciones', no causa daño. En cambio, durante el próximo turno del héroe, sufrirán 1 daño cada vez que tomen la acción de movimiento. No pueden jugar cartas de 'defender' para evitar el daño."
      },
      {
        name: "Rot Aura",
        description: "Los héroes en la misma región que la abominación cuando toman la acción de la ruta de vuelo sufrirán 1 daño, y sufrirán 1 daño si toman una acción de la ruta de vuelo para moverse a una fortaleza en la misma región que la abominación. No pueden jugar cartas de 'defender' para evitar el daño."
      },
      {
        name: "Whockwave",
        description: "Después de que la abominación se mueve durante el paso de 'activar abominaciones', elige un espacio conectado y otro espacio conectado al primero. Un héroe en cada espacio sufre 1 daño (elija qué héroe si múltiples están en un espacio)."
      },
      {
        name: "Siege Monster",
        description: "Los héroes no pueden tomar una acción de ruta de vuelo para moverse a una fortaleza en la misma región que la abominación. Los héroes que toman la acción del descansar en una fortaleza en la misma región no curan 1 daño adicional. Cuando un héroe lo lucha, si algún ghouls también está en su espacio, cualquier daño que el héroe realice primero debe trasladarse a los ghouls en el espacio."
      },
      {
        name: "Bolt de limo",
        description: "Durante el paso de 'activar abominaciones', la abominación se mueve normal, pero puede dañar a un héroe en un espacio conectado (elija qué héroe si los héroes están presentes tanto en su espacio como en un espacio conectado)."
      }
    ]
  }
};