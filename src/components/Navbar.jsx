import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { useState } from "react";

export const Navbar = () => {
	const { store, dispatch } = useGlobalReducer();
	

	const handleRemoveFavorites = (fav) => {
		dispatch({ type: 'removeFavorites', payload: fav });
	}

	return (
		<>
			 <nav className="navbar navbar-dark bg-dark px-3">
      <Link to="/" className="navbar-brand">PokeBlog</Link>

      <div className="dropdown">
        <button
          className="btn btn-warning dropdown-toggle"
          type="button"
          id="favoritesDropdown"
          data-bs-toggle="dropdown"
          aria-expanded="false"
          data-bs-auto-close="outside"
        >
          Favoritos ({store.favorites.length})
        </button>

        <ul className="dropdown-menu dropdown-menu-end p-2" aria-labelledby="favoritesDropdown">
          {store.favorites.length === 0 ? (
            <li className="text-center text-muted">No hay favoritos aún</li>
          ) : (
            store.favorites.map((fav, i) => (
              <li
                key={i}
                className="dropdown-item d-flex justify-content-between align-items-center"
              >
                <span className="text-capitalize">{fav.name}</span>
                <button
                  className="btn btn-sm btn-outline-danger ms-2"
                  onClick={() => handleRemoveFavorites(fav)}
                >
                  ❌
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </nav>



		</>
	);
};