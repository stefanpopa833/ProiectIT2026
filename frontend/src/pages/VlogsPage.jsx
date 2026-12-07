import { useState } from "react";
import { mockVlogs } from "../data/vlogs";
import { VlogCard } from "../components/VlogCard";
import { AddVlog } from "../components/AddVlog";
import "./VlogsPage.css";

export function VlogsPage({ isLoggedIn }) {
  const [vlogs, setVlogs] = useState(mockVlogs);

function handleDeleteVlog(id) {
  setVlogs(vlogs.filter((vlog) => vlog.id !== id));
}

  return (
    <div className="vlogs-page">
      <h2>Vloguri</h2>

      <AddVlog
        isLoggedIn={isLoggedIn}
        onAddVlog={(vlogNou) => setVlogs([vlogNou, ...vlogs])}
      />

      <div className="vlogs-grid">
        {vlogs.map((vlog) => 
        (
          <VlogCard 
          key={vlog.id} 
          vlog={vlog}
          isLoggedIn={isLoggedIn}
            onDeleteVlog={handleDeleteVlog}
          />
        ))}
      </div>
    </div>
  );
}