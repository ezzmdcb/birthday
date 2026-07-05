let senderName = "";


let userName="";

function startBirthday(){

    userName =
    document.getElementById("userName").value.trim();

    senderName =
    document.getElementById("senderName").value.trim();

    let birthValue =
    document.getElementById("birthDate").value;

    if(
        userName === "" ||
        senderName === "" ||
        birthValue === ""
    ){
        alert("Please fill all fields.");
        return;
    }

    document.getElementById("senderCard").innerHTML =
    ` ${senderName} 🌷`;

    // rest of your code...


 

if(userName==="" || birthValue===""){
alert("Please fill all fields.");
return;
}

document.getElementById("setup").style.display="none";
document.getElementById("mainContent").style.display="block";

window.scrollTo(0,0);

setTimeout(() => {
    window.scrollTo(0,0);
}, 100);

let birth=new Date(birthValue);
generateLetter();
showZodiac(birth);
startCountdown(birth);




let now=new Date();

let diff=now-birth;

document.getElementById("age").textContent=
Math.floor(diff/(1000*60*60*24*365.25));

document.getElementById("days").textContent=
Math.floor(diff/86400000).toLocaleString();

document.getElementById("hours").textContent=
Math.floor(diff/3600000).toLocaleString();

document.getElementById("months").textContent=
Math.floor(diff/(1000*60*60*24*30.4)).toLocaleString();

let title="🎉 HAPPY BIRTHDAY " + userName.toUpperCase() + " 🎉";

let i=0;

(function type(){
if(i<title.length){
document.getElementById("typing").innerHTML+=title.charAt(i);
i++;
setTimeout(type,90);
}
})();

document.getElementById("subtitleText").innerHTML=
"Today is your day, " + userName +
". Celebrate your journey, your achievements, and the amazing adventures ahead. 🎂✨";

let year=birth.getFullYear();

document.getElementById("timeline").innerHTML=`
<div class="item glass">🎂 ${year} - ${userName} enters the world.</div>
<div class="item glass">🎒 Childhood full of memories and learning.</div>
<div class="item glass">🏆 New achievements every year.</div>
<div class="item glass">🚀 The future is waiting for you.</div>
`;

document.getElementById("footerText").innerHTML=
"👑 Happy Birthday " + userName +
" 👑<br>May this year be your best one yet! 🎊";
}

function wish(){
document.getElementById("wish").style.display="block";
document.getElementById("wish").innerHTML=
"✨ Wish Locked Successfully, " + userName + "! ✨";
}

/* Balloons */

const balloonContainer=document.createElement("div");

balloonContainer.style.position="fixed";
balloonContainer.style.inset="0";
balloonContainer.style.zIndex="-1";
balloonContainer.style.overflow="hidden";

document.body.appendChild(balloonContainer);

for(let i=0;i<40;i++){

let balloon=document.createElement("div");

balloon.className="balloon";
balloon.innerHTML="🎈";

balloon.style.left=Math.random()*100+"vw";
balloon.style.animationDuration=(10+Math.random()*12)+"s";
balloon.style.animationDelay=Math.random()*10+"s";
balloon.style.fontSize=(30+Math.random()*40)+"px";

balloonContainer.appendChild(balloon);
}

/* Fireworks */

const c=document.getElementById("fireworks");
const x=c.getContext("2d");

function resize(){
c.width=innerWidth;
c.height=innerHeight;
}

resize();

addEventListener("resize",resize);

let particles=[];

function burst(){

let px=Math.random()*c.width;
let py=Math.random()*c.height*.6;

for(let i=0;i<60;i++){

particles.push({
x:px,
y:py,
vx:(Math.random()-.5)*6,
vy:(Math.random()-.5)*6,
l:80
});
}
}

setInterval(burst,1200);

(function anim(){

x.clearRect(0,0,c.width,c.height);

particles.forEach((p,n)=>{

p.x+=p.vx;
p.y+=p.vy;
p.l--;

x.beginPath();
x.arc(p.x,p.y,2,0,6.28);
x.fillStyle="rgba(255,255,255,.8)";
x.fill();

if(p.l<=0){
particles.splice(n,1);
}

});

requestAnimationFrame(anim);

})();








function showZodiac(date){

    let day = date.getDate();
    let month = date.getMonth() + 1;

    let sign = "";
    let description = "";

    if((month==1 && day>=20)||(month==2 && day<=18)){
        sign="♒ Aquarius";
        description="Creative, independent and innovative.";
    }
    else if((month==2 && day>=19)||(month==3 && day<=20)){
        sign="♓ Pisces";
        description="Kind, imaginative and compassionate.";
    }
    else if((month==3 && day>=21)||(month==4 && day<=19)){
        sign="♈ Aries";
        description="Confident, energetic and brave.";
    }
    else if((month==4 && day>=20)||(month==5 && day<=20)){
        sign="♉ Taurus";
        description="Reliable, patient and determined.";
    }
    else if((month==5 && day>=21)||(month==6 && day<=20)){
        sign="♊ Gemini";
        description="Curious, adaptable and social.";
    }
    else if((month==6 && day>=21)||(month==7 && day<=22)){
        sign="♋ Cancer";
        description="Loyal, emotional and caring.";
    }
    else if((month==7 && day>=23)||(month==8 && day<=22)){
        sign="♌ Leo";
        description="Bold, generous and charismatic.";
    }
    else if((month==8 && day>=23)||(month==9 && day<=22)){
        sign="♍ Virgo";
        description="Practical, analytical and hardworking.";
    }
    else if((month==9 && day>=23)||(month==10 && day<=22)){
        sign="♎ Libra";
        description="Balanced, charming and fair.";
    }
    else if((month==10 && day>=23)||(month==11 && day<=21)){
        sign="♏ Scorpio";
        description="Passionate, determined and powerful.";
    }
    else if((month==11 && day>=22)||(month==12 && day<=21)){
        sign="♐ Sagittarius";
        description="Optimistic, adventurous and honest.";
    }
    else{
        sign="♑ Capricorn";
        description="Ambitious, disciplined and responsible.";
    }

    document.getElementById("zodiac").textContent = sign;
    document.getElementById("zodiacText").textContent = description;
}










function generateLetter(){

    document.getElementById("birthdayLetter").innerHTML = `
    <h3>Dear ${userName}, 🎉</h3>

    <br>

    Today is a very special day because it celebrates you.

    Every year is another chapter of your story, filled with memories,
    challenges, victories, lessons, and dreams.

    <br><br>

    Take a moment to appreciate how far you've come and how much you've grown.

    The future is full of opportunities waiting for you, and this new year
    of your life is another chance to achieve your goals and create unforgettable memories.

    <br><br>

    May your days be filled with happiness, success, health, and endless inspiration.

    <br><br>

    Keep dreaming big. Keep believing in yourself.

    <br><br>

    Happy Birthday, ${userName}! 🎂✨

    <br><br>

    ❤️ With love,<br>
${senderName}
    `;
}













function startCountdown(birth){

    function update(){

        let now = new Date();

        let nextBirthday = new Date(
            now.getFullYear(),
            birth.getMonth(),
            birth.getDate()
        );

        if(nextBirthday < now){
            nextBirthday.setFullYear(now.getFullYear()+1);
        }

        let diff = nextBirthday - now;

        let days = Math.floor(diff / (1000*60*60*24));
        let hours = Math.floor((diff / (1000*60*60)) % 24);
        let minutes = Math.floor((diff / (1000*60)) % 60);
        let seconds = Math.floor((diff / 1000) % 60);

        document.getElementById("countDays").textContent = days;
        document.getElementById("countHours").textContent = hours;
        document.getElementById("countMinutes").textContent = minutes;
        document.getElementById("countSeconds").textContent = seconds;
    }

    update();

    setInterval(update,1000);
}









let candlesBlown = 0;

function blow(candle){

    const flame = candle.querySelector(".flame");

    if(flame){

        flame.remove();

        candlesBlown++;

        if(candlesBlown === 5){

            document.getElementById("wish").style.display = "block";

            document.getElementById("wish").innerHTML =
            `🎉 Happy Birthday ${userName}! Your wish has been sent to the stars ✨`;

            for(let i=0;i<6;i++){
                burst();
            }
        }
    }
}
