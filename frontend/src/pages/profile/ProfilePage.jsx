import "./ProfilePage.css";
import { useState } from "react";

export default function ProfilePage({ setPage }) {
  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-user">
            <div className="profile-avatar"></div>
            <div className="profile-details">
              <h2>Username</h2>
              <p>Subscribers: 9999999999</p>
            </div>
          </div>

          <button type="button" className="profile-btn">
            Edit Profile
          </button>
        </div>

        <div className="profile-bar">
          <button type="button" className="profile-btn">
            Create Post
          </button>

          <h3>My Vlogs</h3>

          <button type="button" className="profile-btn">
            Filters
          </button>
        </div>

        <div className="profile-vlogs">
          <div className="vlog-box">
            <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjgcgwWenAWQoYTQvkBDW5NTzvg_HQexqJWneAoaGHhw&s=10"
            className="vlog-preview"
            />
            <p>Cum sa dormi 8 ore in 4</p>
          </div>

          <div className="vlog-box">
            <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHh_uA5jy5sNCqrmyf7iCYFAnTtq7R7jbWvHFMyj9P7ZriCfNHyXHa16s&s=10"
            className="vlog-preview"
            />
           <p>Cat timp traieste un student la poli</p>
          </div>

          <div className="vlog-box">
            <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWjmdXHSx_GdGgxXwKi0KWhjDTuEbd5R9cSANfEMKVnw&s=10"
            className="vlog-preview"
            />
            <p>Optiuni de joburi daca nu termin facultatea</p>
          </div>
        </div>
      </div>
    </div>
  );
}