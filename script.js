// ===============================
// ELEMENT
// ===============================

const usernameInput = document.getElementById("username");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");

const outputUsername = document.getElementById("outputUsername");
const outputPassword = document.getElementById("outputPassword");
const status = document.getElementById("status");

// ===============================
// DATA PASSWORD
// ===============================

const kata = [

    "Mawar","Melati","Anggrek","Harimau",
    "Pelangi","Gunung","Samudra","Bambu",
    "Kelapa","Mangga","Durian","Elang",
    "Merpati","Langit","Senja","Hujan",
    "Kucing","Jati",

    "Bulan","Bintang","Surya","Awan",
    "Petir","Api","Badai","Laut",
    "Pantai","Pasir","Ombak","Karang",
    "Hutan","Pohon","Daun","Bunga",
    "Cahaya","Bayangan","Galaxy","Meteor",
    "Orbit",

    "Naga","Phoenix","Ksatria","Raja",
    "Putri","Emas","Perak","Kristal",
    "Batu","Permata",

    "Serigala","Singa","Macan","Beruang",
    "Rusa","Kelinci","Burung","Rajawali",

    "Robot","Cyber","Pixel","Neon",
    "Shadow","Turbo","Alpha","Omega",

    "Dragon","Storm","Flash","Legend",
    "Hero","Dark","Light","Fire",
    "Ice","Nova","Star","Moon",
    "Wolf","Tiger","Hunter",
    "King","Queen"

];

function getRandomItem(arr){
    return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomNumber(){
    return Math.floor(Math.random() * 90) + 10;
}// ===============================
// GENERATE PASSWORD
// ===============================

function generatePassword(){

    const username = usernameInput.value.trim();

    if(username === ""){

        outputUsername.value = "";
        outputPassword.value = "";

        status.textContent = "Masukkan username terlebih dahulu.";
        status.style.color = "#ff7777";

        return;

    }

const password = (getRandomNumber() + getRandomItem(kata)).toLowerCase();

    outputUsername.value = username;
    outputPassword.value = password;

    outputUsername.classList.remove("outputShow");
    outputPassword.classList.remove("outputShow");

    void outputUsername.offsetWidth;

    outputUsername.classList.add("outputShow");
    outputPassword.classList.add("outputShow");

    status.textContent = "Password berhasil dibuat.";
    status.style.color = "#ffd166";

}// ===============================
// COPY OUTPUT
// ===============================

async function copyOutput(){

    if(outputUsername.value === ""){

        status.textContent = "Belum ada hasil.";
        status.style.color = "#ff7777";

        return;

    }

    const hasil =
`USERNAME : ${outputUsername.value}
PASSWORD : ${outputPassword.value}

Download aplikasi minitoto dan klaim FREECHIP sekarang juga : 
https://gesya.me/kontakmntt

Clear cache browser untuk optimalisasi bermain`;

    try{

        await navigator.clipboard.writeText(hasil);

        status.textContent = "✔ Berhasil disalin.";
        status.style.color = "#66ff99";

        copyBtn.textContent = "✔ BERHASIL DISALIN";

        setTimeout(()=>{

            copyBtn.textContent = "Salin Semua Output";

        },1500);

    }catch(err){

        status.textContent = "Gagal menyalin.";
        status.style.color = "#ff7777";

    }

}

// ===============================
// BUTTON EVENT
// ===============================

generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", copyOutput);

// ===============================
// ENTER
// ===============================

usernameInput.addEventListener("keydown",(e)=>{

    if(e.key === "Enter"){

        e.preventDefault();

        generatePassword();

    }

});// ===============================
// PARTICLE BACKGROUND
// ===============================

const particles = document.getElementById("particles");

if(particles){

    for(let i = 0; i < 40; i++){

        const p = document.createElement("span");

        p.className = "particle";

        p.style.left = Math.random() * 100 + "%";
        p.style.top = Math.random() * 100 + "%";

        p.style.width = (2 + Math.random() * 4) + "px";
        p.style.height = p.style.width;

        p.style.animationDelay = (Math.random() * 10) + "s";
        p.style.animationDuration = (8 + Math.random() * 8) + "s";

        particles.appendChild(p);

    }

}


// ===============================
// STAR BACKGROUND
// ===============================

const background = document.querySelector(".background");

if(background){

    for(let i = 0; i < 100; i++){

        const star = document.createElement("div");

        star.className = "star";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDelay = (Math.random() * 4) + "s";
        star.style.animationDuration = (2 + Math.random() * 3) + "s";

        background.appendChild(star);

    }

}


// ===============================
// FLASH EFFECT
// ===============================

const flash = document.getElementById("flash");

function flashEffect(){

    if(!flash) return;

    flash.animate(

        [
            { opacity:0 },
            { opacity:.6 },
            { opacity:0 }
        ],

        {
            duration:300
        }

    );

}// ===============================
// MOUSE PARALLAX
// ===============================

if(background){

    document.addEventListener("mousemove",(e)=>{

        const x = (window.innerWidth / 2 - e.clientX) / 60;
        const y = (window.innerHeight / 2 - e.clientY) / 60;

        background.style.transform =
            `translate(${x}px, ${y}px)`;

    });

}


// ===============================
// BUTTON ANIMATION
// ===============================

generateBtn.addEventListener("click",()=>{

    generateBtn.style.transform = "scale(.95)";

    flashEffect();

    setTimeout(()=>{

        generateBtn.style.transform = "scale(1)";

    },120);

});


// ===============================
// AUTO FOCUS
// ===============================

window.addEventListener("load",()=>{

    usernameInput.focus();

});


// ===============================
// READY
// ===============================

console.log("✅ ARAP Generator Loaded");
document.addEventListener("keydown", function(e){

    if(e.key === "Enter"){

        document.body.classList.add("enter-effect");


        setTimeout(()=>{
            document.body.classList.remove("enter-effect");
        },500);

    }

});document.addEventListener("keydown", function(e){

    if(e.key === "Enter"){

        const text = document.querySelector("h1");

        text.classList.add("text-enter");


        setTimeout(()=>{
            text.classList.remove("text-enter");
        },500);

    }

});