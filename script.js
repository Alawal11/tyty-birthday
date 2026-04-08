// 1. Navigation Logic
function nextSection(id) {
    document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    if(id === 'game') initGame();
}

// 2. Floating Particles Background
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedY = Math.random() * 1 + 0.5;
        this.color = `rgba(255, ${Math.random() * 50}, ${Math.random() * 50}, 0.6)`;
    }
    update() {
        this.y -= this.speedY;
        if (this.y < 0) this.y = canvas.height;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    for (let i = 0; i < 100; i++) particles.push(new Particle());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}
initParticles();
animate();

// 3. Memory Game Logic
const symbols = ['❤️', '💖', '🎁', '✨', '❤️', '💖', '🎁', '✨'];
let flippedCards = [];
let matches = 0;

function initGame() {
    const grid = document.getElementById('memory-game');
    grid.innerHTML = '';
    symbols.sort(() => Math.random() - 0.5).forEach(symbol => {
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.symbol = symbol;
        card.innerHTML = '?';
        card.onclick = () => flipCard(card);
        grid.appendChild(card);
    });
}

function flipCard(card) {
    if (flippedCards.length < 2 && !card.classList.contains('flipped')) {
        card.classList.add('flipped');
        card.innerHTML = card.dataset.symbol;
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            if (flippedCards[0].dataset.symbol === flippedCards[1].dataset.symbol) {
                matches++;
                flippedCards = [];
                document.getElementById('game-status').innerText = `Matches: ${matches} / 4`;
                if (matches === 4) document.getElementById('msg-btn').classList.remove('hidden');
            } else {
                setTimeout(() => {
                    flippedCards.forEach(c => { c.classList.remove('flipped'); c.innerHTML = '?'; });
                    flippedCards = [];
                }, 1000);
            }
        }
    }
}

// 4. Countdown Logic (Set to next year's birthday)
const birthday = new Date();
birthday.setFullYear(birthday.getFullYear() + 1); 

setInterval(() => {
    const now = new Date().getTime();
    const diff = birthday - now;
    
    document.getElementById('days').innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById('hours').innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById('mins').innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById('secs').innerText = Math.floor((diff % (1000 * 60)) / 1000);
}, 1000);