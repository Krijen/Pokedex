import { useEffect, useState } from 'react';
import { PokemonDetail as PokemonDetailType, TYPE_COLORS } from '../types/pokemon';
import TypeBadge from './TypeBadge';
import { apiFetch } from '../utils/api';
import './PokemonDetail.css';

interface Props {
  pokemonId: number;
  onClose: () => void;
}

const STAT_LABELS: Record<string, string> = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'Sp.ATK',
  'special-defense': 'Sp.DEF',
  speed: 'SPD',
};

export default function PokemonDetail({ pokemonId, onClose }: Props) {
  const [pokemon, setPokemon] = useState<PokemonDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [shiny, setShiny] = useState(false);

  useEffect(() => {
    setLoading(true);
    setPokemon(null);
    setShiny(false);
    apiFetch(`/api/pokemon/${pokemonId}`)
      .then((r) => r.json())
      .then((data: PokemonDetailType) => setPokemon(data))
      .finally(() => setLoading(false));
  }, [pokemonId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const primaryType = pokemon?.types[0] ?? 'normal';
  const accent = TYPE_COLORS[primaryType] ?? '#A8A878';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        style={{ '--modal-accent': accent } as React.CSSProperties}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

        {loading && (
          <div className="modal-loading">
            <div className="spinner" />
          </div>
        )}

        {!loading && pokemon && (
          <>
            <div className="modal-header" style={{ background: accent }}>
              <div className="modal-header-decor" />
              <span className="modal-number">#{String(pokemon.id).padStart(3, '0')}</span>
              <img
                className="modal-image"
                src={shiny ? pokemon.spriteShiny : pokemon.sprite}
                alt={pokemon.name}
              />
              <h2 className="modal-name">{pokemon.name}</h2>
              <div className="modal-types">
                {pokemon.types.map((t) => (
                  <TypeBadge key={t} type={t} />
                ))}
              </div>
              <button
                className={`shiny-btn ${shiny ? 'active' : ''}`}
                onClick={() => setShiny((s) => !s)}
                title="Toggle shiny"
              >
                ✨ {shiny ? 'Shiny' : 'Normal'}
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-metrics">
                <div className="metric">
                  <span className="metric-value">{(pokemon.height * 10).toFixed(0)} cm</span>
                  <span className="metric-label">Height</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{(pokemon.weight / 10).toFixed(1)} kg</span>
                  <span className="metric-label">Weight</span>
                </div>
                <div className="metric">
                  <span className="metric-value">{pokemon.baseExperience}</span>
                  <span className="metric-label">Base EXP</span>
                </div>
              </div>

              <div className="modal-section">
                <h4 className="section-title">Abilities</h4>
                <div className="abilities">
                  {pokemon.abilities.map((a) => (
                    <span key={a} className="ability-tag">{a.replace('-', ' ')}</span>
                  ))}
                </div>
              </div>

              <div className="modal-section">
                <h4 className="section-title">Base Stats</h4>
                <div className="stats">
                  {pokemon.stats.map((s) => (
                    <div key={s.name} className="stat-row">
                      <span className="stat-label">{STAT_LABELS[s.name] ?? s.name}</span>
                      <span className="stat-value">{s.base}</span>
                      <div className="stat-bar-bg">
                        <div
                          className="stat-bar-fill"
                          style={{
                            width: `${Math.min((s.base / 255) * 100, 100)}%`,
                            background: accent,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
