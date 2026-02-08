const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const question = document.getElementById('question');
const heartBg = document.getElementById('heartBg');

let yesSize = 1;
let noClickCount = 0;

function createHeart() {
    const heart = document.createElement('span');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * (20 - 10) + 10 + 'px';
    heart.style.animationDuration = Math.random() * (10 - 5) + 5 + 's';
    heart.style.opacity = Math.random() * (0.6 - 0.2) + 0.2;
    
    heartBg.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}
setInterval(createHeart, 300);

// Funny responses to cycle through
const responses = [
    { text: "Your hand must have slipped! 🥲", emoji: "🥲" },
    { text: "Think twice... or maybe thrice? 😒", emoji: "😒" },
    { text: "Are you sure? Really sure? 🤔", emoji: "🤔" },
    { text: "Error: 'No' button not found. 😑", emoji: "😑" },
    { text: "Don't be like that! 😤", emoji: "😤" },
    { text: "Clicking 'No' is not an option! 😡", emoji: "😡" }
];

function handleNoInteraction(e) {
    e.preventDefault();
    
    // Teleport logic
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    // Aggressive growth
    yesSize += 1.5; 
    yesBtn.style.transform = `scale(${yesSize})`;

    // Logic for messages and "Last Chance"
    if (yesSize > 15) {
        question.innerHTML = "LAST CHANCE! ⚠️ The 'No' button is retiring...";
        question.style.color = "red"; // Visual cue for the warning
    } else if (yesSize > 5) {
        // Hide the GIF to keep the UI clean as the button expands
        document.querySelector('.valentine-gif').style.display = 'none';
        const response = responses[noClickCount % responses.length];
        question.innerHTML = `${response.text} ${response.emoji}`;
    } else {
        const response = responses[noClickCount % responses.length];
        question.innerHTML = `${response.text} ${response.emoji}`;
    }
    
    noClickCount++;

    // The "Takeover" - if she keeps trying, the button becomes the screen
    if (yesSize > 30) {
        yesBtn.style.width = '100vw';
        yesBtn.style.height = '100vh';
        yesBtn.style.position = 'fixed';
        yesBtn.style.top = '0';
        yesBtn.style.left = '0';
        yesBtn.style.borderRadius = '0';
        yesBtn.style.zIndex = "50"; // Sit below the text but above everything else
        noBtn.style.display = "none"; // Finally remove the No button
    }

    if (yesSize > 4) {
        question.style.color = "white";
        question.style.textShadow = "0 2px 10px rgba(0,0,0,0.3)";
    }
}

noBtn.addEventListener('mousedown', handleNoInteraction);
noBtn.addEventListener('touchstart', handleNoInteraction);

yesBtn.addEventListener('click', () => {
    // 1. Clear the card's current content
    const card = document.querySelector('.card');
    card.innerHTML = `
        <img src="images/our.jpeg" alt="Our Picture" class="our-photo">
        <h1 class="success-text">Lifetime Subscription of unlimited hugs and kisses!
        😑Don't you dare think about leaving me!! ❤️</h1>
    `;
    
    // 2. Optional: Style the new elements on the fly
    const successPhoto = card.querySelector('.our-photo');
    successPhoto.style.width = "50%";
    successPhoto.style.borderRadius = "15px";
    successPhoto.style.marginBottom = "20px";

    // 3. Trigger Celebration
    confetti({
        particleCount: 200,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#ff4d6d', '#ffffff', '#ffd700']
    });
});