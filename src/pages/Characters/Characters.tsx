import { useEffect, useRef } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { GlitchContent } from '../../components/Button/GlitchContent'
import { CharacterCard } from '../../components/CharacterCard/CharacterCard'
import { InteractionStatus } from '../../components/InteractionStatus/InteractionStatus'
import { ReactionButton } from '../../components/ReactionButton/ReactionButton'
import { RelatedDiscussions } from '../../components/RelatedDiscussions/RelatedDiscussions'
import type { CharacterRecord } from '../../../shared/community'
import { withCharacterImage } from '../../data/characters'
import { useCommunity } from '../../api/communityContext'
import { errorMessage } from '../../api/transport'
import { useTransientStatus } from '../../hooks/useTransientStatus'
import { CharacterDilemmas } from './CharacterDilemmas'

type CharacterFilter = 'all' | 'favorites' | CharacterRecord['category']

const filters: Array<{ value: CharacterFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'favorites', label: 'Favorites' },
  { value: 'merc', label: 'Merc' },
  { value: 'rockerboy', label: 'Rockerboy' },
  { value: 'tech', label: 'Tech' },
]

export function Characters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { hash } = useLocation()
  const ratingRef = useRef<HTMLElement>(null)
  const requestedFilter = searchParams.get('filter')
  const filter = filters.find(({ value }) => value === requestedFilter)?.value ?? 'all'
  const { site: { characters, favoriteCharacters: favorites, rating, ratingAverage, poll, dilemmas }, mutate } = useCommunity()
  const { status, showStatus } = useTransientStatus()

  useEffect(() => {
    if (hash !== '#character-rating') return
    const frame = requestAnimationFrame(() => ratingRef.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [hash])

  const visibleCharacters = characters.filter(({ id, category }) =>
    filter === 'all' || (filter === 'favorites' ? favorites.includes(id) : category === filter))
  const dilemmaIds = new Set(dilemmas.map(({ id }) => id))

  const toggleFavorite = async (id: string) => {
    const character = characters.find((item) => item.id === id)
    const isFavorite = favorites.includes(id)

    if (!character) return
    try {
      await mutate('favorite', { id, selected: !isFavorite }, 'site')
      showStatus(
        isFavorite
          ? `${character.name} removed from Your Night City`
          : `${character.name} added to Your Night City`,
      )
    } catch (error) {
      showStatus(errorMessage(error))
    }
  }

  const rate = async (value: number) => {
    try {
      await mutate('rating', { rating: value }, 'site')
      showStatus(`Your rating: ${value} / 5`)
    } catch (error) {
      showStatus(errorMessage(error))
    }
  }

  return (
    <div className="figma-page figma-page--characters">
      <header className="page-title">
        <h1 className="glitch-heading glitch-heading--yellow">Characters</h1>
        <p>Select the star on a character card to add an ally to your profile.</p>
      </header>

      <section aria-label="Character catalog" className="character-toolbar" id="character-catalog" tabIndex={-1}>
        <div aria-label="Filter characters" className="filter-chips" role="group">
          {filters.map((option) => (
            <button aria-pressed={filter === option.value} className="surface-action" key={option.value} onClick={() => setSearchParams(
              option.value === 'all' ? {} : { filter: option.value }, { replace: true },
            )} type="button"><GlitchContent>{option.label}</GlitchContent></button>
          ))}
        </div>
        <p role="status">{visibleCharacters.length} {visibleCharacters.length === 1 ? 'character' : 'characters'}</p>
      </section>

      {visibleCharacters.length > 0 ? (
        <section aria-label="Character profiles" className="character-grid">
          {visibleCharacters.map((character) => {
            const dilemmaParams = new URLSearchParams(searchParams)
            dilemmaParams.set('dilemma', character.id)
            return <CharacterCard character={withCharacterImage(character)} isFavorite={favorites.includes(character.id)}
              dilemmaPath={dilemmaIds.has(character.id) ? `?${dilemmaParams.toString()}#character-dilemmas-title` : undefined}
              key={character.id} onToggleFavorite={(id) => void toggleFavorite(id)} />
          })}
        </section>
      ) : (
        <div className="collection-empty-state" role="status">
          <h2>{filter === 'favorites' ? 'No favorites yet' : 'No characters in this category'}</h2>
          {filter === 'favorites' && <p>Select the star on a character card to save it here.</p>}
          <button className="surface-action" onClick={() => setSearchParams({}, { replace: true })} type="button"><GlitchContent>View all characters</GlitchContent></button>
        </div>
      )}

      <CharacterDilemmas />

      <section aria-label="Character insights" className="character-secondary">
        <div className="favorite-prompt profile-panel">
          <h2>Fan poll</h2>
          <div className="favorite-prompt__reactions">
            {poll.map((option) => <ReactionButton key={option.id} option={option} onError={showStatus} />)}
          </div>
        </div>
        <article className="profile-panel" id="character-rating" ref={ratingRef} tabIndex={-1}>
          <h2>Community rating</h2>
          <div aria-label="Rate the character collection" className="character-rating" role="radiogroup">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                aria-label={`${value} star${value === 1 ? '' : 's'}`}
                aria-checked={rating === value}
                className={`surface-action${value <= rating ? ' is-active' : ''}`}
                key={value}
                onClick={() => void rate(value)}
                role="radio"
                type="button"
              >
                <GlitchContent><span aria-hidden="true">★</span></GlitchContent>
              </button>
            ))}
          </div>
          <p>{rating ? `Your rating: ${rating} / 5` : ratingAverage === null ? 'No community ratings yet' : `${ratingAverage.toFixed(1)} / 5 community average`}</p>
        </article>
      </section>

      <RelatedDiscussions favoriteCharacterIds={favorites} />
      <InteractionStatus status={status} />
    </div>
  )
}
