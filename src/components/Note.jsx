// src/components/Note.jsx
import React from 'react';

function Note({ note, onDeleteNote, onEditNote }) {
    return (
        <div className="note-item" style={{ backgroundColor: note.color }}>
            <h3>{note.title || 'Untitled Note'}</h3>
            <p>{note.text}</p>

            <span className="note-timestamp">Created at: {note.timestamp}</span>

            <div className="note-buttons">
                <button onClick={() => onEditNote(note.id)}>✏️ Edit</button>
                <button onClick={() => onDeleteNote(note.id)}>🗑️ Delete</button>
            </div>
        </div>
    );
}

export default Note;
