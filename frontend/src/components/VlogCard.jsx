export function VlogCard({vlog,onSelect})
{
    return(
        <div className="Vlog" onClick={() => onSelect?.(vlog)}>
            <img className="VlogAspect" src={vlog.thumbnail} alt={vlog.title}></img>
            <h3 className="VlogTitle">{vlog.title}</h3>
            <p className="Author">de {vlog.author}</p>
            <p className="VlogDescription">{vlog.description}</p>
        </div>
    );
}