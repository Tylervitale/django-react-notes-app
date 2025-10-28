import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './Login';
import Register from './Register';
import NoteDetail from './NoteDetail';

function App() {
  // State variables for managing notes, new note input, authentication token, view switching, and selected note
  const [notes, setNotes] = useState([]);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNote, setNewNote] = useState('');
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [view, setView] = useState('login'); // Can be 'login' or 'register'
  const [selectedNote, setSelectedNote] = useState(null);

  // useEffect hook to fetch notes from the API when the component mounts or the token changes
  useEffect(() => {
    // Only fetch notes if a token is present
    if (token) {
      fetch('http://localhost:8000/api/notes/', {
        headers: {
          'Authorization': `Bearer ${token}`, // Include the JWT in the Authorization header
        },
      })
        .then(response => {
          if (response.ok) {
            return response.json();
          }
          throw new Error('Something went wrong');
        })
        .then(data => setNotes(data))
        .catch(error => {
          console.error('Error fetching notes:', error);
          if (error.response && error.response.status === 401) {
            handleLogout();
          }
        });
    }
  }, [token]);

  const handleAddNote = () => {
    if (newNote.trim() === '' || newNoteTitle.trim() === '') return;

    fetch('http://localhost:8000/api/notes/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ title: newNoteTitle, content: newNote }),
    })
      .then(response => response.json())
      .then(data => {
        setNotes([...notes, data]);
        setNewNoteTitle('');
        setNewNote('');
      })
      .catch(error => console.error('Error adding note:', error));
  };

  const handleDeleteNote = (id) => {
    fetch(`http://localhost:8000/api/notes/${id}/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
      .then(() => {
        setNotes(notes.filter(note => note.id !== id));
      })
      .catch(error => console.error('Error deleting note:', error));
  };

  const handleLogout = () => {
    setToken(null);
    localStorage.removeItem('token');
  };

  const handleViewNote = (note) => {
    setSelectedNote(note);
  };

  const handleBackToList = () => {
    setSelectedNote(null);
  };

  if (selectedNote) {
    return <NoteDetail note={selectedNote} onBack={handleBackToList} />;
  }

  if (!token) {
    if (view === 'login') {
      return <Login setToken={setToken} onNavigateToRegister={() => setView('register')} />;
    } else {
      return <Register onNavigateToLogin={() => setView('login')} />;
    }
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Notes</h1>
        <button onClick={handleLogout} className="logout-button">Logout</button>
      </header>
      <div className="notes-container">
        <div className="note-form-container">
          <div className="note-form">
            <input
              type="text"
              value={newNoteTitle}
              onChange={(e) => setNewNoteTitle(e.target.value)}
              placeholder="Title"
            />
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Add a new note..."
            />
            <button onClick={handleAddNote}>Add Note</button>
          </div>
        </div>
        <div className="notes-list">
          {notes.map(note => (
            <div key={note.id} className="note-item">
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <div className="note-item-buttons">
                <button onClick={() => handleViewNote(note)} className="view-button">View</button>
                <button onClick={() => handleDeleteNote(note.id)} className="delete-button">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
