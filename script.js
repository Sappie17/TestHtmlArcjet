// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

// Live Clock
function updateClock() {
  const clock = document.getElementById('clock');
  const now = new Date();
  clock.textContent = now.toLocaleTimeString();
}
setInterval(updateClock, 1000);
updateClock();

// Task List
const addTaskBtn = document.getElementById('addTask');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (!text) return;

  const li = document.createElement('li');
  li.innerHTML = `${text} <button>Delete</button>`;

  li.querySelector('button').addEventListener('click', () => {
    li.remove();
  });

  taskList.appendChild(li);
  taskInput.value = '';
});

// Counter
let count = 0;
const countEl = document.getElementById('count');

document.getElementById('increase').addEventListener('click', () => {
  count++;
  countEl.textContent = count;
});

document.getElementById('decrease').addEventListener('click', () => {
  count--;
  countEl.textContent = count;
});
