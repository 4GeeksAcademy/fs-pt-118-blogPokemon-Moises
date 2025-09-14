import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import pokeApiServices from "../../services/pokeApiServices";
import useGlobalReducer from "../hooks/useGlobalReducer";

// const url ="https://pokeapi.co/api/v2"

const PokemonDetails = () => {
    const { id } = useParams();
    const { store } = useGlobalReducer();
    const navigate = useNavigate();

    const pokemon = store.selectedPokemon;



    if (!pokemon || pokemon.id !== parseInt(id)) {
        return (
            <div className="text-center p-2">
                <p>Pokemon no encontrado en memoria</p>
                <button className="btn btn-danger" onClick={() => navigate('/')}>Volver</button>
            </div>
        )
    }




    return (

        <div className="detalles container text-center mt-4">
            <div className="header">
                <h2>{pokemon.name.toUpperCase()}</h2>
                <img src={pokemon.sprites.other.dream_world.front_default} className="img-details-poke" alt={pokemon.name} />
                <div className="info">
                    <h1>{pokemon.name.toUpperCase()}</h1>
                    <p>{pokemon.flavorText || "Descripción del Pokémon no disponible."}</p>
                </div>
            </div>
              <div className="details-grid">
            <p><strong>Altura:</strong>{pokemon.height}m</p>
            <p><strong>Peso:</strong>{pokemon.weight}KG</p>
            <p><strong>Habilidades:</strong></p>
            <ul className="list-unstyled">
                {pokemon.abilities?.map((a, index) => (
                    <li key={index} className="list-inline-item badge bg-info text-dark mx-1">{a.ability.name}</li>
                ))}
            </ul>

            <p className=""><strong>Tipos:</strong></p>
            <ul className="list-unstyled">
                {pokemon.types?.map((t, i) =>
                    <li key={i} className="list-inline-item badge bg-info text-dark mx-1" >{t.type.name}</li>
                )}
            </ul>

            <p className=""><strong>Estadisticas Base:</strong></p>
            <ul className="list-unstyled">
                {pokemon.stats?.map((s, i) =>
                    <li key={i} className="list-inline-item badge bg-info text-dark mx-1" >{s.base_stat}</li>
                )}
            </ul>

            <p className=""><strong>Movimientos (Los primeros 5):</strong></p>
            <ul className="list-unstyled">
                {pokemon.moves?.slice(0, 5).map((m, i) =>
                    <li key={i} className="list-inline-item badge bg-info text-dark mx-1" >{m.move.name}</li>
                )}
            </ul>
            </div>











            <button className="btn btn-danger" onClick={() => navigate('/')}>Volver</button>
        </div>



    );

};

export default PokemonDetails