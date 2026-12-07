import { useState } from "react";
import "./AddVlog.css";

export function AddVlog({ isLoggedIn, onAddVlog }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [image, setImage] = useState("");

  if (!isLoggedIn) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (!title || !author) return;

    onAddVlog({
      id: Date.now(),
      title,
      author,
      description: "Vlog adăugat de mine.",
      thumbnail: image.trim()
        ? image.trim()
        : "https://placehold.co/400x225/1e40af/ffffff?text=Vlog+Nou",
    });

    setTitle("");
    setAuthor("");
    setImage("");
    setOpen(false);
  }

  return (
    <div>
      <button type="button" onClick={() => setOpen(!open)}>
        {open ? "Închide" : "Adaugă vlog"}
      </button>

      {open && (
        <form className="simple-form" onSubmit={handleSubmit}>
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

          <input
            type="text"
            placeholder="Link Imagine"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />

          <button type="submit">Salvează</button>
        </form>
      )}
    </div>
  );
}