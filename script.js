// ---------- USER NAME ----------
let userName = localStorage.getItem("userName");

if (!userName) {
  userName = prompt("Enter your name:");
  localStorage.setItem("userName", userName);
}

document.getElementById("greeting").textContent = `Hello ${userName}`;

// ---------- BUTTON ----------
const createBtn = document.getElementById("createBtn");
const calendar = document.getElementById("calendar");

createBtn.addEventListener("click", () => {
  calendar.classList.remove("hidden");
  createCalendar();
  createBtn.style.display = "none";
});

// ---------- CONFIG ----------
const YEAR = 2026;
const START_DATE = new Date(YEAR, 0, 1);
const TOTAL_DAYS = 365;

// 🔵 ONLY BLUE SHADES FOR DAY CARDS
const DAY_PASTELS = [
  "#EFF6FF",
  "#DBEAFE",
  "#BFDBFE",
  "#93C5FD",
  "#E0F2FE",
  "#F0F9FF"
];

// 🔵 BLUE SHADES FOR TASKS
const TASK_COLORS = [
  "#DBEAFE",
  "#BFDBFE",
  "#93C5FD",
  "#60A5FA",
  "#E0F2FE"
];

// ---------- HELPERS ----------
function formatDate(date) {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function dateKey(date) {
  return date.toISOString().split("T")[0];
}

// ---------- CREATE CALENDAR ----------
function createCalendar() {
  if (calendar.children.length > 0) return;

  const todayKeyStr = dateKey(new Date());

  for (let i = 0; i < TOTAL_DAYS; i++) {
    const date = new Date(START_DATE);
    date.setDate(START_DATE.getDate() + i);
    const key = dateKey(date);

    const card = document.createElement("div");
    card.className = "day-card";
    card.style.backgroundColor = DAY_PASTELS[i % DAY_PASTELS.length];

    // ⭐ Highlight TODAY
    if (key === todayKeyStr) {
      card.style.outline = "3px solid #2563EB";
      card.style.boxShadow = "0 0 20px rgba(37,99,235,0.5)";
    }

    const dateDiv = document.createElement("div");
    dateDiv.className = "date";
    dateDiv.textContent = formatDate(date);

    const tasksContainer = document.createElement("div");

    const addBtn = document.createElement("button");
    addBtn.textContent = "+ Add task";
    addBtn.className = "add-task-btn";
    addBtn.onclick = () => addTask(tasksContainer, key);

    card.appendChild(dateDiv);
    card.appendChild(tasksContainer);
    card.appendChild(addBtn);
    calendar.appendChild(card);

    // Load saved tasks
    const saved =
      JSON.parse(localStorage.getItem(`${userName}-${key}-tasks`)) || [];

    saved.forEach(t =>
      addTask(tasksContainer, key, t.text, t.done, t.color)
    );
  }
}

// ---------- ADD TASK ----------
function addTask(container, key, text = "", done = false, color = "") {
  const taskDiv = document.createElement("div");
  taskDiv.className = "task";
  if (color) taskDiv.style.backgroundColor = color;

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = done;

  const input = document.createElement("input");
  input.type = "text";
  input.placeholder = "Enter task";
  input.value = text;

  const delBtn = document.createElement("button");
  delBtn.textContent = "✕";
  delBtn.className = "delete-task";
  delBtn.onclick = () => {
    taskDiv.remove();
    saveTasks();
  };

  const palette = document.createElement("div");
  palette.className = "palette";

  TASK_COLORS.forEach(c => {
    const dot = document.createElement("span");
    dot.className = "color-dot";
    dot.style.backgroundColor = c;
    dot.onclick = () => {
      taskDiv.style.backgroundColor = c;
      saveTasks();
    };
    palette.appendChild(dot);
  });

  checkbox.onchange = saveTasks;
  input.oninput = saveTasks;

  taskDiv.appendChild(checkbox);
  taskDiv.appendChild(input);
  taskDiv.appendChild(delBtn);
  taskDiv.appendChild(palette);
  container.appendChild(taskDiv);

  saveTasks();

  function saveTasks() {
    const tasks = [];
    container.querySelectorAll(".task").forEach(t => {
      tasks.push({
        text: t.querySelector("input[type=text]").value,
        done: t.querySelector("input[type=checkbox]").checked,
        color: t.style.backgroundColor
      });
    });
    localStorage.setItem(`${userName}-${key}-tasks`, JSON.stringify(tasks));
  }
}
