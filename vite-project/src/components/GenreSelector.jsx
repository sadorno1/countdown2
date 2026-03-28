function GenreSelector({ visible, onToggle }) {
  const genres = Object.keys(visible);
 
  return (
    <div className="genre-buttons">
      {genres.map((genre) => (
        <button key={genre} onClick={() => onToggle(genre)}>
          {visible[genre] ? "Hide " : "Show "} {genre}
        </button>
      ))}
    </div>
  );
}
 
export default GenreSelector;