/* NovaBot — Banco de respuestas (Standalone, sin backend)
   v3.0 — Actualizado al contexto real del proyecto NovaBlocks
   ─────────────────────────────────────────────────────────
   • App con 2 botones: Entorno Virtual + Requerimientos
   • Personajes: Nova (lobo) + Rabbit (conejo)
   • Jugador en primera persona con doble joystick
   • Entorno: oficina de TI con varios cuartos interconectados
   • Niveles de programación por bloques en las paredes
*/

const NOVABOT_DATA = {
  "default": "📘 RESPUESTA DIRECTA\n\nDisculpa, no tengo una respuesta predefinida para esa pregunta. Mi base de conocimiento abarca los temas principales del proyecto NovaBlocks.\n\n🔗 EN NOVABLOCKS\n\nPuedo responderte sobre:\n- **El proyecto NovaBlocks** (qué es, cómo funciona, su menú de 2 botones)\n- **El Entorno Virtual** (oficina de TI en primera persona)\n- **Los personajes Nova y Rabbit** (modelado y animaciones)\n- **Los joysticks virtuales** (movimiento y cámara 360°)\n- **Los niveles en las paredes** (programación por bloques)\n- **Progresión de dificultad** (bloques básicos, bucles, condiciones)\n- **Tecnologías**: Unity, Blender, FBX, C#\n- **Conceptos de programación**: algoritmos, variables, bucles, condiciones\n- **Requerimientos técnicos** del proyecto\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es NovaBlocks?\n▶ ¿Cómo funciona el Entorno Virtual?\n▶ ¿Quiénes son Nova y Rabbit?",

  "welcomePrincipiante": "📘 RESPUESTA DIRECTA\n\n¡Genial! 🟢 Adaptaré mis explicaciones a un nivel introductorio, con analogías cotidianas y sin términos técnicos complicados.\n\nNovaBlocks es como un videojuego educativo donde tú eres el protagonista: caminas en primera persona por una oficina virtual de tecnologías (como las que ves en películas), escuchas el sonido de computadoras y teléfonos, y al acercarte a ciertas paredes aparecen retos de programación por bloques que tienes que resolver para avanzar al siguiente cuarto.\n\n🔗 EN NOVABLOCKS\n\nComo principiante, te recomiendo este orden:\n1. Conocer el **menú principal** (solo 2 botones: Entorno Virtual y Requerimientos)\n2. Entender qué es el **Entorno Virtual**\n3. Conocer a **Nova** (lobo) y **Rabbit** (conejo)\n4. Aprender cómo usar los **joysticks virtuales**\n5. Descubrir cómo aparecen los **niveles de bloques en las paredes**\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es NovaBlocks?\n▶ ¿Cómo funciona el Entorno Virtual?\n▶ ¿Quiénes son Nova y Rabbit?",

  "welcomeMedio": "📘 RESPUESTA DIRECTA\n\n¡Perfecto! 🔵 Ajustaré mis explicaciones a un nivel intermedio, usando terminología técnica básica sin asumir conocimiento avanzado.\n\nNovaBlocks es una aplicación Android con un Entorno Virtual en primera persona modelado en Blender e implementado en Unity. El jugador explora una oficina de TI con doble joystick táctil, atraviesa varios cuartos y, en las paredes de cada cuarto, encuentra niveles de programación visual por bloques con dificultad creciente.\n\n🔗 EN NOVABLOCKS\n\nA nivel intermedio, los temas más interesantes son:\n- La arquitectura del juego en Unity (escenas, GameObjects, scripts en C#)\n- El sistema de **doble joystick virtual** (movimiento + cámara 360°)\n- El proceso de modelado de **Nova y Rabbit** en Blender\n- La construcción del entorno 3D de la oficina con servidores, racks y cubículos\n- El sistema de **niveles activados desde paredes** mediante interacción táctil\n- El sonido ambiental de oficina como recurso de inmersión\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo funciona el sistema de joysticks?\n▶ ¿Cómo se activan los niveles en las paredes?\n▶ ¿Qué tecnologías usa NovaBlocks?",

  "welcomeTecnico": "📘 RESPUESTA DIRECTA\n\n¡Excelente! 🟣 Configuraré las explicaciones a nivel técnico avanzado. Usaré terminología precisa: GameObject, Collider, Raycast, Coroutine, Animator Controller, CharacterController, AudioSource, Canvas, etc.\n\nPuedo profundizar en detalles de implementación: pipeline Blender → Unity vía FBX, arquitectura del entorno 3D, sistema de input táctil con joysticks virtuales basado en EventSystems, cámara en primera persona, triggers de pared para abrir niveles y audio espacial de la oficina.\n\n🔗 EN NOVABLOCKS\n\nA nivel técnico, los puntos clave del proyecto son:\n- Pipeline FBX de Blender a Unity (geometría, materiales, rigging, animaciones de Nova y Rabbit)\n- Sistema dual de joysticks táctiles con `EventSystems` y Canvas UI\n- Control en primera persona con `CharacterController` y rotación de cámara 360°\n- `AudioSource` ambiental para el sonido de oficina de TI\n- `Collider` + `Raycast` o triggers para detectar interacción con las paredes\n- Activación de niveles de bloques como overlays UI sobre la escena 3D\n- Implementación de corrutinas en C# para ejecución secuencial de los bloques programados\n- Animator Controller con state machines para los Nova trabajando como NPCs\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo se implementa el joystick virtual en Unity?\n▶ ¿Cómo se detecta la interacción con las paredes?\n▶ ¿Qué pipeline de renderizado usa Unity para este proyecto?",

  "responses": [
    {
      "keywords": [
        "que es novablocks", "qué es novablocks", "que es nova blocks", "describe novablocks",
        "describe nova blocks", "explicame novablocks", "explícame novablocks", "de que trata",
        "de qué trata", "que hace novablocks", "qué hace novablocks", "para que sirve novablocks",
        "para qué sirve novablocks", "que es la aplicacion", "qué es la aplicación",
        "que es la app", "qué es la app", "que es el proyecto", "qué es el proyecto"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\n**NovaBlocks** es una aplicación educativa interactiva para dispositivos Android cuya verdadera mecánica de juego ocurre dentro de un **Entorno Virtual**: una oficina del Departamento de Tecnologías de la Información (TI) modelada en Blender e implementada en Unity, que el usuario explora **en primera persona** con dos joysticks táctiles.\n\nAl abrir la app, el menú principal muestra **solo 2 botones**:\n\n1. **Entorno Virtual** — La verdadera interacción del juego. Inicia la experiencia inmersiva donde el jugador recorre la oficina, escucha el sonido ambiental de TI y resuelve niveles de programación por bloques que aparecen en las paredes de cada cuarto.\n2. **Requerimientos** — Una pantalla informativa que indica la memoria RAM disponible, la versión mínima de Android y demás especificaciones técnicas para ejecutar la aplicación.\n\n🔗 EN NOVABLOCKS\n\nEl objetivo pedagógico es introducir al estudiante en el pensamiento computacional y la lógica algorítmica, combinando inmersión 3D con programación visual. A medida que el jugador avanza de un cuarto a otro de la oficina, los niveles de bloques se vuelven más complejos: empiezan con bloques básicos y luego se agregan **bucles**, **condiciones** y más estructuras.\n\nLa aplicación está construida con **Unity** para la lógica del juego y el entorno 3D, **Blender** para el modelado del escenario y los personajes **Nova** (lobo) y **Rabbit** (conejo), y **C#** para los scripts.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo funciona el Entorno Virtual?\n▶ ¿Quiénes son Nova y Rabbit?\n▶ ¿Cómo aparecen los niveles en las paredes?"
    },
    {
      "keywords": [
        "menu principal", "menú principal", "menu de inicio", "menú de inicio",
        "pantalla principal", "dos botones", "2 botones", "botones del menu",
        "botones del menú", "que botones tiene", "qué botones tiene",
        "cuantos botones", "cuántos botones", "que opciones tiene", "qué opciones tiene",
        "pantalla de inicio", "menu", "menú"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nAl abrir NovaBlocks, el **menú principal** es minimalista: contiene exactamente **dos botones**:\n\n1. **Entorno Virtual** — Es donde realmente sucede el juego. Lanza la experiencia inmersiva en primera persona dentro de la oficina de TI, con los joysticks virtuales, el sonido ambiental y los niveles de programación en las paredes.\n\n2. **Requerimientos** — Es una pantalla puramente informativa que muestra los datos técnicos necesarios para que la app funcione bien: memoria RAM mínima, versión de Android requerida, espacio de almacenamiento, etc.\n\n🔗 EN NOVABLOCKS\n\nEste diseño de menú simplificado responde a una filosofía minimalista: el usuario no necesita navegar por configuraciones complicadas, ya que toda la mecánica educativa (exploración + programación por bloques) está concentrada dentro del Entorno Virtual. La separación entre estos dos botones es clara: uno es la experiencia, el otro es información técnica.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es el Entorno Virtual?\n▶ ¿Qué muestra la pantalla de Requerimientos?\n▶ ¿Cómo inicio el juego?"
    },
    {
      "keywords": [
        "entorno virtual", "entorno", "recorrido virtual", "oficina ti", "oficina de ti",
        "oficina virtual", "area de ti", "área de ti", "departamento ti", "departamento de ti",
        "explorar oficina", "como funciona el entorno", "cómo funciona el entorno",
        "que es el entorno", "qué es el entorno", "entorno inmersivo", "entorno 3d",
        "como funciona el recorrido", "cómo funciona el recorrido", "que es el recorrido",
        "qué es el recorrido", "como es el juego", "cómo es el juego"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nEl **Entorno Virtual** es la verdadera interacción del juego en NovaBlocks. Es un escenario 3D modelado completamente en **Blender** y exportado a **Unity**, que simula una oficina del Departamento de Tecnologías de la Información.\n\n**Cómo es la experiencia:**\n\n- El jugador inicia **en primera persona** dentro de la oficina\n- Desde el primer momento se escucha un **sonido ambiental** auténtico: computadoras funcionando, mouse, teléfonos sonando, ventiladores de servidores, teclados\n- Se controla con **dos joysticks virtuales** táctiles: el izquierdo para moverse (adelante, atrás, izquierda, derecha) y el derecho para rotar la cámara 360° y mirar alrededor\n- El entorno tiene **varios cuartos** que representan diferentes áreas del departamento de TI: zona de cubículos, sala de servidores, área de monitoreo, etc.\n- En las paredes de cada cuarto aparecen los **niveles de programación por bloques**\n\n🔗 EN NOVABLOCKS\n\nLa oficina contiene un mobiliario completo: **escritorios, monitores, computadoras, servidores, racks, cámaras de seguridad y cubículos**. Además, hay varios personajes **Nova** (el lobo) distribuidos por la oficina con animaciones que dan la apariencia de estar trabajando en sus puestos, lo que da vida al espacio.\n\nLa aplicación NO interactúa con el entorno físico real (no usa la cámara del celular ni AR convencional); en su lugar, ofrece un mundo 3D completo donde el usuario es el protagonista.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo se activan los niveles en las paredes?\n▶ ¿Quiénes son Nova y Rabbit?\n▶ ¿Cómo funcionan los joysticks?"
    },
    {
      "keywords": [
        "primera persona", "vista primera persona", "como veo el juego", "cómo veo el juego",
        "soy el personaje", "yo soy el jugador", "perspectiva", "punto de vista",
        "fps", "first person", "como me veo", "cómo me veo", "veo en primera"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nEn NovaBlocks, el jugador experimenta el Entorno Virtual **en primera persona**. Esto significa que la cámara está colocada como si fueran los ojos del jugador: ves directamente lo que tu personaje ve, sin observar tu propio cuerpo, similar a juegos como Minecraft en modo first-person.\n\n**Beneficios de la primera persona:**\n\n- Mayor sensación de **inmersión** dentro de la oficina de TI\n- Permite enfocar la atención en los elementos del entorno (monitores, servidores, paredes con niveles)\n- Facilita el control de la cámara con el joystick derecho\n- Acerca al usuario al rol de un \"trabajador real\" del departamento de TI que recorre la oficina\n\n🔗 EN NOVABLOCKS\n\nLa cámara en primera persona se implementa típicamente en Unity colocando la `Camera` como hija de un GameObject con `CharacterController`. El joystick izquierdo modifica la posición de ese controlador, mientras que el joystick derecho modifica la rotación local de la cámara en ambos ejes (yaw y pitch), permitiendo una vista 360° completa del entorno.\n\nEsta perspectiva refuerza el objetivo educativo: el usuario no solo \"juega\", sino que **vive** la experiencia de estar en una oficina de TI.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo funcionan los joysticks?\n▶ ¿Cómo se mueve la cámara?\n▶ ¿Qué es el Entorno Virtual?"
    },
    {
      "keywords": [
        "sonido", "audio", "musica", "música", "sonido ambiental", "ambiente sonoro",
        "ruido", "que se escucha", "qué se escucha", "sonidos de oficina",
        "audio del juego", "sonido del juego", "efectos de sonido",
        "que sonido tiene", "qué sonido tiene", "musica del juego", "música del juego",
        "ambientacion", "ambientación"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nDesde el primer instante en que el jugador entra al Entorno Virtual, escucha un **sonido ambiental auténtico de oficina de TI**. Esto es un elemento clave de la experiencia inmersiva.\n\n**Sonidos que componen el ambiente:**\n\n- 💻 Computadoras encendidas (zumbido suave de ventiladores)\n- 🖱️ Clics de mouse intermitentes\n- ⌨️ Tecleo de personas trabajando\n- ☎️ Teléfonos sonando ocasionalmente\n- 🌬️ Ventiladores de los servidores y racks\n- 👥 Murmullo de fondo de un ambiente laboral real\n\n🔗 EN NOVABLOCKS\n\nTécnicamente, este audio se implementa en Unity con uno o varios componentes **`AudioSource`** colocados en la escena. Algunos suenan de forma global (la base ambiental) y otros pueden tener configuración 3D espacial, de modo que al acercarte a un rack de servidores escuchas más fuerte su ventilación, y al alejarte el sonido se atenúa.\n\nEste recurso sonoro es fundamental para la **inmersión**: convierte un escenario 3D estático en un espacio vivo y creíble, reforzando la sensación de estar realmente dentro de un departamento de Tecnologías de la Información.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es el Entorno Virtual?\n▶ ¿Qué hay dentro de la oficina?\n▶ ¿Cómo se logra la inmersión?"
    },
    {
      "keywords": [
        "joystick", "joysticks", "control", "controles", "como me muevo", "cómo me muevo",
        "como controlo", "cómo controlo", "como mover", "cómo mover", "navegacion",
        "navegación", "doble joystick", "como manejar", "cómo manejar",
        "como se mueve", "cómo se mueve", "movimiento del personaje", "mover personaje",
        "moverse en el juego", "como caminar", "cómo caminar", "movimiento", "mover camara",
        "cómo girar", "como girar"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nEl Entorno Virtual de NovaBlocks se controla con un **sistema de doble joystick virtual** en pantalla, inspirado en los controles de los videojuegos shooter en primera persona para móviles:\n\n- **Joystick izquierdo (movimiento del cuerpo):** controla el desplazamiento del jugador por la oficina. Lo deslizas hacia adelante, atrás, izquierda o derecha para caminar por el espacio.\n- **Joystick derecho (cámara):** controla la rotación de la cámara en **360°**. Lo deslizas para mirar a tu alrededor en cualquier dirección, hacia arriba, abajo o los lados.\n\n🔗 EN NOVABLOCKS\n\nTécnicamente, ambos joysticks son elementos de **Canvas UI** en Unity con scripts en C# que interpretan los eventos `OnDrag` y `OnPointerDown`. Los valores normalizados de cada joystick se envían cada frame al script de movimiento (usando `CharacterController`) y al script de rotación de la cámara.\n\nEsta combinación permite al jugador acercarse libremente a las paredes donde aparecen los niveles de bloques, alinear la vista perfectamente y tocar la pared para iniciar el reto de programación.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo se activan los niveles en las paredes?\n▶ ¿Qué es la primera persona?\n▶ ¿Qué es Canvas UI en Unity?"
    },
    {
      "keywords": [
        "nova", "lobo nova", "lobo isti", "lobo istii", "personaje principal", "mascota principal",
        "quien es nova", "quién es nova", "como se hizo nova", "modelado del lobo",
        "creacion del lobo", "creación del lobo", "el lobo"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\n**Nova** es el personaje protagonista de NovaBlocks: un **lobo** modelado en 3D que representa a la carrera ISTII y aparece dentro de la oficina del Entorno Virtual. Fue diseñado y articulado completamente en **Blender** siguiendo un proceso típico de creación 3D:\n\n1. **Modelado poligonal:** construcción de la malla con extrusión y subdivisión\n2. **UV Unwrapping:** proyección del modelo 3D en un mapa 2D para texturas\n3. **Texturizado:** asignación de materiales\n4. **Rigging:** creación del esqueleto de huesos\n5. **Animación:** definición de los movimientos\n6. **Exportación a FBX:** el modelo se exporta para usarse en Unity\n\n🔗 EN NOVABLOCKS\n\nDentro del Entorno Virtual, aparecen **varios Nova distribuidos por toda la oficina**, cada uno con animaciones que le dan **apariencia de estar trabajando**: tecleando frente al monitor, revisando documentos, moviéndose entre escritorios, etc. Esto convierte la oficina en un espacio vivo y aporta credibilidad a la simulación de un departamento de TI real.\n\nSus animaciones se controlan mediante un **Animator Controller** en Unity, que gestiona las transiciones entre estados (idle, trabajando, caminando).\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Quién es Rabbit?\n▶ ¿Cómo se exporta un modelo de Blender a Unity?\n▶ ¿Qué hay dentro de la oficina?"
    },
    {
      "keywords": [
        "rabbit", "conejo", "el conejo", "personaje conejo", "quien es rabbit", "quién es rabbit",
        "que es rabbit", "qué es rabbit", "segundo personaje", "compañero de nova",
        "el rabbit"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\n**Rabbit** es el segundo personaje de NovaBlocks: un **conejo** modelado en 3D que acompaña a Nova dentro del Entorno Virtual de la oficina de TI. Al igual que Nova, fue creado en **Blender** como un modelo orgánico con su propio rigging y animaciones, y luego exportado en formato FBX a Unity.\n\n**Rol de Rabbit en el proyecto:**\n\n- Es el **compañero** de Nova dentro del entorno virtual\n- Refuerza la idea de que en un departamento de TI real **siempre hay un equipo** colaborando, no una sola persona\n- Aparece dentro de la oficina como parte del ambiente vivo del juego\n- Aporta variedad visual y carisma al escenario\n\n🔗 EN NOVABLOCKS\n\nRabbit y Nova son ambos **modelos 3D orgánicos** creados en Blender, exportados como FBX e integrados en Unity. Mientras el usuario explora la oficina en primera persona con los joysticks virtuales, puede observar a ambos personajes desenvolviéndose en el espacio, dándole vida al entorno y reforzando la narrativa educativa sobre el trabajo en equipo dentro de un área de tecnologías de la información.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Quién es Nova?\n▶ ¿Cómo funciona el Entorno Virtual?\n▶ ¿Cómo se hicieron los modelos 3D en Blender?"
    },
    {
      "keywords": [
        "cuartos", "habitaciones", "departamentos", "areas", "áreas", "salas",
        "cuantos cuartos", "cuántos cuartos", "espacios", "secciones",
        "que hay dentro", "qué hay dentro", "que tiene la oficina", "qué tiene la oficina",
        "como esta dividida", "cómo está dividida", "estructura del entorno"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nEl Entorno Virtual de NovaBlocks está dividido en **varios cuartos** o áreas que representan diferentes zonas de un departamento real de Tecnologías de la Información. El jugador se desplaza de un cuarto a otro caminando con el joystick izquierdo y, al pasar a uno nuevo, encuentra un nuevo nivel de programación en una de las paredes.\n\n**Elementos típicos que encontrarás en los cuartos:**\n\n- 🖥️ **Escritorios y cubículos** con monitores y computadoras\n- 🗄️ **Servidores y racks** con luces parpadeantes y cableado\n- 📹 **Cámaras de seguridad** instaladas en techos y esquinas\n- ⌨️ **Estaciones de trabajo** con teclados, mouse y periféricos\n- 🐺 **Varios personajes Nova** trabajando en sus puestos\n- 🐰 **Rabbit** acompañando dentro del espacio\n\n🔗 EN NOVABLOCKS\n\nLa progresión por los cuartos no es solo decorativa: **es el sistema central de avance del juego**. Cada cuarto contiene un nivel de programación más difícil que el anterior. El primer cuarto tiene bloques básicos de movimiento, el siguiente añade más bloques, luego aparecen los **bucles**, después las **condiciones**, y así sucesivamente.\n\nDe esta forma, el simple acto de explorar la oficina se convierte en una progresión natural del aprendizaje.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo se activan los niveles en las paredes?\n▶ ¿Cómo aumenta la dificultad?\n▶ ¿Qué hay en cada cuarto?"
    },
    {
      "keywords": [
        "niveles en paredes", "niveles en las paredes", "pared con nivel", "pared con bloques",
        "pared", "paredes", "como aparecen los niveles", "cómo aparecen los niveles",
        "donde aparecen los niveles", "dónde aparecen los niveles",
        "donde estan los niveles", "dónde están los niveles",
        "como se activan", "cómo se activan", "como abro el nivel", "cómo abro el nivel",
        "abro un nivel", "abrir un nivel", "interactuar con pared", "tocar pared",
        "tocar la pared", "presionar pared", "abrir nivel"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nUno de los mecanismos más innovadores de NovaBlocks es cómo se acceden a los niveles de programación: **están integrados en las paredes del Entorno Virtual**.\n\n**Cómo funciona la interacción:**\n\n1. El jugador camina por la oficina usando el joystick izquierdo\n2. Al entrar a un cuarto nuevo, **observa que en una de las paredes aparece** un nivel de programación por bloques (visible como un panel grande en el muro)\n3. El jugador se **acerca** a esa pared usando el joystick\n4. Ajusta la cámara con el joystick derecho para enfocar la pared\n5. **Toca la pantalla del celular** (o presiona sobre la pared)\n6. Se **abre el nivel** y aparece la interfaz de programación por bloques\n7. Al **completar el nivel**, se cierra el panel y el jugador puede continuar al siguiente cuarto\n\n🔗 EN NOVABLOCKS\n\nTécnicamente, cada pared con nivel tiene asociado un `Collider` o un `Trigger` invisible. Al hacer tap en pantalla, un script en C# lanza un `Raycast` desde la cámara; si el rayo intersecta uno de estos colliders, se invoca el método que abre el panel UI del nivel correspondiente sobre la escena 3D.\n\nEsta mecánica unifica las dos partes del juego: la **exploración inmersiva** y el **aprendizaje de programación**, sin tener que salir del entorno o navegar por menús externos.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo aumenta la dificultad de los niveles?\n▶ ¿Qué bloques aparecen en cada nivel?\n▶ ¿Qué es el Entorno Virtual?"
    },
    {
      "keywords": [
        "niveles", "nivel 1", "primer nivel", "nivel uno", "nivel basico", "nivel básico",
        "como son los niveles", "cómo son los niveles", "que niveles hay",
        "qué niveles hay", "bloques basicos", "bloques básicos",
        "como empieza", "cómo empieza", "fundamentos logicos", "fundamentos lógicos"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nEl **Nivel 1** es el primer reto de programación que el jugador encuentra en la pared del primer cuarto. Funciona como **tutorial introductorio** a la mecánica de programación visual de NovaBlocks.\n\n**Características del nivel inicial:**\n\n- Introduce el concepto de **bloque** y de **área de ejecución** donde se arrastran las piezas\n- El usuario aprende a tomar un bloque desde el panel lateral y soltarlo en la zona de instrucciones\n- Se trabaja únicamente con **bloques básicos de movimiento** (como AVANZAR)\n- No hay bucles ni condiciones todavía\n- Al presionar **Ejecutar**, Nova realiza las acciones programadas\n\n🔗 EN NOVABLOCKS\n\nEste primer nivel es la base sobre la que se construyen los siguientes:\n\n- En el **Nivel 2** ya tendrás que llevar a Nova del **punto verde al punto amarillo** usando 2 bloques AVANZAR\n- En el **Nivel 3** entra en juego el primer **bucle**, para hacer que Nova vaya y regrese\n\nEl Nivel 1 enseña los conceptos fundamentales de **algoritmo**, **secuencia** e **instrucciones ordenadas**, sentando las bases del pensamiento computacional.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo funciona el Nivel 2?\n▶ ¿Cómo funciona el Nivel 3?\n▶ ¿Qué es un algoritmo?"
    },
    {
      "keywords": [
        "nivel 2", "segundo nivel", "nivel dos", "como funciona el nivel 2",
        "cómo funciona el nivel 2", "como es el nivel 2", "cómo es el nivel 2",
        "punto verde", "punto amarillo", "verde al amarillo", "del verde al amarillo",
        "llegar al amarillo", "llegar a la meta", "meta", "como llegar a la meta",
        "cómo llegar a la meta", "dos avanzar", "2 avanzar",
        "cuantos avanzar", "cuántos avanzar", "cuantos bloques", "cuántos bloques",
        "bloque avanzar", "boton avanzar", "botón avanzar"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nEl **Nivel 2** es el primer reto real de lógica del juego. El objetivo es **llevar a Nova del punto verde al punto amarillo** usando programación por bloques.\n\n**Mecánica del nivel:**\n\n- 🟢 **Punto verde:** posición inicial donde aparece Nova\n- 🟡 **Punto amarillo:** la meta a la que tiene que llegar\n- 📦 **Bloques disponibles:** el botón **AVANZAR** (en el panel lateral de piezas)\n- 🎯 **Solución:** arrastrar **2 botones de AVANZAR** al área de ejecución y conectarlos en secuencia\n\nAl presionar **Ejecutar**, Nova realiza los dos movimientos hacia adelante y llega exactamente al punto amarillo.\n\n🔗 EN NOVABLOCKS\n\nEste nivel enseña dos conceptos clave de programación:\n\n- **Secuencia:** las instrucciones se ejecutan una tras otra, en el orden en que se colocaron\n- **Cantidad exacta:** no basta con un AVANZAR (Nova se quedaría a medio camino) ni sobran tres (se pasaría de la meta); se necesitan exactamente 2\n\nSi el jugador equivoca el número de bloques, Nova no llegará a la meta y tendrá que volver a intentarlo, practicando así el concepto de **depuración**. Es un puente perfecto hacia el Nivel 3, donde aparecen los bucles para evitar repetir bloques manualmente.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo funciona el Nivel 3?\n▶ ¿Qué es un bucle?\n▶ ¿Qué pasa si pongo bloques de más?"
    },
    {
      "keywords": [
        "nivel 3", "tercer nivel", "nivel tres", "como funciona el nivel 3",
        "cómo funciona el nivel 3", "como es el nivel 3", "cómo es el nivel 3",
        "ida y vuelta", "ir y regresar", "regresar al verde", "volver al verde",
        "regreso al verde", "regresar a la meta", "amarillo al verde", "del amarillo al verde",
        "como usar el bucle", "cómo usar el bucle", "bucle dentro", "bucle fuera",
        "dentro del bucle", "fuera del bucle"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nEl **Nivel 3** sube la complejidad e introduce el **primer bucle** del juego. El reto es llevar a Nova **del punto verde al punto amarillo y luego de regreso al punto verde**, todo en una sola ejecución.\n\n**Mecánica del nivel:**\n\n- 🟢 Nova comienza en el **punto verde**\n- 🟡 Debe llegar al **punto amarillo**\n- 🟢 Y después **regresar al punto verde** (ida y vuelta)\n- 🔁 En el área de ejecución **ya está sobrepuesto un bloque de BUCLE**\n- 📦 El jugador debe colocar **2 botones de AVANZAR** en posiciones específicas:\n  - **Uno DENTRO del bucle**\n  - **Otro conectado POR FUERA del bucle**\n\n🔗 EN NOVABLOCKS\n\nEste nivel enseña la diferencia crucial entre **lo que está dentro de un bucle** (se ejecuta varias veces) y **lo que está fuera del bucle** (se ejecuta una sola vez):\n\n- El **AVANZAR dentro del bucle** se repite cuantas veces marque el bucle, generando el movimiento de ida hacia el amarillo\n- El **AVANZAR fuera del bucle** se ejecuta solo una vez al final, completando el regreso al verde\n\nEs el primer paso para entender uno de los conceptos más poderosos de la programación: cómo **el contexto del bloque** (dentro vs. fuera de una estructura de control) cambia completamente su comportamiento. Al dominar esto, el jugador queda preparado para los niveles avanzados donde se introducen las **condiciones**.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es un bucle?\n▶ ¿Qué son las condiciones?\n▶ ¿Cómo aumenta la dificultad?"
    },
    {
      "keywords": [
        "dificultad", "como aumenta la dificultad", "cómo aumenta la dificultad",
        "progresion", "progresión", "niveles avanzados", "niveles dificiles",
        "niveles difíciles", "se hacen mas dificiles", "se hacen más difíciles",
        "se complica", "como se complica", "cómo se complica", "complejidad creciente"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nLa **dificultad de los niveles aumenta progresivamente** conforme el jugador avanza de un cuarto a otro del Entorno Virtual. Cada nivel introduce un nuevo concepto de programación, construyendo sobre lo aprendido en el anterior.\n\n**Progresión típica de dificultad:**\n\n- 🟢 **Nivel 1 — Introducción:** primera toma de contacto con los bloques. El jugador aprende a arrastrar y soltar piezas básicas en el área de ejecución.\n- 🟡 **Nivel 2 — Secuencia:** Nova debe ir del **punto verde al amarillo** colocando **2 bloques AVANZAR**. Se aprende el concepto de secuencia y cantidad exacta.\n- 🔁 **Nivel 3 — Primer bucle:** Nova va **del verde al amarillo y de regreso**. Hay un bloque BUCLE sobrepuesto, y el jugador debe colocar 1 AVANZAR **dentro** del bucle y otro **fuera** de él.\n- 🔵 **Niveles intermedios:** se agregan **más bloques** y configuraciones más complejas con los bucles.\n- 🟠 **Niveles avanzados:** aparecen las **condiciones** (if/else, decisiones lógicas).\n- 🔴 **Niveles finales:** combinaciones de bucles + condiciones + más bloques en escenarios más extensos.\n\n🔗 EN NOVABLOCKS\n\nEste diseño pedagógico sigue una **curva de aprendizaje natural**: el usuario domina un concepto antes de enfrentarse al siguiente. La oficina deja de ser solo un escenario y se convierte en un **mapa de progresión educativa**, donde cada cuarto representa un peldaño hacia el pensamiento computacional más avanzado.\n\nAl estar la dificultad ligada al recorrido físico por el entorno, el jugador siente que **avanza tanto espacialmente como en sus habilidades de programación**, lo que refuerza la motivación.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo funciona el Nivel 2?\n▶ ¿Cómo funciona el Nivel 3?\n▶ ¿Qué son las condiciones?"
    },
    {
      "keywords": [
        "bucle", "bucles", "loop", "iteracion", "iteración", "repetir",
        "que es un bucle", "qué es un bucle", "como funcionan los bucles",
        "cómo funcionan los bucles", "que es un loop", "qué es un loop"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nUn **bucle (loop)** es una estructura de control que permite **repetir un conjunto de instrucciones** sin tener que colocarlas múltiples veces. En NovaBlocks, los bucles aparecen por primera vez en el **Nivel 3**, donde el jugador debe llevar a Nova del verde al amarillo y de regreso al verde.\n\n**Mecánica en NovaBlocks:**\n\n- El bucle es un **bloque contenedor** con espacio interior para colocar otros bloques\n- Lo que se ponga **DENTRO** del bucle se ejecuta varias veces\n- Lo que se conecte **FUERA** del bucle (al final) se ejecuta una sola vez\n- Esto evita tener que poner el mismo bloque AVANZAR varias veces seguidas\n\n🔗 EN NOVABLOCKS\n\nEl ejemplo concreto del **Nivel 3** ilustra perfectamente cómo funciona un bucle:\n\n- El bloque BUCLE viene **ya sobrepuesto** en el área de ejecución\n- El jugador coloca **1 botón AVANZAR DENTRO** del bucle → este se repite, moviendo a Nova hacia el amarillo\n- Coloca **otro AVANZAR FUERA**, conectado al bucle → este se ejecuta una sola vez, completando el regreso al verde\n\nEsto enseña conceptos fundamentales:\n\n- **Iteración:** cada ejecución individual dentro del bucle\n- **Optimización:** hacer el código más corto y eficiente\n- **Abstracción:** pensar en bloques de comportamiento, no en instrucciones aisladas\n- **Contexto del bloque:** la misma pieza (AVANZAR) actúa diferente según esté dentro o fuera del bucle\n\nLos bucles preparan al jugador para entender después las **condiciones** (if/else), que aparecen en niveles posteriores del entorno virtual.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo funciona el Nivel 3?\n▶ ¿Qué son las condiciones?\n▶ ¿Cómo aumenta la dificultad?"
    },
    {
      "keywords": [
        "condicion", "condición", "condiciones", "if", "if else", "decision",
        "decisión", "que es una condicion", "qué es una condición",
        "como funcionan las condiciones", "cómo funcionan las condiciones",
        "condicional", "condicionales"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nLas **condiciones (condicionales)** aparecen en los niveles avanzados del Entorno Virtual, después de que el jugador ha dominado los bloques básicos y los bucles. Una condición es una estructura que permite que el programa **tome decisiones**: ejecutar una acción solo si se cumple cierto criterio.\n\n**Mecánica en NovaBlocks:**\n\n- Aparece un **bloque condicional** con forma de \"si... entonces...\"\n- El usuario coloca dentro la acción que debe ocurrir si la condición se cumple\n- Algunas variantes incluyen \"si no... entonces...\" (else) para ejecutar otra acción cuando no se cumple\n- El programa evalúa la condición en tiempo de ejecución y decide qué camino tomar\n\n🔗 EN NOVABLOCKS\n\nLas condiciones representan el siguiente nivel de pensamiento computacional: pasar de **ejecutar pasos** a **tomar decisiones lógicas**. Esto es fundamental porque casi todo programa real necesita decisiones (\"si el usuario hace clic en X, haz Y\"; \"si la batería está baja, muestra alerta\").\n\nAl combinar **bucles + condiciones** en los niveles finales, el jugador maneja ya las dos estructuras de control más importantes en programación, alcanzando el corazón del pensamiento algorítmico.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué son los bucles?\n▶ ¿Cómo aumenta la dificultad?\n▶ ¿Qué es un algoritmo?"
    },
    {
      "keywords": [
        "programacion por bloques", "programación por bloques", "scratch", "app inventor",
        "blockly", "programacion visual", "programación visual", "bloques",
        "que es programacion por bloques", "qué es programación por bloques",
        "que son los bloques", "qué son los bloques"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nLa **programación por bloques** (también llamada programación visual) es el método de programación que utiliza NovaBlocks. En lugar de escribir código de texto, el usuario construye algoritmos **arrastrando y conectando bloques gráficos** en pantalla.\n\nCada bloque representa una instrucción (movimiento, bucle, condición). Los bloques tienen formas que solo encajan de manera lógica, evitando errores de sintaxis comunes al aprender a programar.\n\n**Plataformas famosas que usan este enfoque:**\n- **Scratch** (MIT): orientada a niños y principiantes\n- **App Inventor** (MIT): para crear apps Android sin código\n- **Blockly** (Google): librería para integrar programación visual\n\n🔗 EN NOVABLOCKS\n\nNovaBlocks usa programación por bloques **inspirado en estos referentes**, pero con una diferencia clave: los niveles **no están en una pantalla separada**, sino que **aparecen en las paredes del Entorno Virtual**. El jugador debe explorar la oficina en primera persona, encontrar el panel en una pared, acercarse, tocar y resolver el reto para avanzar.\n\nEsta mezcla de **exploración 3D + programación visual** es lo que hace a NovaBlocks único y especialmente atractivo para estudiantes que aprenden mejor cuando hay un contexto inmersivo y narrativo, no solo una pantalla con bloques aislados.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo se activan los niveles en las paredes?\n▶ ¿En qué se diferencia NovaBlocks de Scratch?\n▶ ¿Cómo aumenta la dificultad?"
    },
    {
      "keywords": [
        "servidores", "rack", "racks", "camaras seguridad", "cámaras de seguridad",
        "equipo de oficina", "mobiliario", "monitores", "computadoras", "escritorios",
        "cubiculos", "cubículos", "que hay en la oficina", "qué hay en la oficina",
        "elementos del entorno", "objetos de la oficina"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nEl Entorno Virtual de NovaBlocks recrea con detalle el mobiliario y equipo de un departamento de TI real. Todos los elementos fueron modelados en **Blender** y posteriormente integrados en Unity como parte de la escena 3D.\n\n**Elementos que encontrarás en la oficina:**\n\n- 🖥️ **Monitores y computadoras** sobre los escritorios\n- 📋 **Escritorios** organizados en líneas o islas de trabajo\n- 🏢 **Cubículos** que separan los espacios individuales\n- 🗄️ **Servidores** físicos representados con detalle\n- 📦 **Racks** con equipo de red y luces parpadeantes\n- 📹 **Cámaras de seguridad** instaladas en techos\n- ⌨️ Teclados, mouse y periféricos sobre los escritorios\n- 📞 Teléfonos de oficina (que también suenan en el audio ambiental)\n\n🔗 EN NOVABLOCKS\n\nCada uno de estos elementos no es solo decorativo: aporta a la **credibilidad** del entorno. La presencia de servidores y racks comunica visualmente que estás en un área técnica especializada. Las cámaras de seguridad refuerzan la idea de un espacio de trabajo profesional. Los escritorios con Nova trabajando dan vida al lugar.\n\nTodo este detalle ayuda al estudiante a **conectar la programación con su contexto profesional real**: entender que aprender a programar es prepararse para trabajar en espacios como ese.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo está dividida la oficina?\n▶ ¿Qué hace Nova en la oficina?\n▶ ¿Qué tecnologías se usan para el modelado?"
    },
    {
      "keywords": [
        "requerimientos", "requisitos", "que dispositivos", "qué dispositivos", "compatibilidad",
        "android", "ram", "celular compatible", "telefono compatible", "teléfono compatible",
        "que necesito", "qué necesito", "memoria minima", "memoria mínima",
        "version de android", "versión de android", "especificaciones"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nLa pantalla de **Requerimientos** es el segundo botón del menú principal de NovaBlocks. Es una pantalla puramente informativa donde el usuario consulta las especificaciones técnicas necesarias para que la aplicación funcione correctamente en su dispositivo.\n\n**Información que muestra esta pantalla:**\n\n- Versión mínima de **Android** soportada (por ejemplo, Android 8.0 o superior)\n- Cantidad mínima de **memoria RAM** disponible (recomendado 3 GB o más por el entorno 3D)\n- Espacio libre necesario en almacenamiento\n- Tipo de procesador requerido (64 bits)\n- Compatibilidad de **GPU** (OpenGL ES 3.0 o superior para renderizar la oficina)\n- Permisos que la app va a solicitar\n\n🔗 EN NOVABLOCKS\n\nEsta pantalla cumple una función práctica: el usuario puede verificar **antes de empezar a jugar** si su celular tiene las capacidades necesarias para correr fluidamente el Entorno Virtual. Recuerda que la oficina de TI renderiza varios modelos 3D (Nova, Rabbit, escritorios, servidores, racks) en tiempo real, además del audio ambiental y los sistemas de joysticks.\n\nA diferencia de la versión anterior del proyecto, **ya no se requiere ARCore** porque el Entorno Virtual no usa realidad aumentada con cámara del celular, sino que es un mundo 3D completo independiente del entorno físico real.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es el Entorno Virtual?\n▶ ¿Cuáles son los dos botones del menú?\n▶ ¿Qué tecnologías usa NovaBlocks?"
    },
    {
      "keywords": [
        "que es unity", "qué es unity", "unity hub", "motor de juego", "como funciona unity",
        "cómo funciona unity", "para que sirve unity", "para qué sirve unity", "unity"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\n**Unity** es un motor de videojuegos multiplataforma usado para construir juegos 2D, 3D y experiencias inmersivas. Es el motor con el que se construyó toda la aplicación NovaBlocks.\n\nSu estructura se basa en cuatro conceptos clave:\n\n- **Scenes (Escenas):** contenedores que representan los espacios del juego\n- **GameObjects:** todos los objetos (personajes, cámaras, luces, UI)\n- **Components:** módulos que añaden funcionalidad (físicas, colliders, scripts, audio)\n- **Assets:** recursos del juego (modelos 3D, texturas, sonidos, animaciones)\n\nLos scripts se escriben en **C#** y controlan el comportamiento del juego.\n\n🔗 EN NOVABLOCKS\n\nTodo NovaBlocks se construyó en Unity:\n\n- El **menú principal** con sus dos botones es una escena con Canvas UI\n- El **Entorno Virtual** es la escena principal con los modelos importados de Blender\n- Los **scripts en C#** controlan los joysticks, el movimiento en primera persona, la rotación de cámara y la interacción con las paredes\n- El **audio ambiental** se reproduce con componentes `AudioSource`\n- Los **niveles de programación** son paneles UI que se abren sobre la escena 3D al tocar una pared\n- Los modelos **FBX** exportados de Blender (Nova, Rabbit, muebles, servidores) se importan y configuran con Animator Controllers\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es Blender?\n▶ ¿Cómo se importa un FBX a Unity?\n▶ ¿Cómo se programan los joysticks?"
    },
    {
      "keywords": [
        "que es blender", "qué es blender", "blender", "modelado 3d", "modelado tridimensional",
        "rigging", "uv unwrapping", "uv mapping"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\n**Blender** es un software open-source de creación 3D que se usó para modelar **toda la oficina de TI** del Entorno Virtual y los personajes Nova y Rabbit.\n\n**Permite hacer:**\n\n- **Modelado:** construcción de geometría 3D a partir de mallas (meshes)\n- **Texturizado:** aplicación de materiales y mapas UV\n- **Rigging:** creación de esqueletos de huesos para animar modelos\n- **Animación:** definición de movimientos con keyframes\n- **Exportación a FBX:** formato estándar para llevar los modelos a Unity\n\nEs completamente gratuito y de código abierto.\n\n🔗 EN NOVABLOCKS\n\nBlender se usó para crear todo el contenido 3D del proyecto:\n\n- **Nova** (lobo) y **Rabbit** (conejo): modelos orgánicos con rigging y animaciones\n- **Mobiliario completo** de la oficina: escritorios, monitores, computadoras, sillas\n- **Equipo técnico**: servidores, racks, cámaras de seguridad, teclados\n- **Arquitectura** de los cuartos: paredes, suelos, techos, iluminación base\n\nTodo se exportó como archivos FBX para integrarse en Unity y construir el Entorno Virtual completo que el jugador recorre en primera persona.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es el formato FBX?\n▶ ¿Cómo se modelaron Nova y Rabbit?\n▶ ¿Qué es Unity?"
    },
    {
      "keywords": [
        "fbx", "formato fbx", "que es fbx", "qué es fbx", "exportar modelo", "exportacion 3d",
        "exportación 3d"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\n**FBX (Filmbox)** es un formato de archivo de intercambio 3D desarrollado por Autodesk. Es el estándar de la industria para transferir modelos 3D entre software de modelado (como Blender) y motores de videojuego (como Unity).\n\n**Un archivo FBX puede contener:**\n\n- Geometría 3D (vértices, caras, normales)\n- Materiales y referencias a texturas\n- Texturas embebidas\n- Esqueleto de huesos completo (rig)\n- Animaciones (keyframes y curvas de movimiento)\n- Información de cámaras y luces\n\n🔗 EN NOVABLOCKS\n\nTanto **Nova** como **Rabbit** se exportaron de Blender como archivos FBX que contienen su geometría, materiales, esqueleto y todas sus animaciones (idle, trabajando, caminando). Lo mismo se hizo con **cada elemento** de la oficina del Entorno Virtual: muebles, servidores, racks, cámaras, etc.\n\nCuando Unity importa estos archivos, automáticamente reconoce el rig y crea un **Animator Controller**, lo que permite controlar las transiciones entre animaciones desde los scripts en C#. Por ejemplo, los Nova distribuidos por la oficina cambian entre animaciones de \"escribir\" e \"idle\" gracias a esta cadena de herramientas.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es Blender?\n▶ ¿Qué es Unity?\n▶ ¿Cómo se controlan las animaciones?"
    },
    {
      "keywords": [
        "c#", "csharp", "que es c#", "qué es c#", "scripts", "lenguaje de programacion",
        "lenguaje de programación", "corrutina", "coroutine", "que es una corrutina",
        "qué es una corrutina"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\n**C#** (C-sharp) es el lenguaje de programación oficial de Unity. Se usa para escribir scripts que controlan el comportamiento de los GameObjects en NovaBlocks.\n\nEn Unity, cada script en C# extiende la clase **MonoBehaviour** y tiene métodos especiales:\n\n- `Start()`: se ejecuta al iniciar el GameObject\n- `Update()`: se ejecuta en cada frame del juego\n- `OnTriggerEnter()`: se llama cuando hay una colisión\n- **Corrutinas:** funciones especiales (`StartCoroutine()` con `yield return`) que pueden pausarse y reanudarse, ideales para secuencias temporizadas\n\n🔗 EN NOVABLOCKS\n\nLos scripts en C# controlan toda la lógica del juego:\n\n- El **sistema de doble joystick** virtual (eventos `OnDrag`, `OnPointerDown`)\n- El **movimiento en primera persona** (`CharacterController`)\n- La **rotación de la cámara 360°** con el joystick derecho\n- La detección de **interacción con las paredes** (`Raycast` desde la cámara)\n- La **apertura de los niveles de bloques** al hacer tap en una pared\n- El sistema de **drag & drop** de bloques dentro de los niveles\n- La **ejecución secuencial** de las instrucciones programadas (usando corrutinas)\n- La lógica de **bucles** y **condiciones** en los niveles avanzados\n- El control del **audio ambiental** y los sonidos espaciales\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo se implementan los joysticks?\n▶ ¿Qué es una corrutina?\n▶ ¿Cómo se detecta el tap en una pared?"
    },
    {
      "keywords": [
        "realidad virtual", "que es vr", "qué es vr", "que es realidad virtual",
        "diferencia entre vr y ar", "diferencia ar vr", "que es xr", "qué es xr",
        "realidad mixta", "que es mr", "qué es mr", "inmersion total", "inmersión total",
        "realidad aumentada"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nLas tres tecnologías inmersivas principales son:\n\n- **VR (Realidad Virtual):** Inmersión total en un mundo completamente digital. El usuario no ve el mundo real, solo el virtual.\n- **AR (Realidad Aumentada):** Superposición de objetos digitales sobre el mundo real visualizado por la cámara del dispositivo.\n- **MR (Realidad Mixta):** Combinación de ambas, donde los objetos digitales pueden interactuar físicamente con el entorno real.\n\n**XR (Extended Reality)** engloba a las tres como categoría general.\n\n🔗 EN NOVABLOCKS\n\nNovaBlocks ofrece una experiencia **cercana a la Realidad Virtual** mediante su **Entorno Virtual**: un mundo 3D completo (la oficina de TI) que se explora con joysticks táctiles, sin necesidad de visores especiales como Oculus.\n\n**Importante:** NovaBlocks **NO usa la cámara del celular** ni superpone elementos al mundo real. El proyecto evolucionó del enfoque AR original a este enfoque virtual porque ofrece:\n\n- Mayor libertad de exploración\n- Escenarios educativos más ricos (oficina completa con varios cuartos)\n- Independencia del entorno físico del usuario\n- Mayor inmersión visual y sonora\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es el Entorno Virtual?\n▶ ¿Cómo se logra la inmersión?\n▶ ¿Qué tecnologías usa NovaBlocks?"
    },
    {
      "keywords": [
        "algoritmo", "que es un algoritmo", "qué es un algoritmo",
        "variable", "que es una variable", "qué es una variable",
        "depuracion", "depuración", "debugging", "que es debugging", "qué es debugging",
        "conceptos de programacion", "conceptos de programación", "secuencia",
        "que es la secuencia", "qué es la secuencia"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\n**Conceptos fundamentales de programación que enseña NovaBlocks:**\n\n- **Algoritmo:** Conjunto ordenado de instrucciones para resolver un problema\n- **Secuencia:** Instrucciones ejecutadas una tras otra en orden\n- **Variable:** Espacio de memoria que guarda un valor que puede cambiar\n- **Condicional:** Instrucción que se ejecuta solo si se cumple una condición (if/else)\n- **Bucle/Loop:** Estructura que repite instrucciones varias veces\n- **Iteración:** Cada ejecución individual dentro de un bucle\n- **Depuración (Debugging):** Proceso de encontrar y corregir errores\n- **Función:** Bloque de código reutilizable\n- **Evento:** Acción que dispara una respuesta (clic, colisión, tecla)\n\n🔗 EN NOVABLOCKS\n\nLos niveles dentro del Entorno Virtual enseñan estos conceptos de forma práctica y progresiva:\n\n- **Algoritmo y secuencia:** en los primeros cuartos con bloques de movimiento básico\n- **Depuración:** cuando el jugador analiza por qué su secuencia no completó el nivel\n- **Bucles e iteración:** en los cuartos intermedios con bloques contenedores\n- **Condiciones:** en los cuartos avanzados con bloques tipo \"si... entonces...\"\n- **Eventos:** en la interacción con joysticks y al tocar las paredes\n\nAprender estos conceptos en un entorno **inmersivo** y **lúdico** (oficina 3D, primera persona, sonido ambiental) hace que el aprendizaje sea mucho más memorable que estudiarlos en un libro de texto tradicional.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué son los bucles?\n▶ ¿Qué son las condiciones?\n▶ ¿Cómo aumenta la dificultad?"
    },
    {
      "keywords": [
        "canvas", "canvas ui", "interfaz unity", "interfaz grafica", "interfaz gráfica",
        "ui de unity", "botones unity"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\n**Canvas UI** es el sistema de interfaz gráfica de Unity. Es el componente que renderiza todos los elementos 2D sobre la vista del juego: botones, paneles, imágenes, textos y joysticks virtuales.\n\n**Características clave:**\n\n- Los elementos UI se organizan con **RectTransform** (un Transform especializado en 2D)\n- Se adapta automáticamente a diferentes resoluciones de pantalla\n- Soporta tres modos: Screen Space Overlay, Screen Space Camera y World Space\n- Cada elemento puede tener componentes interactivos (Button, Toggle, Slider, InputField)\n\n🔗 EN NOVABLOCKS\n\nNovaBlocks usa Canvas UI para todos los elementos en pantalla:\n\n- El **menú principal** con los dos botones (Entorno Virtual y Requerimientos)\n- La pantalla de **Requerimientos** con su información técnica\n- Los **dos joysticks virtuales** del Entorno Virtual (izquierdo para mover, derecho para rotar la cámara)\n- Los **niveles de programación** que se abren como paneles UI sobre la escena 3D al tocar una pared\n- Los **bloques arrastrables** dentro de cada nivel (cada bloque es un GameObject UI)\n- Los **mensajes de estado** del juego (nivel completado, sigue al siguiente cuarto, etc.)\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Cómo se programan los joysticks?\n▶ ¿Cómo se abren los niveles?\n▶ ¿Qué es Unity?"
    },
    {
      "keywords": [
        "hola", "buenas", "saludos", "hey", "buen dia", "buen día", "buenos dias",
        "buenos días", "buenas tardes", "buenas noches"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\n¡Hola! 👋 Soy **NovaBot**, tu asistente virtual del proyecto **NovaBlocks**. Estoy aquí para ayudarte a entender todo sobre la aplicación, su Entorno Virtual, los personajes y los conceptos de programación que enseña.\n\n🔗 EN NOVABLOCKS\n\nPuedes preguntarme sobre:\n\n- El **Entorno Virtual** (la verdadera interacción del juego)\n- Los personajes **Nova** (lobo) y **Rabbit** (conejo)\n- Cómo funcionan los **joysticks virtuales** en primera persona\n- Cómo aparecen los **niveles de bloques en las paredes**\n- La **progresión de dificultad** por los cuartos de la oficina\n- Las tecnologías: **Unity, Blender, C#, FBX**\n- Los **requerimientos técnicos** para jugar\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es NovaBlocks?\n▶ ¿Cómo funciona el Entorno Virtual?\n▶ ¿Quiénes son Nova y Rabbit?"
    },
    {
      "keywords": [
        "gracias", "muchas gracias", "thank you", "muy amable", "te lo agradezco"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\n¡Con mucho gusto! 😊 Para eso estoy aquí.\n\n🔗 EN NOVABLOCKS\n\nSi tienes más dudas sobre cualquier aspecto del proyecto NovaBlocks —el Entorno Virtual, los personajes Nova y Rabbit, los niveles en las paredes, la progresión por los cuartos de la oficina o las tecnologías que usamos— no dudes en preguntarme.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué tecnologías usa NovaBlocks?\n▶ ¿Cómo se hicieron Nova y Rabbit?\n▶ ¿Cómo funcionan los niveles?"
    },
    {
      "keywords": [
        "istii", "ingenieria en sistemas", "ingeniería en sistemas",
        "tecnologia de la informacion", "tecnología de la información", "informacion industrial",
        "información industrial", "buap", "benemérita", "benemerita", "centro regional",
        "san jose chiapa", "san josé chiapa", "crsjch", "quienes hicieron", "quiénes hicieron",
        "quien hizo", "quién hizo", "equipo", "autores", "creadores", "quienes son",
        "quiénes son", "desarrolladores"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\n**ISTII** significa **Ingeniería en Sistemas y Tecnologías de la Información Industrial**. Es una carrera de la **Benemérita Universidad Autónoma de Puebla (BUAP)**, impartida en el **Centro Regional San José Chiapa (CRSJCH)**.\n\nEsta ingeniería forma profesionales en desarrollo de software, sistemas interactivos, tecnologías inmersivas, automatización industrial y procesamiento de información.\n\n🔗 EN NOVABLOCKS\n\nNovaBlocks nació como un proyecto académico de la carrera ISTII. Combina entornos 3D inmersivos, programación visual por bloques y modelado 3D, áreas que se estudian a lo largo de la carrera.\n\nEl propio **Entorno Virtual** representa precisamente la oficina de un departamento de TI: el campo profesional al que apunta la carrera. De este modo, el estudiante no solo aprende a programar, sino que **vive en primera persona** cómo se ve un espacio de trabajo real en su área profesional futura.\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es NovaBlocks?\n▶ ¿Qué tecnologías se usaron?\n▶ ¿Qué es el Entorno Virtual?"
    },
    {
      "keywords": [
        "que tecnologias", "qué tecnologías", "tecnologias usadas", "tecnologías usadas",
        "con que se hizo", "con qué se hizo", "herramientas usadas", "stack tecnologico",
        "stack tecnológico", "stack"
      ],
      "response": "📘 RESPUESTA DIRECTA\n\nNovaBlocks fue desarrollado con las siguientes tecnologías principales:\n\n- **Unity** — Motor de videojuegos para toda la lógica del juego, la interfaz, el audio y la escena 3D del Entorno Virtual\n- **Blender** — Modelado 3D, texturizado, rigging y animación de Nova, Rabbit y todo el mobiliario de la oficina\n- **C#** — Lenguaje de programación para los scripts de Unity\n- **Formato FBX** — Transferencia de modelos 3D entre Blender y Unity\n- **Canvas UI de Unity** — Sistema de interfaz gráfica (menú, joysticks, niveles de bloques)\n- **Sistema de joysticks virtuales** — Implementación táctil para primera persona\n- **AudioSource de Unity** — Reproducción del sonido ambiental de oficina de TI\n- **Animator Controller** — Gestión de animaciones de Nova trabajando en la oficina\n- **Figma** — Diseño del prototipo de alta fidelidad de la interfaz\n\n🔗 EN NOVABLOCKS\n\nCada tecnología cumple un rol específico:\n\n- **Unity** es el motor que ejecuta todo y combina los modelos 3D con la lógica del juego\n- **Blender** creó a Nova, Rabbit y todos los elementos de la oficina (escritorios, servidores, racks, cámaras)\n- **C#** programa las mecánicas: joysticks, primera persona, interacción con paredes, ejecución de bloques\n- **Canvas UI** maneja el menú, los joysticks virtuales y los niveles de programación que se abren sobre la escena\n- **AudioSource** reproduce el sonido inmersivo de oficina desde el momento en que el jugador entra\n\n💡 ¿QUIERES SABER MÁS?\n\n▶ ¿Qué es Unity?\n▶ ¿Qué es Blender?\n▶ ¿Cómo se hicieron Nova y Rabbit?"
    }
  ]
};


function findResponse(userMessage) {
  const msg = userMessage.toLowerCase().trim();

  // Detectar selección de nivel (mensaje de bienvenida)
  if (msg.includes("principiante") || msg.includes("🟢")) return NOVABOT_DATA.welcomePrincipiante;
  if (msg.includes("medio") || msg.includes("intermedio") || msg.includes("conocimientos medios") || msg.includes("🔵")) return NOVABOT_DATA.welcomeMedio;
  if (msg.includes("tecnico") || msg.includes("técnico") || msg.includes("avanzado") || msg.includes("🟣")) return NOVABOT_DATA.welcomeTecnico;

  // Buscar coincidencia por palabras clave
  let bestMatch = null;
  let bestScore = 0;

  for (const entry of NOVABOT_DATA.responses) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (msg.includes(kw)) {
        score += kw.split(" ").length;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = entry;
    }
  }

  if (bestMatch && bestScore > 0) {
    return bestMatch.response;
  }
  return NOVABOT_DATA.default;
}