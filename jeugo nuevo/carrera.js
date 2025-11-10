// script.js

// Variables globales para los elementos y el estado del juego
let car1;
let car2;
let track;
let message;
let trackWidth = 0; // Se calculará después de la carga
const MOVE_AMOUNT = 10; // Cantidad de píxeles que se mueve por pulsación

let car1Position = 0;
let car2Position = 0;
let isGameRunning = false;
let gameInterval; // Para el movimiento del oponente

/**
 * Inicializa las variables del DOM y calcula el ancho de la pista.
 */
function initializeGame() {
    // 1. Asignar los elementos del DOM (¡Esencial!)
    car1 = document.getElementById('car1');
    car2 = document.getElementById('car2');
    track = document.getElementById('track');
    message = document.getElementById('message');

    // 2. Calcular el ancho real de la pista para la meta
    // (Ancho del contenedor de la pista - Ancho del coche)
    const carWidth = car1.offsetWidth || 40; // Usar 40px como fallback si no se carga
    trackWidth = track.offsetWidth - carWidth;

    // 3. Inicializar la visualización de los coches
    updateCarDisplay();
}

/**
 * Función para resetear el juego e iniciar la carrera.
 */
function startGame() {
    if (isGameRunning) return;
    
    // Si ya existe un intervalo, lo limpiamos antes de empezar.
    if (gameInterval) clearInterval(gameInterval); 

    car1Position = 0;
    car2Position = 0;
    isGameRunning = true;
    message.textContent = '¡Corre, corre!';
    
    // Mover los coches a la posición 0 (reset)
    updateCarDisplay();
    
    // Iniciar el movimiento del oponente (Coche 2)
    gameInterval = setInterval(moveOpponent, 200);

    // Activar el control de teclado para Coche 1
    document.addEventListener('keydown', handleKeyPress);
}

/**
 * Actualiza la posición visual de los coches.
 */
function updateCarDisplay() {
    // Usamos transform: translateX para un mejor rendimiento de la animación
    car1.style.transform = `translateX(${car1Position}px)`;
    car2.style.transform = `translateX(${car2Position}px)`;
}

/**
 * Maneja el movimiento del Coche 1 (usuario) con las teclas.
 */
function handleKeyPress(event) {
    if (!isGameRunning) return;
    
    let moved = false;

    if (event.key === 'ArrowRight' || event.key === 'd') {
        car1Position += MOVE_AMOUNT;
        moved = true;
    } else if (event.key === 'ArrowLeft' || event.key === 'a') {
        car1Position -= MOVE_AMOUNT;
        moved = true;
    }
    
    if (moved) {
        // Asegurar que la posición no sea negativa
        car1Position = Math.max(0, car1Position);
        
        updateCarDisplay();
        checkWin();
    }
}

/**
 * Mueve al Coche 2 (Oponente) de forma aleatoria.
 */
function moveOpponent() {
    if (!isGameRunning) return;

    // El oponente avanza una cantidad aleatoria (entre 1 y 15)
    const randomAdvance = Math.floor(Math.random() * 15) + 1;
    car2Position += randomAdvance;

    updateCarDisplay();
    checkWin();
}

/**
 * Verifica si algún coche ha cruzado la línea de meta.
 */
function checkWin() {
    if (car1Position >= trackWidth) {
        endGame('Coche 1 (Rojo)');
    } else if (car2Position >= trackWidth) {
        endGame('Coche 2 (Amarillo)');
    }
}

/**
 * Finaliza el juego y muestra el ganador.
 * @param {string} winnerName - El nombre del coche ganador.
 */
function endGame(winnerName) {
    isGameRunning = false;
    clearInterval(gameInterval); // Detiene el movimiento del oponente
    document.removeEventListener('keydown', handleKeyPress); // Desactiva el control
    
    message.textContent = `🎉 ¡El Ganador es ${winnerName}! 🎉`;
}

// Llama a initializeGame una vez que el DOM esté completamente cargado.
document.addEventListener('DOMContentLoaded', initializeGame);s