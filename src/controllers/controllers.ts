import { Pokemon } from "../models/User";

export async function getAllPokemons(req, res) {
  try {
    const pokemons = await Pokemon.findAll();
    console.log('pokemons :>> ', pokemons);
    if (!pokemons)
      return res.status(404).json({ error: "Nothing in Pokemon table" });
    res.status(200).json(pokemons);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
}


