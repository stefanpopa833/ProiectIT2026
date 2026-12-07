import "./VlogCard.css";

export function VlogCard({ vlog, onSelect, onDeleteVlog, isLoggedIn }) {
  return (
    <div className="Vlog" onClick={() => onSelect?.(vlog)}>
      <img className="VlogAspect" src={vlog.thumbnail} alt={vlog.title} />
      <h3 className="VlogTitle">{vlog.title}</h3>
      <p className="Author">de {vlog.author}</p>
      <p className="VlogDescription">{vlog.description}</p>

      {isLoggedIn && (
        <button
          type="button"
          className="delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            onDeleteVlog?.(vlog.id);
          }}
        >
          Șterge
        </button>
      )}
    </div>
  );
}