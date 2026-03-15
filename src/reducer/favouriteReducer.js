export const initialState = {
  favourites: JSON.parse(localStorage.getItem("favourites")) || []
};

export function favouriteReducer(state, action) {

  switch (action.type) {
  // action to toggle favourite photo
    case "TOGGLE_FAV": {

      const updatedFavList = state.favourites.includes(action.payload)
        ? state.newfavourites.filter(id => id !== action.payload)
        : [...state.favourites, action.payload];

      localStorage.setItem("favourites", JSON.stringify(updatedFavList));

      return { favourites: updatedFavList };

    }

    default:
      return state;
  }

}


