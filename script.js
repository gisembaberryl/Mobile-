let tasks = JSON.parse(localStorage.getItem('doit-tasks') || '[]');
let currentFilter = 'all';

function save() {
  localStorage.setItem('doit-tasks', JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();
  if (!text) return;
  tasks.unshift({ id: Date.now(), text, done: false });
  save();
  render();
  input.value = '';
  input.focus();
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
  save();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
  render();
}

function clearDone() {
  tasks = tasks.filter(t => !t.done);
  save();
  render();
}

function setFilter(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  render();
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function render() {
  const list = document.getElementById('taskList');
  const footer = document.getElementById('footer');
  document.getElementById('taskCount').textContent = `${tasks.length} task${tasks.length !== 1 ? 's' : ''}`;

  let visible = tasks;
  if (currentFilter === 'active') visible = tasks.filter(t => !t.done);
  if (currentFilter === 'done')   visible = tasks.filter(t => t.done);

  if (visible.length === 0) {
    const msg = { all: 'No tasks yet. Add one above.', active: 'Nothing left to do. Nice.', done: 'Nothing completed yet.' };
    list.innerHTML = `<div class="empty-state"><div class="empty-icon">◻</div><p>${msg[currentFilter]}</p></div>`;
  } else {
    list.innerHTML = visible.map(task => `
      <li class="task-item ${task.done ? 'done' : ''}">
        <div class="task-check ${task.done ? 'checked' : ''}" onclick="toggleTask(${task.id})"></div>
        <span class="task-text">${escapeHtml(task.text)}</span>
        <button class="task-delete" onclick="deleteTask(${task.id})">✕</button>
      </li>
    `).join('');
  }

  const activeCount = tasks.filter(t => !t.done).length;
  footer.style.display = tasks.length > 0 ? 'flex' : 'none';
  document.getElementById('leftCount').textContent = `${activeCount} remaining`;
}

document.getElementById('taskInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});

render();