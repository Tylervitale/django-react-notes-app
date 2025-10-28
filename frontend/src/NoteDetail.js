import React from 'react';
import './NoteDetail.css';

function NoteDetail({ note, onBack }) {
  return (
    <div className="note-detail-container">
      <div className="note-detail-header">
        <h2 className="note-detail-title">{note.title}</h2>
        <button onClick={onBack} className="back-button">Back</button>
      </div>
      <p className="note-detail-content">{note.content}</p>
    </div>
  );
}

export default NoteDetail;
