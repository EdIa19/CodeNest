// --- TRAMPA 1 ---
console.log("--- script.js: Archivo cargado. ---");

document.addEventListener('DOMContentLoaded', () => {

    // --- TRAMPA 2 ---
    console.log("--- script.js: DOM cargado. Empezando... ---");

    // --- 1. Selecciona los elementos ---
    const lessonTitle = document.getElementById('lessonTitle');
    const lessonInstructions = document.getElementById('lessonInstructions');
    const codeInput = document.getElementById('codeInput');
    const outputFrame = document.getElementById('outputFrame');
    const validateBtn = document.getElementById('validateBtn');
    
    const livesCountSpan = document.getElementById('livesCount');
    const pointsCountSpan = document.getElementById('pointsCount');

    // Modals
    const successModal = document.getElementById('successModal');
    const errorModal = document.getElementById('errorModal');
    const gameOverModal = document.getElementById('gameOverModal');
    
    // Contenido
    const errorMessage = document.getElementById('errorMessage');
    const aiMentorSuccess = document.getElementById('aiMentorSuccess');
    
    // Botones
    const nextLessonBtn = successModal.querySelector('.next-lesson');
    const retryBtn = errorModal.querySelector('.retry');
    const closeBtns = document.querySelectorAll('.modal-close');
    const goToDashboardBtn = document.getElementById('goToDashboardBtn');

    // --- TRAMPA 3 (MEJORADA) ---
    console.log("--- script.js: Elementos del DOM seleccionados. ---");

    // Verificación de elementos críticos
    if (!validateBtn) { console.error("¡ERROR FATAL! No se encontró 'validateBtn'."); return; }
    if (!livesCountSpan) { console.error("¡ERROR FATAL! No se encontró 'livesCountSpan'."); return; }
    if (!pointsCountSpan) { console.error("¡ERROR FATAL! No se encontró 'pointsCountSpan'."); return; }
    if (!outputFrame) { console.error("¡ERROR FATAL! No se encontró 'outputFrame'."); return; }
    if (!successModal) { console.error("¡ERROR FATAL! No se encontró 'successModal'. Revisa el ID en index.html."); return; }
    if (!errorModal) { console.error("¡ERROR FATAL! No se encontró 'errorModal'. Revisa el ID en index.html."); return; }
    if (!gameOverModal) { console.error("¡ERROR FATAL! No se encontró 'gameOverModal'. Revisa el ID en index.html."); return; }
    if (!retryBtn) { console.error("¡ERROR FATAL! No se encontró el botón con clase '.retry' dentro de 'errorModal'."); return; }

    // --- 2. Estado de la Aplicación ---
    let currentLesson;
    let progress = loadProgress(); 
    let isPracticeSession = false; 

    // --- TRAMPA 4 ---
    console.log("--- script.js: Estado de la app inicializado. ---");


    // --- 3. Funciones de Carga y Guardado ---
    function loadProgress() {
        const defaultProgress = { completed: [], lives: 5, points: 0 };
        const data = localStorage.getItem('codeZoneProgress');
        return data ? { ...defaultProgress, ...JSON.parse(data) } : defaultProgress;
    }

    function saveProgress(progressData) {
        localStorage.setItem('codeZoneProgress', JSON.stringify(progressData));
    }

  /**
     * Carga una lección normal por su ID.
     */
    function loadLessonById(lessonId) {
        console.log(`--- script.js: Cargando lección por ID: ${lessonId} ---`);
        // --- CORRECCIÓN 1: Comprueba la variable correcta ---
        if (typeof allLessonsFlat === 'undefined') {
             console.error("¡ERROR FATAL! 'allLessonsFlat' no existe. ¿Está 'lessons.js' cargado PRIMERO en index.html?");
             return;
        }

        // --- CORRECCIÓN 2: Busca en el array correcto ---
        currentLesson = allLessonsFlat.find(lesson => lesson.id === lessonId);
        if (!currentLesson) {
            alert("Error: Lección no encontrada.");
            window.location.href = 'dashboard.html';
            return;
        }

        // Bloquea la lección si no hay vidas (y no está completada)
        if (progress.lives <= 0 && !progress.completed.includes(currentLesson.id)) {
            alert("¡No tienes vidas! Debes practicar para continuar.");
            window.location.href = 'dashboard.html';
            return;
        }

        // Rellena la UI con los datos de la lección
        lessonTitle.textContent = currentLesson.title;
        lessonInstructions.innerHTML = currentLesson.instructions;
        codeInput.value = currentLesson.startCode;
        aiMentorSuccess.innerHTML = `<p><i>Analizando tu solución...</i></p>`; // Resetea el mentor
        updatePreview(); // Actualiza la vista previa inicial
        hideModals(); // Asegura que los pop-ups estén cerrados
    }
  /**
     * Carga una lección de práctica aleatoria de las ya completadas.
     */
    function loadPracticeLesson() {
        console.log("--- script.js: Cargando lección de PRÁCTICA ---");
        isPracticeSession = true;

        // --- ¡CORREGIDO! ---
        // Filtra usando el array plano correcto
        const completedLessons = allLessonsFlat.filter(lesson =>
            progress.completed.includes(lesson.id)
        );
        // ------------------

        // Si no hay lecciones completas, no puede practicar
        if (completedLessons.length === 0) {
             alert("Completa al menos una lección para poder practicar.");
             window.location.href = 'dashboard.html';
             return;
        }

        const randomLesson = completedLessons[Math.floor(Math.random() * completedLessons.length)];

        currentLesson = randomLesson;

        // Actualiza la UI para modo práctica
        lessonTitle.textContent = "¡Sesión de Práctica!";
        lessonInstructions.innerHTML = currentLesson.instructions;
        codeInput.value = currentLesson.startCode;
        aiMentorSuccess.innerHTML = `<p>¡Completa esto para ganar una vida!</p>`; // Mensaje de IA diferente
        updatePreview();
        hideModals();
    }

    // --- 4. Motor de Validación (El "Juez") ---
    // --- 4. Motor de Validación (El "Juez 2.0") ---

    function normalizeText(text) {
        if (typeof text !== 'string') return '';
        return text.trim().toLowerCase().replace(/[.,;]/g, '');
    }

    // ¡FUNCIÓN ACTUALIZADA PARA MANEJAR ARRAYS DE REGLAS!
    validateBtn.addEventListener('click', () => {

        console.log("--- ¡CLIC! El botón 'Validar' funciona. ---");

        const frameDoc = outputFrame.contentDocument || outputFrame.contentWindow.document;

        if (!currentLesson) {
            console.error("¡ERROR DE CLIC! 'currentLesson' no está definida."); return;
        }

        const validationRulesOrArray = currentLesson.validation; // Puede ser objeto o array
        let isValid = true; // Asumimos que es válido hasta que una regla falle
        let specificErrorHint = null; // Para guardar el hint de la regla que falló

        try {
            // Comprobamos si es un array de reglas o una sola regla
            const rulesToCheck = Array.isArray(validationRulesOrArray) ? validationRulesOrArray : [validationRulesOrArray];

            // Iteramos por cada regla en el array (o solo una si no es array)
            for (const rule of rulesToCheck) {
                let rulePassed = false; // Flag para esta regla específica

                switch (rule.type) {
                    case "querySelector": {
                        const el = frameDoc.querySelector(rule.selector);
                        const userText = normalizeText(el ? el.textContent : '');
                        const expectedText = normalizeText(rule.content);
                        if (el && userText === expectedText) rulePassed = true;
                        else if (!el) specificErrorHint = `¡Ups! No encontré ninguna etiqueta <code>${rule.selector}</code>.`;
                        else specificErrorHint = `El texto dentro de tu <code>${rule.selector}</code> es incorrecto.`;
                        break;
                    }
                    case "hasAttribute": {
                        const el = frameDoc.querySelector(rule.selector);
                        if (el && el.getAttribute(rule.attribute) === rule.value) rulePassed = true;
                        else if (!el) specificErrorHint = `No encontré la etiqueta <code>${rule.selector}</code>.`;
                        else specificErrorHint = `Asegúrate de que tu <code>${rule.selector}</code> tenga el atributo <code>${rule.attribute}="${rule.value}"</code>.`;
                        break;
                    }
                    case "nestedSelector": {
                        const el = frameDoc.querySelector(rule.selector);
                        const userText = normalizeText(el ? el.textContent : '');
                        const expectedText = normalizeText(rule.content);
                        if (el && userText === expectedText) rulePassed = true;
                        else if (!el) specificErrorHint = `¡Ups! No encontré la estructura correcta.`;
                        else specificErrorHint = `El texto dentro de tu <code>${rule.selector.split('>').pop().trim()}</code> es incorrecto.`; // Mejora del hint
                        break;
                    }
                    case "hasCssProperty": {
                        const el = frameDoc.querySelector(rule.selector);
                        if (!el) {
                            specificErrorHint = `¡Ups! No encontré el elemento con selector <code>${rule.selector}</code>.`;
                            break; // Salta esta regla si no encuentra el elemento
                        }
                        const style = frameDoc.defaultView.getComputedStyle(el);
                        const userValue = style.getPropertyValue(rule.property);
                        const normalizedUserValue = userValue ? userValue.replace(/\s/g, '') : '';
                        const normalizedExpectedValue = rule.value.replace(/\s/g, '');

                        if (normalizedUserValue === normalizedExpectedValue) {
                            rulePassed = true;
                        } else {
                            // Usa el hint específico de la regla si existe, si no, uno genérico
                            specificErrorHint = rule.errorHint || `El estilo <code>${rule.property}</code> de tu <code>${rule.selector}</code> no es correcto.`;
                            console.log(`--- Juez CSS Falló [${rule.property}]: Esperaba:`, normalizedExpectedValue, "Recibió:", normalizedUserValue, "---");
                        }
                        break;
                    }
                    // java script
                    case "runAndCheckConsole": {
    // Capturamos todos los mensajes de console.log DENTRO del iframe
    let consoleOutput = [];
    const originalConsoleLog = frameDoc.defaultView.console.log; // Guarda el original

    // Sobrescribe console.log temporalmente
    frameDoc.defaultView.console.log = (message) => {
        consoleOutput.push(String(message)); // Guardamos cada mensaje como string
        originalConsoleLog.apply(frameDoc.defaultView.console, [message]); // Ejecuta el original también
    };

    try {
        // Re-ejecuta todos los scripts del usuario dentro del iframe
        const scriptTags = frameDoc.getElementsByTagName('script');
        for (let scriptTag of scriptTags) {
            const userScriptContent = scriptTag.textContent;
            frameDoc.defaultView.Function(userScriptContent)(); // Más seguro que eval()
        }

    } catch (e) {
        console.error("Error al ejecutar script de usuario:", e);
        specificErrorHint = "Tu código JavaScript parece tener un error de sintaxis.";
        isValid = false; // Marcamos como inválido si hay error de JS
    } finally {
        // Restaura el console.log original SIEMPRE
        frameDoc.defaultView.console.log = originalConsoleLog;
    }

    // Compara la salida capturada con la esperada
    if (isValid !== false) {
        // Une todos los logs con salto de línea y compara
        const userOutput = consoleOutput.join('\n').trim();
        const expectedOutput = Array.isArray(rule.expectedOutput)
                                ? rule.expectedOutput.join('\n').trim()
                                : String(rule.expectedOutput).trim();

        if (userOutput === expectedOutput) {
            rulePassed = true;
        } else {
            specificErrorHint = `La salida en consola fue:\n"${userOutput}"\npero se esperaba:\n"${expectedOutput}".`;
        }
    }
    // Si isValid ya es false (error de sintaxis), no hacemos nada más
    break;
}
                    // Futuro: Añadir más 'case' para otros tipos de validación
                } // Fin del switch

                // Si UNA regla falla, marcamos todo como inválido y salimos del loop
                if (!rulePassed) {
                    isValid = false;
                    // Si la regla no tenía un hint específico, usamos el general de la lección
                    if (!specificErrorHint) {
                        specificErrorHint = currentLesson.aiMentor.errorHint;
                    }
                    break; // Deja de revisar las demás reglas
                }
            } // Fin del for loop

        } catch (e) {
            console.error("Error GRAVE durante la validación:", e);
            isValid = false; // Si hay un error de JS, la validación falla
            specificErrorHint = "Tu código parece tener un error de sintaxis que impidió la validación.";
        }

        // --- Lógica de Vidas y Puntos ---
        if (isValid) {
            console.log("--- Juez 2.0: ¡CORRECTO! Mostrando successModal...");
            if (isPracticeSession && progress.lives < 5) {
                progress.lives += 1; // Gana vida en práctica
            }
            progress.points += 10; // Gana puntos
            const completedSet = new Set(progress.completed);
            completedSet.add(currentLesson.id);
            progress.completed = Array.from(completedSet);
            saveProgress(progress); // Guarda progreso
            showSuccessModal(); // Muestra pop-up verde

        } else {
            console.log("--- Juez 2.0: ¡INCORRECTO! Mostrando errorModal...");
            // Usa el hint específico que guardamos, o el general si no hubo uno
            const finalErrorHint = specificErrorHint || currentLesson.aiMentor.errorHint;
             if (!isPracticeSession) {
                // Pierde vida solo si no es práctica
                 if (progress.lives > 0) {
                    progress.lives -= 1;
                    saveProgress(progress);
                    updateStatsUI();
                 }

                if (progress.lives <= 0) {
                    showGameOverModal(); // Muestra pop-up Game Over
                } else {
                    showErrorModal(finalErrorHint); // Muestra pop-up rojo con hint
                }
             } else {
                 showErrorModal(finalErrorHint); // En práctica, solo muestra pop-up rojo
             }
        }
    }); // <-- FIN DEL validateBtn.addEventListener


    // --- 5. Funciones de UI ---
    function updateStatsUI() {
        livesCountSpan.textContent = `❤ ${progress.lives}`;
        pointsCountSpan.textContent = `🔥 ${progress.points}`;
    }

    function updatePreview() {
        const frameDoc = outputFrame.contentDocument || outputFrame.contentWindow.document;
        frameDoc.open();
        frameDoc.write(codeInput.value);
        frameDoc.close();
    }

    function showErrorModal(message) {
        if (!errorMessage) { console.error("¡FALLO DE POP-UP! No se encontró 'errorMessage'"); return; }
        errorMessage.innerHTML = message;
        errorModal.classList.add('show');
    }

    function showGameOverModal() { gameOverModal.classList.add('show'); }

    function hideModals() {
        successModal.classList.remove('show');
        errorModal.classList.remove('show');
        gameOverModal.classList.remove('show');
    }

    function showSuccessModal() {
        successModal.classList.add('show');
        if (isPracticeSession) {
            aiMentorSuccess.innerHTML = `<p>¡Buen trabajo! Has recuperado <strong>+1 vida</strong> ❤</p>`;
            return;
        }

        const mentorConfig = currentLesson.aiMentor.success;
        const userCode = codeInput.value;
        if (mentorConfig && mentorConfig.type === "dynamic") {
            aiMentorSuccess.innerHTML = `<p><i>Analizando tu solución...</i></p>`;
            setTimeout(() => {
                const aiFeedback = getSimulatedAiFeedback(mentorConfig.topic, userCode);
                aiMentorSuccess.innerHTML = aiFeedback;
            }, 1000);
        } else {
            aiMentorSuccess.innerHTML = mentorConfig;
        }
    }

    // --- 6. IA Simulada ---
    function getSimulatedAiFeedback(topic, userCode) {
        switch (topic) {
            case "html-attributes":
                return `
                    <p>¡Excelente! Usaste el atributo <code>class</code> correctamente.</p>
                    <p>También podrías probar con <code>id</code> o <code>style</code>:</p>
                    <pre><code>&lt;p id="titulo-principal"&gt;Hola&lt;/p&gt;</code></pre>
                    <pre><code>&lt;p style="color: red;"&gt;Hola&lt;/p&gt;</code></pre>
                `;
            default:
                return `<p>¡Gran trabajo!</p>`;
        }
    }

    // --- 7. Eventos de Pop-ups ---
    nextLessonBtn.addEventListener('click', () => window.location.href = 'dashboard.html');
    goToDashboardBtn.addEventListener('click', () => window.location.href = 'dashboard.html');
    retryBtn.addEventListener('click', hideModals);
    closeBtns.forEach(btn => btn.addEventListener('click', hideModals));
    codeInput.addEventListener('keyup', updatePreview);

    // --- 8. Carga Inicial ---
    const urlParams = new URLSearchParams(window.location.search);
    const lessonId = parseInt(urlParams.get('lesson'));
    const isPractice = urlParams.get('practice') === 'true';
    updateStatsUI();
    if (isPractice) loadPracticeLesson();
    else loadLessonById(lessonId || 1);

    console.log("--- script.js: Carga inicial de lección INICIADA. ---");
});