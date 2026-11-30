import { useState } from "react";
import { mockVlogs } from "../data/vlogs";
import { VlogCard } from "../components/VlogCard";
import { AddVlog } from "../components/AddVlog";
import "./VlogsPage.css";

export function VlogsPage({ isLoggedIn, onAddVlogClick }) {
  const [selectedVlog, setSelectedVlog] = useState(null);

  return (
    <div className="vlogs-page">
      <div className="vlogs-header">
        <h2>Vloguri</h2>

        {isLoggedIn && (
          <button
            type="button"
            className="add-vlog-btn"
            onClick={onAddVlogClick}
          >
            + Adaugă vlog
          </button>
        )}
      </div>

      <div className="vlogs-grid">
        {mockVlogs.map((vlog) => (
          <VlogCard
            key={vlog.id}
            vlog={vlog}
            onSelect={(item) => setSelectedVlog(item)}
          />
        ))}
      </div>

      {selectedVlog && (
        <div className="selected-vlog-box">
          <h3>Ai ales: {selectedVlog.title}</h3>
          <p>{selectedVlog.description}</p>
          <button
            type="button"
            className="close-vlog-btn"
            onClick={() => setSelectedVlog(null)}
          >
            Închide
          </button>
        </div>
      )}
    </div>
  );
}