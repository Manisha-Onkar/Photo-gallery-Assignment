import { useState, useReducer, useMemo, useCallback } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import { favouriteReducer, initialState } from "../reducer/favouriteReducer";
import PhotoCard from "./Photoard";
import SearchBar from "./SearchBar";

export default function Gallery() {
    // custom hook to fetch photos from the API
  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [state, dispatch] = useReducer(favouriteReducer, initialState);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  function filterPhotos(photos, searchText) {
    return photos.filter(photo =>
      photo.author.toLowerCase().includes(searchText.toLowerCase())
    );
  }


  const filteredPhotos = useMemo(() => {
    return filterPhotos(photos,search);
  }, [photos, search]);

  const toggleFav = (id) => {
    dispatch({ type: "TOGGLE_FAV", payload: id });
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>

      {/* Search Bar comments */}
      <SearchBar search={search} setSearch={handleSearch} />

        {/* responsive photo grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

        {filteredPhotos.map(photo => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            isFav={state.favourites.includes(photo.id)}
            toggleFav={toggleFav}
          />
        ))}

      </div>

    </div>
  );
}