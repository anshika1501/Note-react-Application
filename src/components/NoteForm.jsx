// src/components/NoteForm.jsx
import React, { useState } from 'react';

function NoteForm({ onAddNote }) {
    const [noteTitle, setNoteTitle] = useState(''); // New state for title
    const [noteText, setNoteText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (noteTitle.trim() === '' && noteText.trim() === '') {
            return;
        }

        // Pass BOTH the title and the text
        onAddNote(noteTitle, noteText);

        // Clear both input fields
        setNoteTitle('');
        setNoteText('');
    };

    return (
        <form onSubmit={handleSubmit} className="note-form">
            {/* Input for Title */}
            <input
                type="text"
                placeholder="Add a title (Optional)"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
                className="note-title-input"
            />
            {/* Input for Body Text */}
            <textarea
                placeholder="Type your temporary thought here..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                rows="4"
                cols="50"
            />
            <button type="submit">Add Note</button>
        </form>
    );
}

export default NoteForm;