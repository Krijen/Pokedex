import { TYPE_COLORS } from '../types/pokemon';

interface Props {
  type: string;
  small?: boolean;
}

export default function TypeBadge({ type, small = false }: Props) {
  const color = TYPE_COLORS[type] ?? '#999';
  return (
    <span
      style={{
        background: color,
        color: 'white',
        padding: small ? '2px 8px' : '4px 12px',
        borderRadius: '50px',
        fontSize: small ? '0.7rem' : '0.8rem',
        fontWeight: 600,
        textTransform: 'capitalize',
        letterSpacing: '0.4px',
        display: 'inline-block',
      }}
    >
      {type}
    </span>
  );
}
