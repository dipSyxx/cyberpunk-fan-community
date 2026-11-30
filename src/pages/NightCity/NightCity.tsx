import { useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import japantownImage from '../../assets/images/japantown.jpeg'
import { GlitchContent } from '../../components/Button/GlitchContent'
import { InteractionStatus } from '../../components/InteractionStatus/InteractionStatus'
import { RelatedDiscussions } from '../../components/RelatedDiscussions/RelatedDiscussions'
import { useCommunity } from '../../api/communityContext'
import { errorMessage } from '../../api/transport'
import { districtJournalPath } from '../../data/districtJournal'
import { useTransientStatus } from '../../hooks/useTransientStatus'

export function NightCity() {
  const [searchParams, setSearchParams] = useSearchParams()
  const showSaved = searchParams.get('filter') === 'saved'
  const { site: { districts, profile, savedDistricts }, mutate } = useCommunity()
  const { status, showStatus } = useTransientStatus()
  const [pendingDistrictIds, setPendingDistrictIds] = useState<string[]>([])
  const savedFilterRef = useRef<HTMLButtonElement>(null)
  const saved = districts.filter(({ id }) => savedDistricts.includes(id))
  const visibleDistricts = showSaved ? saved : districts
  const districtCount = `${visibleDistricts.length} ${showSaved ? 'saved ' : ''}${visibleDistricts.length === 1 ? 'district' : 'districts'}`

  const toggleDistrict = async (id: string) => {
    const district = districts.find((item) => item.id === id)
    const isSaved = savedDistricts.includes(id)

    if (!district || pendingDistrictIds.includes(id)) return
    if (!profile) {
      showStatus('Log in to save districts.')
      return
    }

    setPendingDistrictIds((current) => [...current, id])
    try {
      await mutate('district', { id, selected: !isSaved }, 'site')
      showStatus(
        isSaved
          ? `${district.name} removed from saved districts.`
          : `${district.name} saved.`,
      )
      if (showSaved && isSaved) savedFilterRef.current?.focus({ preventScroll: true })
    } catch (error) {
      showStatus(errorMessage(error))
    } finally {
      setPendingDistrictIds((current) => current.filter((pendingId) => pendingId !== id))
    }
  }

  return (
    <div className="figma-page figma-page--night-city">
      <header className="night-city-hero">
        <div className="night-city-hero__copy">
          <h1 className="glitch-heading glitch-heading--yellow">Night City</h1>
          <p>Explore the districts, save your favorite places, and keep track of what you find in your journals.</p>
        </div>
        <figure className="night-city-feature">
          <img alt="A crowded Japantown festival beneath neon lanterns" src={japantownImage} />
          <figcaption>Japantown <span>Westbrook</span></figcaption>
        </figure>
      </header>

      <section aria-labelledby="district-catalog-title" className="district-catalog">
        <div className="district-catalog__heading">
          <h2 id="district-catalog-title">Explore districts</h2>
          <p role="status">{districtCount}{!showSaved && profile && ` · ${saved.length} saved`}</p>
        </div>
        <div aria-label="Filter districts" className="filter-chips" role="group">
          <button aria-pressed={!showSaved} className="surface-action" onClick={() => setSearchParams({}, { replace: true })} type="button">
            <GlitchContent>All districts</GlitchContent>
          </button>
          <button aria-pressed={showSaved} className="surface-action" onClick={() => setSearchParams({ filter: 'saved' }, { replace: true })}
            ref={savedFilterRef} type="button">
            <GlitchContent>Saved districts</GlitchContent>
          </button>
        </div>

        {visibleDistricts.length > 0 ? (
          <div className="district-grid">
            {visibleDistricts.map((district) => {
              const isSaved = savedDistricts.includes(district.id)
              const pending = pendingDistrictIds.includes(district.id)
              return (
                <article className={`district-card district-card--${district.id}`} key={district.id}>
                  <div className="district-card__copy">
                    <h3>{district.name}</h3>
                    <p>{district.description}</p>
                  </div>
                  <div className="district-card__actions">
                    <Link aria-label={`${district.name} journal`} className="surface-action"
                      state={{ fromSaved: showSaved }} to={districtJournalPath(district.id)}>
                      <GlitchContent>Open journal <span aria-hidden="true">→</span></GlitchContent>
                    </Link>
                    <button aria-label={`${isSaved ? 'Remove' : 'Save'} ${district.name} ${isSaved ? 'from' : 'to'} saved districts`}
                      aria-pressed={isSaved} className="surface-action district-card__save" disabled={pending}
                      onClick={() => void toggleDistrict(district.id)} type="button">
                      <GlitchContent>
                        <span aria-hidden="true">{isSaved ? '★' : '☆'}</span> {pending ? 'Saving…' : isSaved ? 'Saved' : 'Save'}
                      </GlitchContent>
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="district-catalog__empty">
            <h3>{showSaved ? 'No saved districts yet' : 'No districts available'}</h3>
            {showSaved && (profile ? (
              <>
                <p>Save a district to find its journal here.</p>
                <button className="surface-action" onClick={() => setSearchParams({}, { replace: true })} type="button">
                  <GlitchContent>Browse all districts <span aria-hidden="true">→</span></GlitchContent>
                </button>
              </>
            ) : (
              <>
                <p>Log in to save districts to your profile.</p>
                <Link className="surface-action" to="/profile"><GlitchContent>Open my profile <span aria-hidden="true">→</span></GlitchContent></Link>
              </>
            ))}
          </div>
        )}
      </section>

      <RelatedDiscussions savedDistrictIds={savedDistricts} />

      <InteractionStatus status={status} />
    </div>
  )
}
