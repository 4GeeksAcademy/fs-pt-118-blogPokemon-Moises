import React, { useEffect, useState } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import pokeApiServices from "../../services/pokeApiServices";
import { Link } from "react-router-dom";

const ItemsCard = () => {

    const { store, dispatch } = useGlobalReducer();
    const [items, setItems] = useState([]);


    useEffect(() => {
        const fechItems = async () => {
            const resp = await fetch(`https://pokeapi.co/api/v2/item?limit=20&offset=1`)
            if (!resp.ok) throw new Error(`Error HTTP: ${resp.status}`)
            const data = await resp.json();

            const detailsItems = await Promise.all(
                data.results.map(async (item) => {
                    const resp = await fetch(item.url);
                    const details = await resp.json()
                    return details
                })
            );

            dispatch({
                type: "getItems",
                payload: {
                    data: detailsItems,
                },
            });


            setItems(detailsItems);
        };
        fechItems();
    }, [])


    const selectItem = (item) => {
        dispatch({ type: 'set_selected_Item', payload: item })
    }



    const handleItemsFavorite = async (item) => {
        dispatch({ type: 'addFavItem', payload: item })

    };
    const isFavorite = (item) => {
        return store.favorites.some((fav) => fav.id === item.id);
    };


    return (

        <>
            <h2>Items</h2>
            <div className="d-flex overflow-auto">
                {store.items?.map((item, i) =>
                    <div className="card m-2" style={{ minWidth: '200px' }} key={i}>
                        <img src={item.sprites?.default} className="card-img-top img-card-items" alt={item.name} />
                        <div className="card-body">
                            <h5 className="card-title text-capitalize">{item.name}</h5>
                            <Link to={`/item/${item.id}`} className="btn btn-primary btn-sm me-2" onClick={() => selectItem(item)}>Detalles</Link>
                            <button
                                className={`btn ${isFavorite(item) ? "btn-danger" : "btn-info"}`}
                                onClick={() => {
                                    if (isFavorite(item)) {
                                        dispatch({ type: 'removeFavorite', payload: item });
                                    } else {
                                        dispatch({ type: 'addFavorites', payload: item});
                                    }
                                }}
                            >
                                {isFavorite(item) ? "💔" : "⭐"}
                            </button>

                        </div>
                    </div>
                )}

            </div>


        </>

    )
}

export default ItemsCard