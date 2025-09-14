import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import ItemsCard from "../components/ItemsCard.jsx";
import PokemonsCard from "../components/PokemonsCard.jsx";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Home = () => {

  const {store, dispatch} =useGlobalReducer()
  
	return (
		<div className="home-body container mt-5">

			
			<PokemonsCard />
			<div className="items-body mt-5">
			<ItemsCard/>
			
			</div>
		</div>
	);
}; 