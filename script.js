const usernameField = document.getElementById('username');
const passwordField = document.getElementById('password');
const loginBtn = document.getElementById('login-btn');
const loginMsg = document.getElementById('login-msg');
const loginScreen = document.getElementById('login-screen');
const notepadScreen = document.getElementById('notepad-screen');
const logoutBtn = document.getElementById('logout-btn');
const newNoteBtn = document.getElementById('new-note-btn');
const noteEditor = document.getElementById('note-editor');
const noteTitle = document.getElementById('note-title');
const noteContent = document.getElementById('note-content');
const saveNoteBtn = document.getElementById('save-note-btn');
const notesList = document.getElementById('notes-list');
const searchField = document.getElementById('search');

let notes = [];

function renderNotes(filter = '') {
  notesList.innerHTML = '';
  notes
    .filter(note => note.title.toLowerCase().includes(filter.toLowerCase()))
    .forEach((note, index) => {
      const card = document.createElement('div');
      card.className = 'note-card';
      card.innerHTML = `
        <h3>${note.title}</h3>
        <p>${note.content}</p>
        <button onclick="deleteNote(${index})">Delete</button>
      `;
      notesList.appendChild(card);
    });
}

function deleteNote(index) {
  notes.splice(index, 1);
  renderNotes(searchField.value);
}

loginBtn.addEventListener('click', () => {
  const user = usernameField.value.trim();
  const pass = passwordField.value.trim();
  if (user === 'sameerg' && pass === 'hellog') {
    loginScreen.classList.add('hidden');
    notepadScreen.classList.remove('hidden');
    fetch('/api/notes').then(res => res.json()).then(data => {
      notes = data;
      renderNotes();
    });
  } else {
    loginMsg.textContent = 'Invalid credentials';
  }
});

logoutBtn.addEventListener('click', () => {
  loginScreen.classList.remove('hidden');
  notepadScreen.classList.add('hidden');
});

newNoteBtn.addEventListener('click', () => {
  noteEditor.classList.toggle('hidden');
});

saveNoteBtn.addEventListener('click', () => {
  const title = noteTitle.value.trim();
  const content = noteContent.value.trim();
  if (title && content) {
    const newNote = { title, content };
    fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newNote)
    }).then(res => res.json()).then(() => {
      notes.push(newNote);
      noteTitle.value = '';
      noteContent.value = '';
      noteEditor.classList.add('hidden');
      renderNotes(searchField.value);
    });
  }
});

searchField.addEventListener('input', () => {
  renderNotes(searchField.value);
});
