
// ===================================
// HAPPY NEW YEAR 2027
// ===================================


// 1. LIVE COUNTDOWN

const newYear = new Date("January 1, 2027 00:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const difference = newYear - now;

    if (difference <= 0) {
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        document.querySelector(".subtitle").textContent =
            "Welcome to 2027! May your year be filled with happiness and success! ❤️";

        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);



// 2. RANDOM NEW YEAR WISHES

const wishes = [
    "May 2027 fill your life with endless happiness, love and success! ❤️",
    "New year, new dreams, new hopes and new beginnings. Happy New Year! ✨",
    "May every day of 2027 bring you a reason to smile. 😊",
    "Wishing you 365 days of happiness, peace and prosperity! 🌸",
    "May your hard work turn into success and your dreams into reality! 🌟",
    "Leave behind your worries and welcome a beautiful new beginning! 🎉",
    "May your family always be blessed with love and good health! ❤️",
    "Believe in yourself. Your best chapter is waiting for you! 💫",
    "May 2027 bring new opportunities and wonderful surprises! 🎁",
    "Let your smile shine brighter than the fireworks this year! 🎆",
    "May your journey be filled with courage, confidence and success! 🌹",
    "Wishing everyone a year full of kindness and unforgettable memories! 💖",
    "May peace fill your heart and happiness fill your home! 🏡",
    "Make every moment count. Your new chapter starts now! ✨",
    "May your friendships grow stronger and your love grow deeper! 💕",
    "This year, choose happiness, spread kindness and believe in magic! 🌈",
    "May all your silent prayers turn into beautiful blessings! 🙏",
    "A fresh start, a positive mind and a beautiful future await you! 🌻",
    "May 2027 be your year of achievements and wonderful memories! 🏆",
    "Wishing you strength to overcome challenges and courage to chase dreams! 💪",
    "May your days be bright and your nights peaceful! 🌙",
    "More laughter, more love and more beautiful moments this year! 🥰",
    "May every setback become a stepping stone to success! 🚀",
    "Sending love, happiness and warm wishes to everyone! ❤️",
    "May your life sparkle with countless reasons to celebrate! 🥳",
    "Dream big, work hard and make 2027 unforgettable! 🌟",
    "May good health, wealth and happiness follow you everywhere! 🍀",
    "May this year bring beautiful beginnings and wonderful endings! 🌷",
    "Stay positive, stay grateful and keep moving forward! 💫",
    "Happy New Year 2027! May this year be your most beautiful one yet! 🎊"
];

let remainingWishes = [...wishes];

const wishBtn = document.getElementById("wishBtn");

wishBtn.addEventListener("click", function () {

    if (remainingWishes.length === 0) {
        remainingWishes = [...wishes];
    }

    const randomIndex = Math.floor(
        Math.random() * remainingWishes.length
    );

    const selectedWish = remainingWishes.splice(randomIndex, 1)[0];

    const message = document.getElementById("wishMessage");

    message.style.opacity = "0";

    setTimeout(() => {
        message.textContent = selectedWish;
        message.style.opacity = "1";
    }, 200);

    wishBtn.textContent = "💖 Get Another Wish";

});



// 3. FIREWORKS ANIMATION

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


class Particle {

    constructor(x, y, color) {

        this.x = x;
        this.y = y;

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;

        this.alpha = 1;
        this.color = color;
        this.size = Math.random() * 3 + 1;

    }

    update() {

        this.x += this.vx;
        this.y += this.vy;

        this.vy += 0.04;
        this.alpha -= 0.015;

    }

    draw() {

        ctx.globalAlpha = Math.max(0, this.alpha);

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = this.color;
        ctx.fill();

        ctx.globalAlpha = 1;

    }

}


function createFirework(x, y) {

    const colors = [
        "#DC143C",
        "#FF8FA3",
        "#FFFFFF",
        "#FF4D6D",
        "#FFD700"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 55; i++) {

        particles.push(
            new Particle(x, y, color)
        );

    }

}


function animateFireworks() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {

        particle.update();
        particle.draw();

        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }

    });

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


// 4. AUTOMATIC FIREWORKS

setInterval(() => {

    const x = Math.random() * canvas.width;
    const y = Math.random() * (canvas.height * 0.6);

    createFirework(x, y);

}, 1200);

/* WHATSAPP SHARE */

const whatsappBtn = document.getElementById("whatsappBtn");

whatsappBtn.addEventListener("click", function () {

    const wish = document.getElementById("wishMessage").textContent;

    if (!wish.trim()) {
        alert("Please generate a New Year wish first! ❤️");
        return;
    }

    const message = encodeURIComponent(
        "🎉 Happy New Year 2027! 🎆\n\n" +
        wish +
        "\n\nVisit: https://kanimozhipractical.github.io/NewYear2027/"
    );

    window.open(
        "https://api.whatsapp.com/send?text=" + message,
        "_blank"
    );

});


// COPY NEW YEAR WISH

const copyBtn = document.getElementById("copyBtn");

if (copyBtn) {

    copyBtn.addEventListener("click", async function () {

        const wish = document.getElementById("wishMessage").textContent.trim();

        const status = document.getElementById("copyStatus");

        if (!wish) {
            status.textContent = "Please generate a wish first! ❤️";
            return;
        }

        try {

            await navigator.clipboard.writeText(wish);

            status.textContent = "✅ Wish copied successfully!";

        } catch (error) {

            status.textContent = "Copy failed. Please try again.";

        }

    });

}

// DOWNLOAD ANIMATED GREETING CARD
const downloadCardBtn = document.getElementById("downloadCardBtn");

if (downloadCardBtn) {
    downloadCardBtn.addEventListener("click", function () {

        const gifUrl = "images/new-year-2027.gif.gif";

        const link = document.createElement("a");
        link.href = gifUrl;
        link.download = "Happy-New-Year-2027.gif";

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        const status = document.getElementById("downloadStatus");

        if (status) {
            status.textContent =
                "🎉 Your Animated New Year Greeting is downloading!";
        }
    });
}
