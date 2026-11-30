import { Link } from 'react-router-dom'
import type { withCharacterImage } from '../../data/characters'
import { GlitchContent } from '../Button/GlitchContent'

interface CharacterCardProps {
  character: ReturnType<typeof withCharacterImage>
  isFavorite: boolean
  onToggleFavorite: (id: string) => void
  dilemmaPath?: string
}

export function CharacterCard({
  character,
  isFavorite,
  onToggleFavorite,
  dilemmaPath,
}: CharacterCardProps) {
  return (
    <article className={`character-card character-card--${character.accent}${character.isPortrait ? ' character-card--portrait' : ''}`}>
      <div className="character-card__media">
        <img alt={character.imageAlt} className="character-card__image" src={character.image}
          style={character.isPortrait ? undefined : { objectPosition: character.imagePosition ?? undefined }} />
      </div>
      <button
        aria-label={`${isFavorite ? 'Remove' : 'Add'} ${character.name} ${isFavorite ? 'from' : 'to'} favorites`}
        aria-pressed={isFavorite}
        className={`character-card__favorite${isFavorite ? ' is-active' : ''}`}
        onClick={() => onToggleFavorite(character.id)}
        type="button"
      >
        <GlitchContent><span aria-hidden="true">{isFavorite ? '★' : '☆'}</span></GlitchContent>
      </button>
      <div className="character-card__body">
        <p className="character-card__role">{character.role}</p>
        <h2>{character.name}</h2>
        <p>{character.description}</p>
        {dilemmaPath && (
          <Link aria-label={`View dilemma for ${character.name}`} className="surface-action character-card__dilemma"
            id={`character-dilemma-${character.id}`} to={dilemmaPath}>
            <GlitchContent>View dilemma <span aria-hidden="true">→</span></GlitchContent>
          </Link>
        )}
      </div>
    </article>
  )
}
