const allQuestions = {
    "Acción": [
        {
            question: "¿Qué actor interpreta a Neo en la saga 'The Matrix'?",
            options: ["Tom Cruise", "Keanu Reeves", "Will Smith", "Brad Pitt"],
            correctAnswer: "Keanu Reeves",
            image: "imagenes/matrix.jpg"
        },
        {
            question: "¿Cuál es el nombre del protagonista en 'Duro de Matar' (Die Hard)?",
            options: ["John Rambo", "John McClane", "Ethan Hunt", "Jack Ryan"],
            correctAnswer: "John McClane",
            image: "imagenes/die-hard.webp"
        },
        {
            question: "¿En qué película Vin Diesel interpretó a Dominic Toretto?",
            options: ["Fast & Furious", "xXx", "Riddick", "The Last Witch Hunter"],
            correctAnswer: "Fast & Furious",
            image: "imagenes/toreto.webp"
        }
    ],
    "Comedia": [
        {
            question: "¿Quién protagoniza 'Ace Ventura: Detective de Mascotas'?",
            options: ["Adam Sandler", "Ben Stiller", "Jim Carrey", "Robin Williams"],
            correctAnswer: "Jim Carrey",
            image: "imagenes/jim.webp"
        },
        {
            question: "¿Cuál de estas no es una película de '¿Qué Pasó Ayer?' (The Hangover)?",
            options: ["¿Qué Pasó Ayer? Parte II", "¿Qué Pasó Ayer? Parte III", "¿Qué Pasó Ayer? en Las Vegas", "¿Qué Pasó Ayer? en Tailandia"],
            correctAnswer: "¿Qué Pasó Ayer? en Tailandia",
            image: "imagenes/hhh.jpg"
        },
        {
            question: "¿Qué comediante es conocido por su papel en 'Son Como Niños' (Grown Ups)?",
            options: ["Kevin Hart", "Will Ferrell", "Adam Sandler", "Steve Carell"],
            correctAnswer: "Adam Sandler",
            image: "imagenes/aaa.jpg"
        }
    ],
    "Ciencia Ficción": [
        {
            question: "¿En qué año se lanzó la película '2001: Una Odisea del Espacio'?",
            options: ["1971", "1968", "1984", "1959"],
            correctAnswer: "1968",
            image: "imagenes/2001.jpg"
        },
        {
            question: "¿Cuál es el nombre del robot que acompaña a Wall-E?",
            options: ["EVE", "HAL 9000", "R2-D2", "C-3PO"],
            correctAnswer: "EVE",
            image: "imagenes/wall.webp"
        },
        {
            question: "¿Qué director es conocido por películas como 'Origen' (Inception) y 'Interestelar' (Interstellar)?",
            options: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Denis Villeneuve"],
            correctAnswer: "Christopher Nolan",
            image: "imagenes/ince.jpg"
        }
    ],
    "Terror": [
        {
            question: "¿Cuál es el título original de la película 'El Exorcista'?",
            options: ["The Devil Inside", "The Conjuring", "The Exorcist", "Rosemary's Baby"],
            correctAnswer: "The Exorcist",
            image: "imagenes/exo.jpg"
        },
        {
            question: "¿Qué asesino en serie persigue a sus víctimas en sus sueños?",
            options: ["Jason Voorhees", "Michael Myers", "Freddy Krueger", "Leatherface"],
            correctAnswer: "Freddy Krueger",
            image: "imagenes/fre.jpg"
        },
        {
            question: "¿En qué ciudad se desarrolla la mayor parte de la acción de 'It' (Eso)?",
            options: ["Derry, Maine", "Haddonfield, Illinois", "Springwood, Ohio", "Crystal Lake, Nueva Jersey"],
            correctAnswer: "Derry, Maine",
            image: "imagenes/unnamed.jpg"
        }
    ],
    "Rom-Com": [
        {
            question: "¿Qué actriz protagoniza 'Pretty Woman' junto a Richard Gere?",
            options: ["Meg Ryan", "Julia Roberts", "Sandra Bullock", "Drew Barrymore"],
            correctAnswer: "Julia Roberts",
            image: "imagenes/pretty-woman.webp"
        },
        {
            question: "¿En qué ciudad se desarrolla la icónica escena del balcón en '10 Cosas que Odio de Ti'?",
            options: ["Seattle", "Chicago", "Padua (adaptada a Seattle)", "Verona (adaptada a Seattle)"],
            correctAnswer: "Padua (adaptada a Seattle)",
            image: "imagenes/hate.jpg"
        },
        {
            question: "¿Qué película de 2004 es conocida por la frase 'She doesn't even go here!'?",
            options: ["Clueless", "Mean Girls", "Legally Blonde", "Easy A"],
            correctAnswer: "Mean Girls",
            image: "imagenes/she4.jpg"
        }
    ]};

let currentGenre = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let selectedAnswer = null;
let playerName = "";
let score = 0;

const seccionInicio = document.getElementById('seccion-inicio');
const seccionTrivia = document.getElementById('seccion-trivia');
const seccionPuntuaciones = document.getElementById('seccion-puntuaciones');

const nombreJugadorInput = document.getElementById('nombre-jugador');
const btnIniciar = document.getElementById('btn-iniciar');

const genreSelector = document.getElementById('genre-selector');
const questionArea = document.getElementById('question-area');
const questionImage = document.getElementById('question-image');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const submitBtn = document.getElementById('submit-btn');
const feedback = document.getElementById('feedback');
const homeBtn = document.getElementById('home-btn');

const linkInicio = document.getElementById('link-inicio');
const linkPuntuaciones = document.getElementById('link-puntuaciones');
const btnVolverInicioPuntajes = document.getElementById('btn-volver-inicio-puntajes');

function shuffleArray(array) {
for (let i = array.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
[array[i], array[j]] = [array[j], array[i]];
 }
return array;}

function mostrarSeccion(seccion) {
seccionInicio.classList.remove('activa');
seccionTrivia.classList.remove('activa'); seccionPuntuaciones.classList.remove('activa');
seccion.classList.add('activa');}

function guardarPuntuacion(nombre, genero, puntaje) {
    const puntuacion = {
nombre: nombre,
 genero: genero,
 puntaje: puntaje,
 fecha: new Date().toLocaleDateString('es-ES')
    };
const puntuaciones = JSON.parse(localStorage.getItem('puntuaciones') || '[]');
 puntuaciones.push(puntuacion);
localStorage.setItem('puntuaciones', JSON.stringify(puntuaciones));
}

function cargarPuntuaciones() {
 const lista = document.getElementById('lista-puntuaciones');
const puntuaciones = JSON.parse(localStorage.getItem('puntuaciones') || '[]');
    
 if (puntuaciones.length === 0) {
     lista.innerHTML = '<div class="fila-puntuacion" style="grid-column:1/-1; text-align:center;">Aún no hay puntuaciones (ᵕ—ᴗ—) </div>';
     return; }

 puntuaciones.sort((a, b) => b.puntaje - a.puntaje);
lista.innerHTML = '';
puntuaciones.forEach(p => {
        const div = document.createElement('div');
        div.className = 'fila-puntuacion';
        div.innerHTML = `
         <span>${p.nombre}</span>
        <span>${p.genero}</span>
        <span>${p.puntaje}/3</span>
         <span>${p.fecha}</span>
        `;
        lista.appendChild(div);
    });
}

function startQuiz(genre) {
currentGenre =genre;
currentQuestions = shuffleArray([...allQuestions[genre]]);
currentQuestionIndex =0;
 selectedAnswer = null;
 score=0;

genreSelector.style.display= 'none';
questionArea.style.display= 'block';
homeBtn.style.display = 'block';
feedback.className = '';
feedback.textContent= '';
    
    showQuestion();
}

function showQuestion() {
    if (currentQuestionIndex >= currentQuestions.length) {
 guardarPuntuacion(playerName, currentGenre, score);
 questionText.textContent= "¡Has completado la trivia de " + currentGenre + " Haga clic en 'Volver a Géneros' para empezar una nueva (˶ˆᗜˆ˵)!";
 optionsContainer.innerHTML= '';
submitBtn.style.display= 'none';
   questionImage.style.display= 'none';
    return;
    }

const q = currentQuestions[currentQuestionIndex];
questionText.textContent = q.question;
 optionsContainer.innerHTML = '';
submitBtn.textContent = 'Comprobar Respuesta';
 submitBtn.disabled = true;
 feedback.textContent = '';
feedback.className = '';
 selectedAnswer = null;

    if (q.image) {
        questionImage.src = q.image;
        questionImage.style.display = 'block';
    } else {
        questionImage.style.display = 'none';}
    q.options.forEach(option => {
     const button = document.createElement('button');
     button.textContent = option;
    button.addEventListener('click', () => selectAnswer(button, option));
     optionsContainer.appendChild(button);
    });}

function selectAnswer(button, answer) {
 Array.from(optionsContainer.children).forEach(btn => btn.classList.remove('selected'));
 button.classList.add('selected');
  selectedAnswer = answer;
submitBtn.disabled = false;
 feedback.textContent = '';
 feedback.className = '';}


function checkAnswer() {  if (!selectedAnswer) return;

    const q = currentQuestions[currentQuestionIndex];
    const optionButtons = Array.from(optionsContainer.children);

   
    optionButtons.forEach(btn => {
     btn.disabled = true;
    });

   
    if (selectedAnswer === q.correctAnswer) {
      feedback.textContent = "¡Correcto! ◝(ᵔᗜᵔ)◜ ";
     feedback.className = "correct"; 
        score++;
    } else {
        feedback.textContent = `Incorrecto. La respuesta correcta era: ${q.correctAnswer} (╥﹏╥)`;
        feedback.className = "incorrect";
    }


    optionButtons.forEach(btn => {
        if (btn.textContent === q.correctAnswer) {
         btn.style.backgroundColor = '#a5db67ff';
         btn.style.color = 'white';
        }
        if (btn.textContent === selectedAnswer && selectedAnswer !== q.correctAnswer) {
         btn.style.backgroundColor = 'rgba(231, 121, 119, 1)';
         btn.style.color = 'white';
        }
    });

    
 submitBtn.textContent = 'Siguiente Pregunta >>';
    
  
submitBtn.removeEventListener('click', checkAnswer);
submitBtn.removeEventListener('click', nextQuestion);
submitBtn.addEventListener('click', nextQuestion);
}


function nextQuestion() {
    currentQuestionIndex++;
    showQuestion();
   
 submitBtn.removeEventListener('click', nextQuestion); submitBtn.removeEventListener('click', checkAnswer);
 submitBtn.addEventListener('click', checkAnswer);
}

function goToHome() {
 questionArea.style.display = 'none';  genreSelector.style.display = 'block';
  homeBtn.style.display = 'none';
 optionsContainer.innerHTML = '';
 questionText.textContent = '';
 feedback.textContent = '';
  questionImage.style.display = 'none';
}

btnIniciar.addEventListener('click', () => {
    const nombre = nombreJugadorInput.value.trim();
    if (nombre === "") {
        alert("Por favor, ingresa tu nombre ( ｡ •̀ ᴖ •́ ｡)");
     return;
    }
    playerName = nombre;
    mostrarSeccion(seccionTrivia);
});

linkInicio.addEventListener('click', (e) => {
    e.preventDefault();
    mostrarSeccion(seccionInicio);
});

linkPuntuaciones.addEventListener('click', (e) => {
    e.preventDefault();
    cargarPuntuaciones();
    mostrarSeccion(seccionPuntuaciones);
});

btnVolverInicioPuntajes.addEventListener('click', () => {
    mostrarSeccion(seccionInicio);
});

genreSelector.addEventListener('click', (event) => {
    if (event.target.tagName === 'BUTTON') {
        const genre = event.target.getAttribute('data-genre');
        if (allQuestions[genre]) {
            startQuiz(genre);
        }
    }
});

submitBtn.addEventListener('click', checkAnswer);
homeBtn.addEventListener('click', goToHome);

questionArea.style.display = 'none';