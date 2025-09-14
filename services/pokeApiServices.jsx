const pokeApiServices ={}


pokeApiServices.getPokemons= async() =>{
    try {
        const resp = await fetch("https://pokeapi.co/api/v2/pokemon/?offset=20&limit=20/");
    if(!resp.ok) throw new Error ('error fetching');
        const data = resp.json();
    return data
    } catch (error) {
        console.log(error)
    };

};

    pokeApiServices.getItems = async (id) => {
        try {
            const resp = await fetch("https://pokeapi.co/api/v2/item/?offset=20&limit=20/" + id);
            if(!resp.ok) throw new Error ('error fecthing');
                const data = resp.json();
            return data
        } catch (error) {
            console.log(error);
            
        };

        // pokeApiServices.getPokeById = async (id) => {

        //     const resp = await fetch(url + '/pokemon/' + id);
        //     return resp.json();
        // };



        // pokeApiServices.getItemById =async (id) =>{
            
        //     const resp = await fetch ( url + '/item/' + id);
        //     return resp.json();
        // };



};
export default pokeApiServices