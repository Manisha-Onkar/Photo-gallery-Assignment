import { useState, useEffect } from "react";

export default function useFetchPhotos() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // fetch photos when component loads
  useEffect(() => {
    fetch("https://picsum.photos/v2/list?limit=30")
      .then((res) => res.json())
      .then((data) => {
        
        // store fetched images from API
        setPhotos(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch photos");
        setLoading(false);
      });
  }, []);

  return { photos, loading, error };
}