// src/App.jsx
import React, { useState } from 'react';
import NoteList from './components/NoteList';
import NoteForm from './components/NoteForm';
import Sidebar from './components/Sidebar';
import './App.css';

// Helper function for random color
const generateSoftColor = () => {
  const hue = Math.floor(Math.random() * 360);
  const saturation = Math.floor(Math.random() * (70 - 40 + 1)) + 40;
  const lightness = Math.floor(Math.random() * (90 - 70 + 1)) + 70;
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

function App() {
  const [notes, setNotes] = useState([]);
  const [archivedNotes, setArchivedNotes] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [currentView, setCurrentView] = useState('all'); // "all" | "archived"

  // Add Note
  const addNote = (newNoteTitle, newNoteText) => {
    if (newNoteTitle.trim() === '' && newNoteText.trim() === '') return;

    const newNote = {
      id: Date.now(),
      title: newNoteTitle,
      text: newNoteText,
      timestamp: new Date().toLocaleTimeString(),
      color: generateSoftColor(),
    };

    setNotes(prevNotes => [...prevNotes, newNote]);
  };

  // Edit Note
  const editNote = (id, newTitle, newText) => {
    setNotes(prevNotes =>
      prevNotes.map(note =>
        note.id === id ? { ...note, title: newTitle, text: newText } : note
      )
    );
  };

  // Delete Note
  const deleteNote = (id) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
    setArchivedNotes(prev => prev.filter(note => note.id !== id));
  };

  // Archive / Unarchive
  const toggleArchive = (note) => {
    if (archivedNotes.find(a => a.id === note.id)) {
      // unarchive
      setArchivedNotes(prev => prev.filter(a => a.id !== note.id));
      setNotes(prev => [...prev, note]);
    } else {
      // archive
      setNotes(prev => prev.filter(n => n.id !== note.id));
      setArchivedNotes(prev => [...prev, note]);
    }
  };

  // Login/Logout Toggle
  const toggleLogin = () => setIsLoggedIn(prev => !prev);

  // Choose which notes to show based on current view
  const visibleNotes = currentView === 'all' ? notes : archivedNotes;

  return (
    <div className="app-wrapper">
      {/* Sidebar */}
      <Sidebar
        isLoggedIn={isLoggedIn}
        onToggleLogin={toggleLogin}
        onViewChange={setCurrentView}
        currentView={currentView}
      />

      {/* Notes Area */}
      <div className="app-container">
        <h1>Ephemeral Notes App</h1>
        {isLoggedIn ? (
          <>
            {currentView === 'all' && <NoteForm onAddNote={addNote} />}
            <hr />
            <NoteList
              notes={visibleNotes}
              onDeleteNote={deleteNote}
              onEditNote={editNote}
              onToggleArchive={toggleArchive}
              currentView={currentView}
            />
          </>
        ) : (
          <p style={{ textAlign: 'center' }}>Please log in to manage your notes.</p>
        )}
      </div>
    </div>
  );
}

export default App;
