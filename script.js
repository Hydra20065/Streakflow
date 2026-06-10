let habits = JSON.parse(localStorage.getItem("habits")) || [

  {
    name:"Morning Workout",
    icon:"💪",
    streak:7,
    completed:false
  },

  {
    name:"Read 20 Pages",
    icon:"📚",
    streak:5,
    completed:false
  },

  {
    name:"Drink Water",
    icon:"💧",
    streak:4,
    completed:false
  }

];

const quotes = [

  {
    text:"Success is the sum of small efforts repeated daily.",
    author:"Robert Collier"
  },

  {
    text:"Discipline is choosing between what you want now and what you want most.",
    author:"Abraham Lincoln"
  },

  {
    text:"We are what we repeatedly do. Excellence is a habit.",
    author:"Aristotle"
  },

  {
    text:"Your future is created by what you do today.",
    author:"Robert Kiyosaki"
  },

  {
    text:"Small daily improvements lead to stunning results.",
    author:"Robin Sharma"
  },

  {
    text:"Do something today that your future self will thank you for.",
    author:"Sean Patrick Flanery"
  },

  {
    text:"Motivation gets you started. Discipline keeps you going.",
    author:"Jim Ryun"
  },

  {
    text:"The pain of discipline is far less than the pain of regret.",
    author:"Sarah Bombell"
  },

  {
    text:"Consistency is more important than perfection.",
    author:"Anonymous"
  },

  {
    text:"Dream big. Start small. Act now.",
    author:"Robin Sharma"
  }

];

/* SAVE DATA */

function saveData(){

  localStorage.setItem(
    "habits",
    JSON.stringify(habits)
  );
}

/* RENDER HABITS */

function renderHabits(){

  const habitList =
  document.getElementById("habitList");

  habitList.innerHTML = "";

  let completed = 0;
  let bestStreak = 0;

  habits.forEach((habit,index)=>{

    if(habit.completed){
      completed++;
    }

    if(habit.streak > bestStreak){
      bestStreak = habit.streak;
    }

    const div =
    document.createElement("div");

    div.className = "habit";

    div.innerHTML = `

      <div class="habit-left">

        <div class="icon">
          ${habit.icon}
        </div>

        <div class="habit-info">

          <h3>${habit.name}</h3>

          <p>
            daily • best: ${habit.streak} days
          </p>

        </div>

      </div>

      <div class="habit-right">

        <div class="streak">
          🔥 ${habit.streak}
        </div>

        <button
          class="complete-btn ${habit.completed ? 'completed' : ''}"
          onclick="completeHabit(${index})">
        </button>

        <button
          class="delete-btn"
          onclick="deleteHabit(${index})">
          ×
        </button>

      </div>

    `;

    habitList.appendChild(div);

  });

  document.getElementById("todayStats").innerText =
  `${completed}/${habits.length}`;

  let percent =
  habits.length === 0
  ? 0
  : Math.round((completed/habits.length)*100);

  document.getElementById("percentage").innerText =
  `${percent}% complete`;

  document.getElementById("bestStreak").innerText =
  `${bestStreak} 🔥`;

  document.getElementById("totalHabits").innerText =
  habits.length;

  saveData();
}

/* COMPLETE HABIT */

function completeHabit(index){

  habits[index].completed =
  !habits[index].completed;

  if(habits[index].completed){

    habits[index].streak++;

  }else{

    habits[index].streak--;
  }

  renderHabits();
}

/* DELETE HABIT */

function deleteHabit(index){

  habits.splice(index,1);

  renderHabits();
}

/* OPEN MODAL */

function openModal(){

  document.getElementById("modal").style.display =
  "flex";
}

/* CLOSE MODAL */

window.onclick = function(e){

  const modal =
  document.getElementById("modal");

  if(e.target === modal){

    modal.style.display = "none";
  }
}

/* ADD HABIT */

function addHabit(){

  const input =
  document.getElementById("habitInput");

  const name =
  input.value.trim();

  if(name === ""){

    alert("Please enter a habit");

    return;
  }

  let icon = "⭐";

  const lowerName = name.toLowerCase();

  // AUTO ICON DETECTION

  if(
    lowerName.includes("read") ||
    lowerName.includes("book") ||
    lowerName.includes("study")
  ){
    icon = "📚";
  }

  else if(
    lowerName.includes("gym") ||
    lowerName.includes("workout") ||
    lowerName.includes("exercise") ||
    lowerName.includes("fitness")
  ){
    icon = "💪";
  }

  else if(
    lowerName.includes("water") ||
    lowerName.includes("drink")
  ){
    icon = "💧";
  }

  else if(
    lowerName.includes("run") ||
    lowerName.includes("jog")
  ){
    icon = "🏃";
  }

  else if(
    lowerName.includes("code") ||
    lowerName.includes("program")
  ){
    icon = "💻";
  }

  else if(
    lowerName.includes("music") ||
    lowerName.includes("song")
  ){
    icon = "🎵";
  }

  else if(
    lowerName.includes("sleep")
  ){
    icon = "😴";
  }

  else if(
    lowerName.includes("meditate") ||
    lowerName.includes("yoga")
  ){
    icon = "🧘";
  }

  else if(
    lowerName.includes("eat") ||
    lowerName.includes("diet")
  ){
    icon = "🥗";
  }

  else if(
    lowerName.includes("money") ||
    lowerName.includes("save")
  ){
    icon = "💰";
  }

  habits.push({

    name:name,
    icon:icon,
    streak:0,
    completed:false

  });

  input.value = "";

  document.getElementById("modal").style.display =
  "none";

  renderHabits();
}

/* MOTIVATION DROPDOWN */

function toggleQuotes(){

  const dropdown =
  document.getElementById("quotesDropdown");

  const container =
  document.getElementById("quotesContainer");

  if(dropdown.style.display === "block"){

    dropdown.style.display = "none";

  }else{

    dropdown.style.display = "block";

    container.innerHTML = "";

    quotes.forEach((quote)=>{

      const div =
      document.createElement("div");

      div.className = "quote-card";

      div.innerHTML = `

        <div class="quote-text">
          "${quote.text}"
        </div>

        <div class="quote-author">
          — ${quote.author}
        </div>

      `;

      container.appendChild(div);

    });

  }
}

/* DATE */

const today = new Date();

const options = {

  weekday:'long',
  month:'long',
  day:'numeric'
};

document.getElementById("date").innerText =
today.toLocaleDateString('en-US',options);

/* INITIAL RENDER */

renderHabits();