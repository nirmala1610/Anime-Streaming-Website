import "../css/AnimeCard.css";

export default function Watchlist({ watchlist }) {
  return (
    <div className="home-container">
      <h2 className="section-title">Your Watchlist</h2>
      {watchlist.length === 0 ? (
        <p>No shows in watchlist.</p>
      ) : (
        <div className="anime-grid">
          {watchlist.map((anime) => (
            <div key={anime.id} className="anime-card">
              <img src={anime.image} alt={anime.title} className="anime-image" />
              <div className="anime-info">
                <h3>{anime.title}</h3>
                <p>{anime.year}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
