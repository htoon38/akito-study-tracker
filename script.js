/* =========================
   STUDY TRACKER PRO
========================= */

let totalHours = 0;
let xp = 0;

/* History */
let historyData = [];

/* Heatmap */
let heatmapData = {};

/* Chart */
let studyChart;

/* =========================
   LIVE DATE & CLOCK
========================= */

function updateDateTime(){

  let now = new Date();

  let hour = now.getHours();

  let greeting = "Hello 👋";

  if(hour < 12){

    greeting = "Good Morning ☀️";

  }

  else if(hour < 18){

    greeting = "Good Afternoon 🌤";

  }

  else{

    greeting = "Good Evening 🌙";

  }

  document.getElementById("greeting")
  .innerHTML = greeting;

  document.getElementById("clock")
  .innerHTML =
  now.toLocaleTimeString();

  let options = {

    weekday:'long',
    year:'numeric',
    month:'long',
    day:'numeric'

  };

  document.getElementById("currentDate")
  .innerHTML =

  "📅 " +

  now.toLocaleDateString(
    'en-US',
    options
  );

}

/* =========================
   LOAD DATA
========================= */

window.onload = function(){

  updateDateTime();

  setInterval(
    updateDateTime,
    1000
  );

  totalHours =
  Number(
    localStorage.getItem("totalHours")
  ) || 0;

  xp =
  Number(
    localStorage.getItem("xp")
  ) || 0;

  historyData =
  JSON.parse(
    localStorage.getItem("historyData")
  ) || [];

  heatmapData =
  JSON.parse(
    localStorage.getItem("heatmapData")
  ) || {};

  let savedSubject =
  localStorage.getItem("subject");

  if(savedSubject){

    document.getElementById("studyText")
    .innerHTML =

    "Last Study : " +
    savedSubject +
    " 📚";

  }

  updateUI();

  showHistory();

  showHeatmap();

  loadChart();

  loadTheme();

  updateStreak();

  loadQuote();

}

/* =========================
   SAVE STUDY
========================= */

function saveStudy(){

  let subject =
  document.getElementById("subject")
  .value.trim();

  let hours =
  Number(
    document.getElementById("hours")
    .value
  );

  if(subject === "" || hours <= 0){

    alert(
      "Please enter subject and study hours"
    );

    return;

  }

  totalHours += hours;

  xp += hours * 10;

  localStorage.setItem(
    "totalHours",
    totalHours
  );

  localStorage.setItem(
    "xp",
    xp
  );

  localStorage.setItem(
    "subject",
    subject
  );

  let now = new Date();

  let time =
  now.toLocaleString();

  historyData.unshift({

    subject:subject,
    hours:hours,
    time:time

  });

  localStorage.setItem(
    "historyData",
    JSON.stringify(historyData)
  );

  let today =
  now.toISOString().split('T')[0];

  if(!heatmapData[today]){

    heatmapData[today] = 0;

  }

  heatmapData[today] += hours;

  localStorage.setItem(
    "heatmapData",
    JSON.stringify(heatmapData)
  );

  document.getElementById("studyText")
  .innerHTML =

  "You studied " +
  subject +
  " for " +
  hours +
  " hours 🎉";

  updateUI();

  showHistory();

  showHeatmap();

  loadChart();

  updateStreak();

  confettiEffect();

  showAchievement();

  playSaveSound();

  document.getElementById("subject")
  .value = "";

  document.getElementById("hours")
  .value = "";

}

/* =========================
   SHOW HISTORY
========================= */

function showHistory(){

  let historyList =
  document.getElementById("historyList");

  historyList.innerHTML = "";

  if(historyData.length === 0){

    historyList.innerHTML =

    `
    <div class="history-item">

      <h3>No Study Yet 📖</h3>

      <p>
        Start studying and your history will appear here.
      </p>

    </div>
    `;

    return;

  }

  historyData.forEach((item,index)=>{

    historyList.innerHTML +=

    `
    <div class="history-item">

      <h3>${item.subject}</h3>

      <p>⏱ ${item.hours} Hours</p>

      <small>📅 ${item.time}</small>

      <button
      class="delete-btn"
      onclick="deleteHistory(${index})">

      Delete

      </button>

    </div>
    `;

  });

}

/* =========================
   DELETE HISTORY
========================= */

function deleteHistory(index){

  historyData.splice(index,1);

  localStorage.setItem(
    "historyData",
    JSON.stringify(historyData)
  );

  showHistory();

}

/* =========================
   UPDATE UI
========================= */

function updateUI(){

  document.getElementById("totalStudy")
  .innerHTML =
  totalHours + " Hours";

  document.getElementById("xp")
  .innerHTML =
  xp + " XP";

  document.getElementById("goalText")
  .innerHTML =
  totalHours + " / 5 Hours";

  let progress =
  (totalHours / 5) * 100;

  if(progress > 100){

    progress = 100;

  }

  document.getElementById("progress")
  .style.width =
  progress + "%";

  document.getElementById("percent")
  .innerHTML =
  Math.floor(progress) + "%";

  let level = "Beginner 🌱";

  if(totalHours >= 10){

    level = "Intermediate ⚡";

  }

  if(totalHours >= 30){

    level = "Advanced 🔥";

  }

  if(totalHours >= 50){

    level = "Master 👑";

  }

  if(totalHours >= 100){

    level = "Grand Master 🏆";

  }

  document.getElementById("level")
  .innerHTML = level;

}

/* =========================
   PERFECT CALENDAR FIX
========================= */

function showHeatmap(){

  let heatmap =
  document.getElementById("heatmap");

  if(!heatmap) return;

  heatmap.innerHTML = "";

  let now = new Date();

  let currentYear =
  now.getFullYear();

  let currentMonth =
  now.getMonth();

  let totalDays =
  new Date(
    currentYear,
    currentMonth + 1,
    0
  ).getDate();

  let firstDay =
  new Date(
    currentYear,
    currentMonth,
    1
  ).getDay();

  /* EMPTY BOX */

  for(let i = 0; i < firstDay; i++){

    let empty =
    document.createElement("div");

    empty.className =
    "empty-box";

    heatmap.appendChild(empty);

  }

  /* DAYS */

  for(let dayNumber = 1;
      dayNumber <= totalDays;
      dayNumber++){

    let day =
    document.createElement("div");

    day.className =
    "day-box";

    let date =
    new Date(
      currentYear,
      currentMonth,
      dayNumber
    );

    let key =
    date.toISOString().split('T')[0];

    let value =
    heatmapData[key] || 0;

    if(value >= 5){

      day.classList.add("level-3");

    }

    else if(value >= 3){

      day.classList.add("level-2");

    }

    else if(value >= 1){

      day.classList.add("level-1");

    }

    else{

      day.classList.add("level-0");

    }

    let today = new Date();

    if(
      dayNumber === today.getDate() &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear()
    ){

      day.classList.add("today");

    }

    day.innerHTML = dayNumber;

    day.title =
    dayNumber +
    " • " +
    value +
    " Hours Studied";

    heatmap.appendChild(day);

  }

}

/* =========================
   WEEKLY CHART
========================= */

function loadChart(){

  let ctx =
  document.getElementById("studyChart");

  if(!ctx) return;

  if(studyChart){

    studyChart.destroy();

  }

  let labels = [];
  let data = [];

  for(let i=6; i>=0; i--){

    let d = new Date();

    d.setDate(
      d.getDate() - i
    );

    let key =
    d.toISOString().split("T")[0];

    labels.push(

      d.toLocaleDateString(
        'en-US',
        { weekday:'short' }
      )

    );

    data.push(
      heatmapData[key] || 0
    );

  }

  studyChart = new Chart(ctx,{

    type:'bar',

    data:{

      labels:labels,

      datasets:[{

        label:'Study Hours',

        data:data,

        borderWidth:2,

        borderRadius:10,

        backgroundColor:[
          '#8b5cf6',
          '#7c3aed',
          '#06b6d4',
          '#22c55e',
          '#14b8a6',
          '#0ea5e9',
          '#6366f1'
        ]

      }]

    },

    options:{

      responsive:true,

      plugins:{

        legend:{

          labels:{
            color:'white'
          }

        }

      },

      scales:{

        y:{

          beginAtZero:true,

          ticks:{
            color:'white'
          },

          grid:{
            color:'rgba(255,255,255,0.1)'
          }

        },

        x:{

          ticks:{
            color:'white'
          },

          grid:{
            color:'rgba(255,255,255,0.05)'
          }

        }

      }

    }

  });

}

/* =========================
   STREAK SYSTEM
========================= */

function updateStreak(){

  let streak = 0;

  let today = new Date();

  for(let i = 0; i < 365; i++){

    let d = new Date();

    d.setDate(today.getDate() - i);

    let key =
    d.toISOString().split("T")[0];

    if(heatmapData[key]){

      streak++;

    }

    else{

      break;

    }

  }

  let streakText =
  document.getElementById("streak");

  if(streakText){

    streakText.innerHTML =
    streak + " Days";

  }

}

/* =========================
   THEME
========================= */

function toggleTheme(){

  document.body
  .classList
  .toggle("light-mode");

  if(
    document.body.classList.contains(
      "light-mode"
    )
  ){

    localStorage.setItem(
      "theme",
      "light"
    );

  }

  else{

    localStorage.setItem(
      "theme",
      "dark"
    );

  }

}

function loadTheme(){

  let theme =
  localStorage.getItem("theme");

  if(theme === "light"){

    document.body.classList.add(
      "light-mode"
    );

  }

}

/* =========================
   ENTER KEY SAVE
========================= */

document.addEventListener(
  "keydown",
  function(e){

    if(e.key === "Enter"){

      saveStudy();

    }

  }
);

/* =========================
   ACHIEVEMENT
========================= */

function showAchievement(){

  if(totalHours >= 100){

    alert(
      "🏆 Achievement Unlocked : Grand Master!"
    );

  }

  else if(totalHours >= 50){

    alert(
      "👑 Achievement Unlocked : Master!"
    );

  }

  else if(totalHours >= 30){

    alert(
      "🔥 Achievement Unlocked : Advanced!"
    );

  }

}

/* =========================
   SOUND
========================= */

function playSaveSound(){

  let audio =
  new Audio(
    "https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"
  );

  audio.volume = 0.3;

  audio.play();

}

/* =========================
   RESET DATA
========================= */

function resetData(){

  let confirmReset =
  confirm(
    "Are you sure you want to reset all data?"
  );

  if(confirmReset){

    localStorage.clear();

    totalHours = 0;

    xp = 0;

    historyData = [];

    heatmapData = {};

    document.getElementById("studyText")
    .innerHTML =
    "No Study Yet";

    updateUI();

    showHistory();

    showHeatmap();

    loadChart();

    updateStreak();

  }

}

/* =========================
   CONFETTI EFFECT
========================= */

function confettiEffect(){

  for(let i=0; i<30; i++){

    let confetti =
    document.createElement("div");

    confetti.style.position =
    "fixed";

    confetti.style.width =
    "10px";

    confetti.style.height =
    "10px";

    confetti.style.background =

    "hsl(" +

    Math.random()*360 +

    ",100%,50%)";

    confetti.style.left =

    Math.random() *

    window.innerWidth +

    "px";

    confetti.style.top =
    "-20px";

    confetti.style.borderRadius =
    "50%";

    confetti.style.zIndex =
    "9999";

    confetti.style.transition =
    "3s";

    document.body.appendChild(
      confetti
    );

    setTimeout(() => {

      confetti.style.top =
      window.innerHeight + "px";

      confetti.style.transform =
      "rotate(720deg)";

    },100);

    setTimeout(() => {

      confetti.remove();

    },3000);

  }

}

/* =========================
   DAILY QUOTES
========================= */

const quotes = [

  "Study hard today for a better tomorrow 🚀",

  "Small progress is still progress 🌱",

  "Never give up on your dreams 🔥",

  "Consistency beats motivation 💪",

  "Every day is a chance to improve ✨",

  "Success starts with discipline 🏆",

  "Your future self will thank you 📚"

];

function loadQuote(){

  let random = Math.floor(
    Math.random() * quotes.length
  );

  document.getElementById("quote")
  .innerHTML =
  quotes[random];

}