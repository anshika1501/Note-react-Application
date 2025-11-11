// src/components/NoteList.jsx
import React from 'react';
import Note from './Note';

function NoteList({ notes, onDeleteNote, onEditNote }) {
    return (
        <div>
            <h2>Your Notes ({notes.length})</h2>
            {notes.length === 0 ? (
                <p>No notes yet. Add your first note above!</p>
            ) : (
                <div className="note-list">
                    {notes.map(note => (
                        <Note
                            key={note.id}
                            note={note}
                            onDeleteNote={onDeleteNote}
                            onEditNote={onEditNote}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default NoteList;
