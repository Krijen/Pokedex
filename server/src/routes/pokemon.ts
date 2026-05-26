import { Router, Request, Response } from 'express';
import axios from 'axios';
import { PokemonListItem, PokemonDetail, PokeAPIListResponse, PokeAPIPokemon } from '../types';

const router = Router();
const POKEAPI = 'https://pokeapi.co/api/v2';

let listCache: PokemonListItem[] | null = null;
const detailCache = new Map<number, PokemonDetail>();

function mapToListItem(p: PokeAPIPokemon): PokemonListItem {
  return {
    id: p.id,
    name: p.name,
    sprite: p.sprites.other['official-artwork'].front_default ?? p.sprites.front_default,
    types: p.types.map((t) => t.type.name),
  };
}

function mapToDetail(p: PokeAPIPokemon): PokemonDetail {
  return {
    id: p.id,
    name: p.name,
    sprite: p.sprites.other['official-artwork'].front_default ?? p.sprites.front_default,
    spriteShiny: p.sprites.other['official-artwork'].front_shiny ?? p.sprites.front_shiny,
    types: p.types.map((t) => t.type.name),
    height: p.height,
    weight: p.weight,
    abilities: p.abilities.map((a) => a.ability.name),
    stats: p.stats.map((s) => ({ name: s.stat.name, base: s.base_stat })),
    baseExperience: p.base_experience,
  };
}

router.get('/', async (_req: Request, res: Response) => {
  try {
    if (listCache) {
      return res.json(listCache);
    }

    const listRes = await axios.get<PokeAPIListResponse>(`${POKEAPI}/pokemon?limit=151`);
    const urls = listRes.data.results.map((r) => r.url);

    const pokemonData = await Promise.all(
      urls.map((url) => axios.get<PokeAPIPokemon>(url).then((r) => r.data))
    );

    listCache = pokemonData.map(mapToListItem);
    return res.json(listCache);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to fetch pokemon list' });
  }
});

router.get('/:id', async (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id) || id < 1 || id > 151) {
    return res.status(400).json({ error: 'Invalid pokemon ID (must be 1–151)' });
  }

  try {
    if (detailCache.has(id)) {
      return res.json(detailCache.get(id));
    }

    const { data } = await axios.get<PokeAPIPokemon>(`${POKEAPI}/pokemon/${id}`);
    const detail = mapToDetail(data);
    detailCache.set(id, detail);
    return res.json(detail);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Failed to fetch pokemon detail' });
  }
});

export default router;
