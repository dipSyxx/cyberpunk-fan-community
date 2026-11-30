import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCommunity } from '../../api/communityContext'
import { errorMessage } from '../../api/transport'
import { AuthDialog, type AuthMode } from '../../components/Auth/AuthDialog'
import { LegacyImport } from '../../components/Auth/LegacyImport'
import { InteractionStatus } from '../../components/InteractionStatus/InteractionStatus'
import { districtJournalPath } from '../../data/districtJournal'
import { useTransientStatus } from '../../hooks/useTransientStatus'
import { GlitchContent } from '../../components/Button/GlitchContent'

export function Profile() {
  const { site: { profile, characters, districts, favoriteCharacters, savedDistricts, rating, discussions }, mutate } = useCommunity()
  const [authMode, setAuthMode] = useState<AuthMode | null>(null)
  const [savingPreference, setSavingPreference] = useState(false)
  const { status, showStatus } = useTransientStatus()
  const { hash } = useLocation()
  const username = profile?.username
  const activityHeading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (hash !== '#profile-activity' || !username) return
    const frame = requestAnimationFrame(() => activityHeading.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [hash, username])

  if (!profile) return (
    <div className="figma-page figma-page--profile">
      <header className="page-title"><h1 className="glitch-heading glitch-heading--yellow">My profile</h1></header>
      <section className="profile-panel">
        <h2>Save your Night City</h2>
        <p>Log in to see your saved characters, districts, and discussion activity.</p>
        <div className="profile-actions">
          <button className="surface-action surface-action--primary" onClick={() => setAuthMode('login')} type="button"><GlitchContent>Log in</GlitchContent></button>
          <button className="surface-action" onClick={() => setAuthMode('register')} type="button"><GlitchContent>Create account</GlitchContent></button>
        </div>
      </section>
      {authMode && <AuthDialog mode={authMode} onChangeMode={setAuthMode} onClose={() => setAuthMode(null)} onAuthenticated={() => setAuthMode(null)} />}
    </div>
  )

  const favorites = characters.filter(({ id }) => favoriteCharacters.includes(id))
  const districtsSaved = districts.filter(({ id }) => savedDistricts.includes(id))
  const activity = discussions.filter((item) => item.myActivity)
  const ownPosts = activity.filter(({ mine }) => mine).length

  async function changeSpoilers(hidden: boolean) {
    if (savingPreference) return
    setSavingPreference(true)
    try {
      await mutate('spoilers', { hidden }, 'site')
      showStatus('Preference saved.')
    } catch (error) {
      showStatus(errorMessage(error))
    } finally {
      setSavingPreference(false)
    }
  }

  return (
    <div className="figma-page figma-page--profile">
      <header className="profile-identity">
        <div className="profile-identity__avatar" aria-hidden="true">{Array.from(profile.username)[0]?.toUpperCase()}</div>
        <div>
          <h1 className="glitch-heading glitch-heading--yellow">My profile</h1>
          <p>@{profile.username}</p>
        </div>
      </header>
      <dl className="profile-stats">
        <div><dt>Favorite characters</dt><dd>{favorites.length}</dd></div>
        <div><dt>Saved districts</dt><dd>{districtsSaved.length}</dd></div>
        <div><dt>Your discussions</dt><dd>{ownPosts}</dd></div>
      </dl>

      <div className="profile-grid">
        <section className="profile-panel">
          <h2>Favorite characters</h2>
          {favorites.length ? <ul className="profile-collection">{favorites.map(({ id, name }) => (
            <li key={id}><Link className="surface-action" to={`/characters?filter=favorites&dilemma=${encodeURIComponent(id)}#character-dilemmas-title`}><GlitchContent>{name}</GlitchContent></Link></li>
          ))}</ul> : <p>Select the star on a character card to save it here.</p>}
          <Link className="surface-action" to={favorites.length ? '/characters?filter=favorites' : '/characters'}>
            <GlitchContent>{favorites.length ? 'View favorites' : 'Browse characters'} <span aria-hidden="true">→</span></GlitchContent>
          </Link>
        </section>
        <section className="profile-panel">
          <h2>Saved districts</h2>
          {districtsSaved.length ? <ul className="profile-collection">{districtsSaved.map(({ id, name }) => (
            <li key={id}><Link className="surface-action" to={districtJournalPath(id)}><GlitchContent>{name} journal</GlitchContent></Link></li>
          ))}</ul> : <p>Save districts from Night City to find their journals here.</p>}
          <Link className="surface-action" to={districtsSaved.length ? '/night-city?filter=saved' : '/night-city'}>
            <GlitchContent>{districtsSaved.length ? 'View saved districts' : 'Explore Night City'} <span aria-hidden="true">→</span></GlitchContent>
          </Link>
        </section>
        <section className="profile-panel" aria-labelledby="profile-activity">
          <h2 id="profile-activity" ref={activityHeading} tabIndex={-1}>Recent activity</h2>
          {activity.length ? (
            <ul className="profile-activity">
              {activity.slice(0, 6).map(({ id, mine, title, spoiler }) => (
                <li key={id}>
                  <Link className="activity-link" to={`/community?thread=${encodeURIComponent(id)}`}>
                    <GlitchContent>{profile.hideSpoilers && spoiler ? 'Hidden story discussion' : title}</GlitchContent>
                  </Link>
                  <span>{mine ? 'Your post' : 'You replied'}</span>
                </li>
              ))}
            </ul>
          ) : <p>Your posts and the discussions you reply to will appear here.</p>}
          <Link className="surface-action" to="/community"><GlitchContent>Open Community <span aria-hidden="true">→</span></GlitchContent></Link>
        </section>
        <section className="profile-panel">
          <h2>Preferences</h2>
          <label className="community-spoiler-toggle">
            <input checked={profile.hideSpoilers} disabled={savingPreference}
              onChange={(event) => void changeSpoilers(event.target.checked)} type="checkbox" />
            <span>Hide story spoilers</span>
          </label>
          {rating > 0 && <p>Your character collection rating is {rating} / 5.</p>}
          <Link className="surface-action" to="/characters#character-rating"><GlitchContent>Rate the character collection</GlitchContent></Link>
        </section>
      </div>
      <LegacyImport username={profile.username} />
      <InteractionStatus status={status} />
    </div>
  )
}
