import { PokemonListItem, TYPE_COLORS } from '../types/pokemon';
import TypeBadge from './TypeBadge';
import './PokemonCard.css';

interface Props {
  pokemon: PokemonListItem;
  onClick: (id: number) => void;
}

export default function PokemonCard({ pokemon, onClick }: Props) {
  const primaryType = pokemon.types[0];
  const bgColor = TYPE_COLORS[primaryType] ?? '#A8A878';

  return (
    <div
      className="pokemon-card"
      style={{ '--card-accent': bgColor } as React.CSSProperties}
      onClick={() => onClick(pokemon.id)}
    >
      <div className="card-type-icon-circle">
        <img
          className="card-type-icon"
          src={`https://cdn.jsdelivr.net/gh/duiker101/pokemon-type-svg-icons@master/icons/${primaryType}.svg`}
          alt={primaryType}
        />
      </div>
      <span className="card-number">#{String(pokemon.id).padStart(3, '0')}</span>
      <img
        className="card-image"
        src={pokemon.sprite}
        alt={pokemon.name}
        loading="lazy"
      />
      <div className="card-info">
        <h3 className="card-name">{pokemon.name}</h3>
        <div className="card-types">
          {pokemon.types.map((t) => (
            <TypeBadge key={t} type={t} small />
          ))}
        </div>
      </div>
    </div>
  );
}
