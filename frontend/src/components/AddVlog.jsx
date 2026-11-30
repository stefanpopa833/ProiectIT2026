import { useState } from "react";
import { mockVlogs } from "../data/vlogs";
import { VlogCard } from "./VlogCard";
import "./AddVlog.css"

export function AddVlog({isLoggedIn})
{
    const [vlogs, setVlogs] = useState(mockVlogs);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  function handleAdd(e) {
    e.preventDefault();
    if (!title || !author) return;

    const vlogNou = {
      id: Date.now(),
      title: title,
      author: author,
      description: "Vlog adăugat de mine.",
      thumbnail: "https://placehold.co/400x225/1e40af/ffffff?text=Vlog+Nou",
    };

    setVlogs([vlogNou, ...vlogs]);
    setTitle("");
    setAuthor("");
    setShowForm(false);
  }

  return (
    <div className="vlogs-page">
      <h2>Vloguri</h2>

      {isLoggedIn && (
        <button type="button" onClick={() => setShowForm(!showForm)}>
          {showForm ? "Închide" : "Adaugă vlog"}
        </button>
      )}

      {showForm && (
        <form className="simple-form" onSubmit={handleAdd}>
          <input
            type="text"
            placeholder="Titlu vlog"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Nume autor"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
          <button type="submit">Salvează</button>
        </form>
      )}

      <div className="vlogs-grid">
        {vlogs.map((vlog) => (
          <VlogCard key={vlog.id} vlog={vlog} />
        ))}
      </div>
    </div>
  );
}
