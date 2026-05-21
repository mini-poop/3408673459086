const target = document.getElementById('target');
const scoreDisplay = document.getElementById('score');
const accuracyDisplay = document.getElementById('accuracy-display');
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
const cursor = document.getElementById('custom-cursor');
const volumeSlider = document.getElementById('volume-slider');
const gameArea = document.getElementById('game-area');

let score = 0;
let hits = 0;
let totalClicks = 0;
let currentWeapon = 'bat.png';

function setWeapon(weaponName) {
    currentWeapon = weaponName;
    cursor.src = 'assets/' + weaponName;
}

function updateUI() {
    scoreDisplay.innerText = score;
    let acc = totalClicks === 0 ? 100 : Math.round((hits / totalClicks) * 100);
    accuracyDisplay.innerText = acc + "%";
}

function playClickSound() {
    let soundFile = 'hit_bat.mp3';
    if (currentWeapon === 'pistol.png') soundFile = 'fire_pistol.mp3';
    else if (currentWeapon === 'shotgun.png') soundFile = 'fire_shotgun.mp3';
    else if (currentWeapon === 'fist.png') soundFile = 'fist_hit.mp3';
    else if (currentWeapon === 'fart_icon.png') soundFile = 'fart.mp3';
    
    const audio = new Audio('assets/' + soundFile);
    audio.volume = volumeSlider.value;
    audio.play().catch(e => {});
}

volumeSlider.addEventListener('input', (e) => {
    music.volume = e.target.value;
});

document.addEventListener('mousemove', (e) => {
    cursor.style.left = (e.clientX - 20) + 'px';
    cursor.style.top = (e.clientY - 20) + 'px';
});

function moveTarget() {
    const panelHeight = 100;
    const uiHeight = 60;
    const targetSize = 80;

    const availableHeight = window.innerHeight - panelHeight - uiHeight - targetSize;
    const availableWidth = window.innerWidth - targetSize;

    target.style.left = Math.random() * availableWidth + 'px';
    target.style.top = (Math.random() * availableHeight + uiHeight) + 'px';

    const images = ['img1.png', 'img2.png', 'img3.png'];
    target.style.backgroundImage = `url('assets/${images[Math.floor(Math.random() * images.length)]}')`;
}

target.addEventListener('click', (e) => {
    e.stopPropagation();
    hits++;
    totalClicks++;
    score++;
    updateUI();
    playClickSound();
    moveTarget();
});

gameArea.addEventListener('click', (e) => {
    if (e.target.closest('#controls') || e.target.closest('#ui')) return;
    
    totalClicks++;
    updateUI();
});

musicBtn.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        musicBtn.innerText = '⏸️ Остановить';
    } else {
        music.pause();
        musicBtn.innerText = '🎵 Продолжить';
    }
});

moveTarget();