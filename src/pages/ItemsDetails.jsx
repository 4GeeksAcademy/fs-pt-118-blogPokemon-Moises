import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import pokeApiServices from "../../services/pokeApiServices";
import useGlobalReducer from "../hooks/useGlobalReducer";





const ItemsDetails = () => {

    const { id } = useParams();
    const {store} = useGlobalReducer();
    const navigate = useNavigate();

    const item = store.selectedItem;

    if(!item || item.id !==parseInt(id)){
        return (
            <div className="text-center p-2">
                <p>Item no encontrado en memoria</p>
                <button className="btn btn-danger" onClick={() => navigate('/')}>Volver</button>
            </div>
        )
    }


const image = item.sprites?.default || "https://via.placeholder.com/120";
  const name = item.name;
  const cost = item.cost ?? "Desconocido";
  const category = item.category?.name ?? "Sin categoría";
  const effect = item.effect_entries?.[0]?.effect ?? "Sin efecto";
  const flavorText = item.flavor_text_entries?.[0]?.text ?? "Sin descripción";


    



return (
<div className="items-details container text-center mt-4">
    
    <h2 className="text-capitalize">{name}</h2>
    <div className="mt-3">
        <h2>{name}</h2>
        <img src={image} className="img-items img-fluid" alt={name} />
        
           
        <p><strong>Costo:</strong> {cost}</p>
        <p><strong>Efecto:</strong> {effect}</p>
        <p><strong>Categoria:</strong> {category}</p>
        <p><strong>Descripcion:</strong> {flavorText}</p>
    </div>
    <button className="btn btn-danger" onClick={() => navigate('/')}>Volver al Inicio</button>
</div>
);
};
export default ItemsDetails