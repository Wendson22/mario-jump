// Seleciona os elementos do DOM para manipular via código
const mario = document.querySelector('.mario');
const pipe = document.querySelector('.pipe');

const scoreElement = document.getElementById('score'); 
const gameOverScreen = document.getElementById('game-over');

// Variáveis de controle de estado do jogo
let score = 0;
let gameOver = false;

// Função responsável por fazer o Mario pular
const jump = () => {
    if (gameOver) return; // Impede o pulo se o jogo já acabou

    mario.classList.add('jump'); // Adiciona a classe que engatilha a animação CSS

    // Remove a classe após 500ms (tempo da animação) para permitir novos pulos
    setTimeout(() => {
        mario.classList.remove('jump');
    },500);
}
// Loop principal do jogo que roda a cada 10 milissegundos
const loop = setInterval(() => {


// Pega a posição horizontal do cano
const pipePosition = pipe.offsetLeft;
// Pega a posição vertical do Mario (convertendo 'px' para número)
const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

/* Lógica de Colisão:
 Se o cano estiver na área do Mario (<= 120) e o Mario não estiver alto o suficiente (< 100)*/
if (pipePosition <= 120 && pipePosition > 0 && marioPosition < 100){

// Para a animação do cano onde ele colidiu
pipe.style.animation = 'none' ;
pipe.style.left = `${pipePosition}px`;

// Para o Mario na altura em que ele estava
mario.style.animation = 'none' ;
mario.style.bottom = `${marioPosition}px`;

// Muda a imagem do Mario para a de derrota
mario.src = './img/game-over.png';
mario.style.width = '75px'
mario.style.marginLeft = '50px'

// Atualiza estados e mostra tela de Game Over
gameOver = true; //
        gameOverScreen.classList.remove('hidden'); // mostra tela de game over
        
// Para o loop do jogo para economizar processamento
clearInterval(loop);

}else { 
        // Se não houve colisão, incrementa a pontuação
        if (!gameOver) {
            score++;
            // Atualiza o texto na tela (dividido por 10 para não subir tão rápido)
            scoreElement.textContent = `Score: ${score}`;
        }
    }

}, 10);// Intervalo de 10ms para maior precisão de colisão

// Escuta qualquer tecla pressionada para executar o pulo
document.addEventListener('keydown', jump);

// Função que recarrega a página para resetar o estado do jogo
function restartGame() {
    location.reload(); 
}