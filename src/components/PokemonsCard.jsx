import React, { useEffect, useReducer, useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import pokeApiServices from "../../services/pokeApiServices";
import { Link } from "react-router-dom";




const PokemonsCard = () => {

  const { store, dispatch } = useGlobalReducer();
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {

    const fetchPokemons = async () => {
      try {
        const resp = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=20&offset=630`);
        if (!resp.ok) throw new Error(`Error HTTP: ${resp.status}`)
        const data = await resp.json();

        const detailedPokemons = await Promise.all(
          data.results.map(async (pokemon) => {
            const resp = await fetch(pokemon.url);
            const details = await resp.json()

            return details;
          })
        );

        dispatch({
          type: "getPokemons",
          payload: {
            data: detailedPokemons,
          },
        });

        setPokemons(detailedPokemons);
      } catch (error) {
        console.error('Error fetching pokemons', error);
      }
    };

    fetchPokemons();
  }, []);


  const selectPokemon = (pokemon) => {
    dispatch({ type: 'set_Select_Pokemon', payload: pokemon })
  }




  const handleAddFavorites = (pokemon) => {
    dispatch({ type: 'addFavorites', payload: pokemon })
  };

  const isFavorite = (pokemon) => {
    return store.favorites.some((fav) => fav.id === pokemon.id);
  };


  return (
    <>
      <h2>Pokemon</h2>

      <div className="d-flex overflow-auto">
        {store.pokemons.map((pokemon, i) => (

          <div key={i} className="pokemon-list card m-2" >
            <img src={pokemon.sprites?.other.dream_world.front_default} className="img-pokemon card-img-top" alt={pokemon.name} />

            <div className="card-body">
              <h5 className="card-title text-capitalize">{pokemon.name}</h5>
              <div className="card-buttons">
                <Link to={`/pokemon/${pokemon.id}`} className="btn btn-primary btn-sm me-2" onClick={() => selectPokemon(pokemon)}>Detalles</Link>

                <button
                  className={`btn ${isFavorite(pokemon) ? "btn-danger" : "btn-info"}`}
                  onClick={() => {
                    if (isFavorite(pokemon)) {
                      dispatch({ type: 'removeFavorite', payload: pokemon });
                    } else {
                      dispatch({ type: 'addFavorites', payload: pokemon });
                    }
                  }}
                >
                  {isFavorite(pokemon) ? "💔" : "⭐"}
                </button>

              </div>
            </div>
          </div>
        ))}

      </div>
    </>

  );
};
export default PokemonsCard