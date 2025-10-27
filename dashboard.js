document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Selecciona Contenedores ---
    const lessonPathContainer = document.getElementById('lessonPathContainer');
    const livesCountSpan = document.getElementById('livesCount');
    const pointsCountSpan = document.getElementById('pointsCount');
    const practiceContainer = document.getElementById('practiceContainer');

    // --- 2. Carga Progreso ---
    const progress = loadProgress();
    updateStatsUI(progress.lives, progress.points);

    // --- 3. Botón de Práctica ---
    if (progress.lives < 5 && progress.completed.length > 0) {
        const practiceBtn = document.createElement('a');
        // Asegúrate que la URL esté entre comillas o backticks
        practiceBtn.href = `index.html?practice=true`;
        practiceBtn.className = 'practice-btn';
        practiceBtn.textContent = 'Practicar para ganar vidas (+1 ❤️)';
        practiceContainer.appendChild(practiceBtn);
    }

    // --- 4. Construcción del Camino ---
    const pathDiv = document.createElement('div');
    pathDiv.id = 'lessonPath'; // Este es el div que tendrá ::before y ::after

    let isFirstNodeOfModule = true;
    // Corrige la lógica de previousModuleWasCompleted para que funcione correctamente con dependsOn
    let previousModuleKey = null; // Guarda la clave del módulo anterior

    // --- 5. Cálculo del Progreso Y COLOR para la Línea ---
    let progressPercentage = 0;
    let progressBackground = '#F16529'; // Color por defecto (Naranja HTML)

    // Asegúrate de que 'allLessonsFlat' esté definido en lessons.js y no esté vacío
    if (typeof allLessonsFlat !== 'undefined' && allLessonsFlat.length > 0) {
        const totalLessons = allLessonsFlat.length;
        const highestCompletedId = progress.completed.length > 0
            ? Math.max(...progress.completed)
            : 0;

        // Calcula el porcentaje basado en el ID más alto completado
        progressPercentage = Math.min( ((highestCompletedId) / totalLessons) * 100, 100);

        // --- Determinar color de fondo basado en el módulo de la *próxima* lección ---
        let currentModuleKey = 'html'; // Asume HTML si no hay progreso
        const nextLessonId = highestCompletedId + 1;

        // Busca la próxima lección para determinar el módulo actual
        const nextLessonData = allLessonsFlat.find(l => l.id === nextLessonId);

        if (nextLessonData) {
            // Encuentra a qué módulo pertenece la siguiente lección
            for (const key in lessonModules) {
                if (lessonModules[key].lessons.some(l => l.id === nextLessonData.id)) {
                    currentModuleKey = key;
                    break;
                }
            }
        } else if (highestCompletedId === totalLessons) {
            // Si todas están completas, usa el último módulo
             const lastLessonData = allLessonsFlat.find(l => l.id === highestCompletedId);
             if(lastLessonData){
                 for (const key in lessonModules) {
                    if (lessonModules[key].lessons.some(l => l.id === lastLessonData.id)) {
                        currentModuleKey = key;
                        break;
                    }
                 }
             }
        }


        // Define el fondo basado en el módulo actual
        if (currentModuleKey === 'html') {
            progressBackground = '#F16529'; // Naranja
        } else if (currentModuleKey === 'css') {
            // Gradiente Naranja a Azul
            progressBackground = 'linear-gradient(to bottom, #F16529 0%, #2965F1 100%)';
        } else if (currentModuleKey === 'javascript') {
            // Gradiente Naranja -> Azul -> Amarillo
            progressBackground = 'linear-gradient(to bottom, #F16529 0%, #2965F1 50%, #F7DF1E 100%)';
        }
        // Puedes añadir más 'else if' para futuros módulos

        console.log(`Progreso: ${highestCompletedId}/${totalLessons} (${progressPercentage}%), Módulo actual: ${currentModuleKey}`);
    } else {
        console.error("Error: 'allLessonsFlat' no está definido o está vacío en lessons.js. La línea de progreso no funcionará.");
        pathDiv.style.setProperty('--progress-height', `0%`); // Progreso 0 si hay error
    }

    // Establece las variables CSS
    pathDiv.style.setProperty('--progress-height', `${progressPercentage}%`);
    pathDiv.style.setProperty('--progress-background', progressBackground);


    // --- 6. Construcción de Módulos y Nodos ---
    if (typeof lessonModules !== 'undefined') {
        for (const moduleKey in lessonModules) {
            const module = lessonModules[moduleKey];
            const moduleLessons = module.lessons;

           // --- A. Determinar Estado del Módulo (LÓGICA CORREGIDA) ---
        const allLessonsInModule = moduleLessons.map(l => l.id);
        const isModuleCompleted = allLessonsInModule.every(id => progress.completed.includes(id));

        let isModuleLocked = false; // Asumimos desbloqueado por defecto
        if (module.dependsOn !== null) {
            // Si SÍ depende de otro módulo...
            const dependencyModuleKey = module.dependsOn;
            // Verificamos si el módulo de dependencia existe en nuestros datos
            if (lessonModules[dependencyModuleKey]) {
                const dependencyLessons = lessonModules[dependencyModuleKey].lessons.map(l => l.id);
                // Comprobamos si TODAS las lecciones del módulo de dependencia están completas
                const isDependencyCompleted = dependencyLessons.every(id => progress.completed.includes(id));
                if (!isDependencyCompleted) {
                    isModuleLocked = true; // Si la dependencia NO está completa, bloqueamos este módulo
                }
            } else {
                // Si el módulo de dependencia no existe (error en lessons.js), lo bloqueamos por seguridad
                console.warn(`Módulo de dependencia '${dependencyModuleKey}' no encontrado para '${moduleKey}'.`);
                isModuleLocked = true;
            }
        }
        // Si module.dependsOn es null (como en HTML), isModuleLocked seguirá siendo false.

        // Determinamos el icono de estado basado en si está bloqueado o completo
        let moduleStatus = 'locked'; // Por defecto
        if (!isModuleLocked) {
             // Si no está bloqueado, está 'en progreso' o 'completado'
            moduleStatus = isModuleCompleted ? 'completed' : 'in-progress';
        }
        // --- FIN DE LA LÓGICA CORREGIDA ---

            // --- B. Crear Marcador de Módulo con Icono ---
            const marker = document.createElement('div');
            // Asegúrate que las clases se añadan correctamente con comillas o backticks
            marker.className = `module-marker module-${moduleKey}`;

            const markerTitle = document.createElement('span');
            markerTitle.textContent = module.title;

            const statusIcon = document.createElement('span');
             // Asegúrate que las clases se añadan correctamente con comillas o backticks
            statusIcon.className = `module-status-icon ${moduleStatus}`;

            marker.appendChild(markerTitle);
            marker.appendChild(statusIcon);
            pathDiv.appendChild(marker);

            isFirstNodeOfModule = true;

            // --- C. Crear Nodos de Lección ---
            moduleLessons.forEach(lesson => {
                // Pasa el estado de bloqueo del módulo a la función que crea el nodo
                const node = createLessonNode(lesson, progress, moduleKey, isModuleLocked);
                if (isFirstNodeOfModule) {
                    node.classList.add('module-start-node');
                    isFirstNodeOfModule = false;
                }
                // La lógica de bloqueo ahora está dentro de createLessonNode
                pathDiv.appendChild(node);
            });

            // Guarda la clave de este módulo para la comprobación del siguiente
            previousModuleKey = moduleKey;
        } // Fin del for...in
    } else {
         console.error("Error: 'lessonModules' no está definido en lessons.js. No se pueden construir los módulos.");
    }


    lessonPathContainer.appendChild(pathDiv);

}); // Fin DOMContentLoaded


// --- Funciones Auxiliares ---

// Modificada para recibir isModuleLocked
function createLessonNode(lesson, progress, moduleKey, isModuleLocked) {
    const isCompleted = progress.completed.includes(lesson.id);
    const hasLives = progress.lives > 0;
    // La disponibilidad ahora también depende de si el módulo está bloqueado
    const isAvailableBase = (lesson.id === 1) || progress.completed.includes(lesson.id - 1);
    const isAvailable = isAvailableBase && !isModuleLocked;


    const node = document.createElement('a');
    node.classList.add('lesson-node');
    node.classList.add(`module-${moduleKey}`); // Usa backticks

    const titleShort = lesson.title ? lesson.title.split(':')[1]?.trim() : 'Lección';
    node.textContent = titleShort || 'Lección';

    if (isCompleted) {
        node.classList.add('completed');
        node.href = `index.html?lesson=${lesson.id}`; // Usa backticks
    } else if (isAvailable && hasLives) {
        node.classList.add('available');
        node.href = `index.html?lesson=${lesson.id}`; // Usa backticks
    } else if (isAvailable && !hasLives) {
        node.classList.add('locked', 'no-lives');
        node.textContent = "Sin Vidas";
    } else { // Bloqueado (sea por dependencia o por falta de progreso anterior)
        node.classList.add('locked');
    }
    return node;
}

function loadProgress() {
    const defaultProgress = { completed: [], lives: 5, points: 0 };
    const data = localStorage.getItem('codeZoneProgress');
    if (data) {
        try {
            return { ...defaultProgress, ...JSON.parse(data) };
        } catch (e) {
            console.error("Error al parsear localStorage:", e);
            localStorage.removeItem('codeZoneProgress');
            return defaultProgress;
        }
    } else {
        return defaultProgress;
    }
}

function updateStatsUI(lives, points) {
    const livesEl = document.getElementById('livesCount');
    const pointsEl = document.getElementById('pointsCount');
    if (livesEl) livesEl.textContent = `❤️ ${lives}`; // Usa backticks
    if (pointsEl) pointsEl.textContent = `🔥 ${points}`; // Usa backticks
}