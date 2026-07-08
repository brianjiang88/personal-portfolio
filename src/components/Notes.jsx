import React from 'react';
import './Notes.css';

function Notes() {
    return (
        <>
        <section id="notes">
        <div className="notes-container">
            <div className="notes-column">
            <h2>CS Notes</h2>

            <div className="note-links">
                <a
                href="https://drive.google.com/drive/folders/1t4OUUT1-1_jNlbklDO846Y0cLlM6SJPo?usp=sharing"
                target="_blank"
                rel="noreferrer"
                >
                Algorithms Notes
                </a>
            </div>
            </div>

            <div className="notes-column">
            <h2>Math Notes</h2>

            <div className="note-links">
                <a
                href="https://drive.google.com/drive/folders/1PO2lOJjLt95ui_tI4AisfvkPLR2gqswQ?usp=sharing"
                target="_blank"
                rel="noreferrer"
                >
                Baby Rudin Notes
                </a>
            </div>
            </div>
        </div>
        </section>
        </>
    )
}

export default Notes;