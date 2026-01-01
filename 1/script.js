/* ===============================
   FUNCIÓN GLOBAL (CLAVE)
================================ */
window.go = function(id){
    document.querySelectorAll("section")
        .forEach(s => s.classList.remove("active"));

    document.getElementById(id).classList.add("active");

    if (id !== "cancion") stopMusic();
};

/* ===============================
   MÚSICA (SEGURA)
================================ */
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
let playing = false;

function stopMusic(){
    if (playing && music) {
        music.pause();
        music.currentTime = 0;
        playing = false;
        if (musicBtn) musicBtn.textContent = "▶ Reproducir canción";
    }
}

if (musicBtn && music) {
    musicBtn.onclick = () => {
        if (!playing) {
            music.play().catch(()=>{});
            musicBtn.textContent = "⏸ Pausar canción";
        } else {
            music.pause();
            musicBtn.textContent = "▶ Reproducir canción";
        }
        playing = !playing;
    };
}

/* ===============================
   PASTEL
================================ */
const cake = document.getElementById("cake");
let up = false;

setInterval(() => {
    cake.style.transform = up ? "translateY(0)" : "translateY(-10px)";
    up = !up;
}, 1300);

/* ===============================
   FLAMA
================================ */
const flame = document.querySelector(".flame");
setInterval(() => {
    flame.style.transform =
        `scale(${1 + Math.random()*0.3})
         rotate(${Math.random()*6 - 3}deg)`;
}, 150);

/* ===============================
   FUEGOS ARTIFICIALES
================================ */
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resize(){
    canvas.width = innerWidth;
    canvas.height = innerHeight;
}
resize();
addEventListener("resize", resize);

let particles = [];

setInterval(() => {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height / 2;
    for(let i=0;i<30;i++){
        particles.push({
            x,y,
            dx:(Math.random()-0.5)*4,
            dy:(Math.random()-0.5)*4,
            life:60
        });
    }
},1200);

(function animate(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach((p,i)=>{
        p.x+=p.dx;
        p.y+=p.dy;
        p.life--;
        ctx.fillStyle="rgba(255,255,255,.8)";
        ctx.fillRect(p.x,p.y,2,2);
        if(p.life<=0) particles.splice(i,1);
    });
    requestAnimationFrame(animate);
})();
