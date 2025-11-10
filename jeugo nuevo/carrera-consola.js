// server.js
const express = require('express');
const app = express();
const PORT = 3000;

// Palabras secretas
const WORDS = ["NODEJS", "JAVASCRIPT", "EXPRESS", "HANGMAN", "CODIGO"];
let game = {};

// Middleware para servir archivos estáticos (index.html, client.js)
app.use(express.static('public'));
app.use(express.json()); // Para parsear el body de las peticiones JSON

// --- Lógica del Juego ---

// Inicializa o reinicia el juego
app.get('/api/start', (req, res) => {
    const randomIndex = Math.floor(Math.random() * WORDS.length);
    const secretWord = WORDS[randomIndex];
    
    game = {
        word: secretWord,
        guessedLetters: new Set(),
        attemptsLeft: 6,
        status: 'playing' // 'playing', 'won', 'lost'
    };
    
    res.json({
        attemptsLeft: game.attemptsLeft,
        displayWord: getDisplayWord(),
        status: game.status
    });
});

// Función auxiliar para obtener la palabra con guiones bajos
function getDisplayWord() {
    return game.word.split('').map(letter => {
        return game.guessedLetters.has(letter) ? letter : '_';
    }).join(' ');
}

// Maneja la adivinanza de una letra
app.post('/api/guess', (req, res) => {
    const { letter } = req.body;
    const upperCaseLetter = letter.toUpperCase();

    if (game.status !== 'playing' || upperCaseLetter.length !== 1 || game.guessedLetters.has(upperCaseLetter)) {
        return res.json({
            attemptsLeft: game.attemptsLeft,
            displayWord: getDisplayWord(),
            status: game.status,
            message: 'Letra inválida o ya adivinada.'
        });
    }

    // Agrega la letra
    game.guessedLetters.add(upperCaseLetter);

    // Verifica si la letra está en la palabra
    if (game.word.includes(upperCaseLetter)) {
        // La letra es correcta
        const displayWord = getDisplayWord();
        
        // Verificar si ganó (no quedan guiones bajos)
        if (!displayWord.includes('_')) {
            game.status = 'won';
        }

    } else {
        // La letra es incorrecta
        game.attemptsLeft--;

        // Verificar si perdió (intentos agotados)
        if (game.attemptsLeft <= 0) {
            game.status = 'lost';
        }
    }

    res.json({
        attemptsLeft: game.attemptsLeft,
        displayWord: getDisplayWord(),
        guessedLetters: Array.from(game.guessedLetters).join(', '),
        status: game.status,
        word: game.status !== 'playing' ? game.word : undefined // Muestra la palabra solo si termina
    });
});

// Inicia el servidor
app.listen(PORT, () => {
    console.log(`Servidor del Ahorcado corriendo en http://localhost:${PORT}`);
});