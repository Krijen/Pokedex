import { useEffect, useMemo, useState } from 'react';
import { PokemonListItem, TYPE_COLORS } from './types/pokemon';
import PokemonCard from './components/PokemonCard';
import PokemonDetail from './components/PokemonDetail';
import { apiFetch } from './utils/api';
import './App.css';

const ALL_TYPES = Object.keys(TYPE_COLORS);

export default function App() {
  const [pokemon, setPokemon] = useState<PokemonListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [activeTypes, setActiveTypes] = useState<Set<string>>(new Set());
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const fetchPokemon = () => {
    setLoading(true);
    setError(null);
    apiFetch('/api/pokemon')
      .then((r) => {
        if (!r.ok) throw new Error('Failed to fetch');
        return r.json() as Promise<PokemonListItem[]>;
      })
      .then(setPokemon)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  const toggleType = (type: string) => {
    setActiveTypes((prev) => {
      const next = new Set(prev);
      if (next.has(type)) next.delete(type);
      else next.add(type);
      return next;
    });
  };

  const filtered = useMemo(() => {
    return pokemon.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase().trim()) ||
        String(p.id).padStart(3, '0').includes(search.trim());
      const matchesType = activeTypes.size === 0 || p.types.some((t) => activeTypes.has(t));
      return matchesSearch && matchesType;
    });
  }, [pokemon, search, activeTypes]);

  return (
    <div className="app">
      <header className="header">
        <div className="header-logo">
          <svg className="header-logo-icon" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="48" stroke="white" strokeWidth="4" />
            <path d="M2 50h96" stroke="white" strokeWidth="4" />
            <circle cx="50" cy="50" r="16" fill="white" stroke="white" strokeWidth="4" />
            <circle cx="50" cy="50" r="9" fill="var(--red)" />
          </svg>
          Pokédex
        </div>
        <span className="header-count">Gen I · 151 Pokémon</span>
      </header>

      <main className="main">
        <div className="controls">
          <input
            className="search-input"
            type="search"
            placeholder="Search by name or number…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="type-filter" style={{ marginBottom: 20 }}>
          {ALL_TYPES.map((type) => (
            <button
              key={type}
              className={`type-btn ${activeTypes.has(type) ? 'active' : ''}`}
              style={{ background: TYPE_COLORS[type] }}
              onClick={() => toggleType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        {!loading && !error && (
          <p className="results-info">
            Showing {filtered.length} of {pokemon.length} Pokémon
          </p>
        )}

        {loading && (
          <div className="loading">
            <div className="spinner" />
            <p>Loading Pokédex…</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <p>Could not load Pokémon data.</p>
            <button onClick={fetchPokemon}>Try again</button>
          </div>
        )}

        {!loading && !error && (
          <div className="pokemon-grid">
            {filtered.length === 0 ? (
              <div className="empty-state">
                <h3>No Pokémon found</h3>
                <p>Try a different name or clear the filters.</p>
              </div>
            ) : (
              filtered.map((p) => (
                <PokemonCard key={p.id} pokemon={p} onClick={setSelectedId} />
              ))
            )}
          </div>
        )}
      </main>

      {selectedId !== null && (
        <PokemonDetail pokemonId={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </div>
  );
}
