import { unstable_renderSubtreeIntoContainer } from "react-dom";

export const initialStore=()=>{
  return{
    message: null,
    pokemons:[],
    selectedPokemon:null,
    selectedItem:null,
    favorites:[],
    items:[],
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ]
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){


    case 'set_selected_Item':
      return{
           ...store, selectedItem:action.payload
      }

    case 'addFavItem':
      return{
        ...store,
        favItem:[...store.favItem, action.payload],
      };

case 'addFavorites':
return{
  ...store,
  favorites:[...store.favorites, action.payload],
};

case 'removeFavorites':
  return{
    ...store,
    favorites: store.favorites.filter(fav=> fav.id !== action.payload.id,)
  }

case 'getItems' : 
return{
  ...store,
  items: action.payload.data
}

case 'set_Select_Pokemon':
  return{
    ...store, selectedPokemon:action.payload
  }

  





 case 'getPokemons':
    return {
      ...store,
      pokemons: action.payload.data
    }

     case 'add_task':

       const { id,  color } = action.payload

       return {
         ...store,
         todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };
    default:
      throw Error('Unknown action.');
   }    
 }
