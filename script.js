
<!-- script.js -->
const quotes = [
  'Un pequeño avance diario también es progreso.',
  'Haz primero lo importante, luego lo urgente.',
  'La constancia suele ganar donde la motivación falla.',
  'Hoy es un buen día para empezar algo útil.'
];

function updateClock() {
  const now = new Date();
  document.getElementById('clock').textContent = now.toLocaleTimeString();
}

function renderQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById('quote').textContent = quotes[random];
}

function saveTasks() {
  const tasks = [...document.querySelectorAll('#taskList li')].map(li => ({
    text: li.querySelector('span').textContent,
    done: li.classList.contains('done')
  }));
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask(text = '', done = false) {
  const input = document.getElementById('taskInput');
  const value = text || input.value.trim();
  if (!value) return;

  const li = document.createElement('li');
  if (done) li.classList.add('done');

  const span = document.createElement('span');
  span.textContent = value;
  span.onclick = () => {
    li.classList.toggle('done');
    saveTasks();
  };

  const removeBtn = document.createElement('button');
  removeBtn.textContent = '✕';
  removeBtn.onclick = () => {
    li.remove();
    saveTasks();
  };

  li.appendChild(span);
  li.appendChild(removeBtn);
  document.getElementById('taskList').appendChild(li);

  input.value = '';
  saveTasks();
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem('tasks') || '[]');
  saved.forEach(task => addTask(task.text, task.done));
}

setInterval(updateClock, 1000);
updateClock();
renderQuote();
loadTasks();
