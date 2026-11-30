import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
function App(){
  const [notes,setNotes]=useState([]),[text,setText]=useState('');
  function addNote(e){e.preventDefault();if(!text.trim())return;setNotes([...notes,{id:Date.now(),text:text.trim()}]);setText('');}
  return <main><p className="eyebrow">EXPERIMENT 07</p><h1>Quick Notes</h1><form onSubmit={addNote}><input value={text} onChange={e=>setText(e.target.value)} placeholder="Write a note…" aria-label="New note"/><button>Add note</button></form><ul>{notes.map(n=><li key={n.id}>{n.text}<button className="remove" onClick={()=>setNotes(notes.filter(x=>x.id!==n.id))} aria-label="Delete note">×</button></li>)}</ul><p className="hint">Notes are stored in memory for this demo.</p></main>
}
createRoot(document.getElementById('root')).render(<App/>);