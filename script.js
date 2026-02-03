function openDoor() {
    document.getElementById("doorLeft").style.transform = "translateX(-100%)";
    document.getElementById("doorRight").style.transform = "translateX(100%)";

    setTimeout(() => {
        document.querySelector(".questionBox").style.display = "none";
        document.getElementById("birthdayScene").classList.remove("hidden");
        startFireworks();
    }, 2000);
}

function notBillo() {
    alert("Oops! This surprise is only for Billo 😜");
}

/* Simple Fireworks */
function startFireworks() {
    const canvas = document.getElementById("fireworks");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    function createFirework() {
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height / 2;

        for (let i = 0; i < 50; i++) {
            particles.push({
                x: x,
                y: y,
                dx: (Math.random() - 0.5) * 6,
                dy: (Math.random() - 0.5) * 6,
                life: 100
            });
        }
    }

    function draw() {
        ctx.fillStyle = "rgba(0,0,0,0.2)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, index) => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = "hsl(" + Math.random() * 360 + ",100%,50%)";
            ctx.fill();

            p.x += p.dx;
            p.y += p.dy;
            p.life--;

            if (p.life <= 0) particles.splice(index, 1);
        });

        requestAnimationFrame(draw);
    }

    setInterval(createFirework, 700);
    draw();
}
