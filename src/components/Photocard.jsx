export default function PhotoCard({ photo, isFav, toggleFav }) {

  return (
    <div className="border rounded p-2 shadow">
    {/* display photo from API */}
      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-48 object-cover"
      />

      <div className="flex justify-between mt-2">

        <p>{photo.author}</p>
 {/* toggle favourite photo */}
        <button onClick={() => toggleFav(photo.id)}>
          {isFav ? "❤️" : "🤍"}
        </button>

      </div>

    </div>
  );
}