import { useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { DiscussionCard, HighlightedText } from '../../components/DiscussionCard/DiscussionCard'
import { DiscussionDialog } from '../../components/DiscussionCard/DiscussionDialog'
import { isDiscussionBackdrop } from '../../components/DiscussionCard/dialogBackdrop'
import { InteractionStatus } from '../../components/InteractionStatus/InteractionStatus'
import type { Discussion } from '../../../shared/community'
import { useCommunity } from '../../api/communityContext'
import { errorMessage } from '../../api/transport'
import { useTransientStatus } from '../../hooks/useTransientStatus'
import { GlitchContent } from '../../components/Button/GlitchContent'

const pageSize = 8
const maxQueryLength = 120

export function Community() {
  const { site: { profile, discussions: feed }, mutate } = useCommunity()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedBackdrop = useRef(false)
  const feedHeadingRef = useRef<HTMLHeadingElement>(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const activeThread = searchParams.get('thread')
  const activeDiscussion = feed.find(({ id }) => id === activeThread)
  const [guestHideSpoilers, setGuestHideSpoilers] = useState(true)
  const hideSpoilers = profile?.hideSpoilers ?? guestHideSpoilers
  const [revealedDiscussions, setRevealedDiscussions] = useState<string[]>([])
  const [sending, setSending] = useState(false)
  const [submissionError, setSubmissionError] = useState('')
  const { status, showStatus } = useTransientStatus()
  const myActivity = feed.filter(({ myActivity }) => myActivity)
  const isHidden = (discussion: Discussion) =>
    hideSpoilers && discussion.spoiler && !revealedDiscussions.includes(discussion.id)
  const query = (searchParams.get('q') ?? '').slice(0, maxQueryLength)
  const terms = [...new Set(query.trim().toLowerCase().split(/\s+/).filter(Boolean))]
  const highlight = terms.length ? new RegExp(
    '(' + terms.sort((a, b) => b.length - a.length).map((term) => term.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&')).join('|') + ')', 'giu',
  ) : undefined
  const results = feed.filter((post) => {
    const searchable = (isHidden(post) ? [post.author, post.tag] : [post.title, post.excerpt, post.author, post.tag]).join(' ').toLowerCase()
    return terms.every((term) => searchable.includes(term))
  })
  const pageCount = Math.max(1, Math.ceil(results.length / pageSize))
  const pageParam = searchParams.get('page') ?? ''
  const page = /^\d+$/.test(pageParam) ? Math.min(pageCount, Math.max(1, Number(pageParam))) : 1
  const start = (page - 1) * pageSize
  const displayed = results.slice(start, start + pageSize)
  const pageNumbers = [...new Set([1, pageCount, page - 1, page, page + 1])]
    .filter((number) => number >= 1 && number <= pageCount).sort((a, b) => a - b)

  function setQuery(value: string) {
    const params = new URLSearchParams(searchParams)
    if (value) params.set('q', value)
    else params.delete('q')
    params.delete('page')
    setSearchParams(params, { replace: true })
  }

  function selectThread(id: string | null) {
    const params = new URLSearchParams(searchParams)
    if (id) params.set('thread', id)
    else params.delete('thread')
    setSearchParams(params, { replace: true })
  }

  function selectPage(nextPage: number) {
    if (nextPage === page) return
    const params = new URLSearchParams(searchParams)
    if (nextPage === 1) params.delete('page')
    else params.set('page', String(nextPage))
    setSearchParams(params)
    feedHeadingRef.current?.focus({ preventScroll: true })
    feedHeadingRef.current?.scrollIntoView({ block: 'start' })
  }

  function reveal(id: string) {
    setRevealedDiscussions((current) => [...current, id])
  }

  function closeThread() {
    selectThread(null)
    requestAnimationFrame(() => {
      if (document.activeElement === document.body) feedHeadingRef.current?.focus({ preventScroll: true })
    })
  }

  const setHideSpoilers = async (hidden: boolean) => {
    try {
      if (profile) await mutate('spoilers', { hidden }, 'site')
      else setGuestHideSpoilers(hidden)
      setRevealedDiscussions([])
    } catch (error) {
      showStatus(errorMessage(error))
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const formData = new FormData(form)
    const title = String(formData.get('title') ?? '').trim()
    const excerpt = String(formData.get('message') ?? '').trim()

    if (!title || !excerpt) return

    setSending(true)
    setSubmissionError('')
    try {
      await mutate('discussion', { title, text: excerpt, spoiler: formData.get('spoiler') === 'on' }, 'site')
      form.reset()
      dialogRef.current?.close()
      setQuery('')
      showStatus('Post published to Community')
    } catch (error) {
      setSubmissionError(errorMessage(error))
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="figma-page figma-page--community">
      <header className="page-title community-heading">
        <div className="community-heading__copy">
          <h1 className="glitch-heading glitch-heading--yellow">Community</h1>
          <p>Share your take and discover what other fans are discussing.</p>
        </div>
        <button className="surface-action surface-action--primary" onClick={() => {
          if (profile) dialogRef.current?.showModal()
          else showStatus('Log in to start a discussion.')
        }} type="button">
          <GlitchContent>+ New post</GlitchContent>
        </button>
      </header>

      <div className="community-layout">
        <section aria-label="Community discussions" className="community-feed">
          <div className="community-feed__header">
            <h2 ref={feedHeadingRef} tabIndex={-1}>Discussions</h2>
            <p role="status">{results.length ? `${start + 1}–${start + displayed.length} of ${results.length}` : '0 discussions'}</p>
          </div>
          <div className="community-controls">
            <label className="community-search">
              <span>Search discussions</span>
              <input maxLength={maxQueryLength} onChange={(event) => setQuery(event.target.value)}
                placeholder="Title, author, or topic" type="search" value={query} />
            </label>
            <label className="community-spoiler-toggle">
              <input checked={hideSpoilers} onChange={(event) => void setHideSpoilers(event.target.checked)} type="checkbox" />
              <span>Hide story spoilers</span>
            </label>
          </div>
          {activeThread && !activeDiscussion && <p role="status">This discussion isn’t available.</p>}
          {displayed.length ? (
            <div className="discussion-list">
              {displayed.map((discussion) => isHidden(discussion) ? (
                <article className="discussion-card discussion-card--spoiler" key={discussion.id}>
                  <div className="discussion-card__meta">
                    <p className="discussion-card__author">@<HighlightedText text={discussion.author} pattern={highlight} /></p>
                    <span className="discussion-card__tag"><HighlightedText text={discussion.tag} pattern={highlight} /></span>
                  </div>
                  <h2><HighlightedText text="Story spoilers" pattern={highlight} /></h2>
                  <p className="discussion-card__excerpt">Open this discussion to see its title, post and replies.</p>
                  <button className="surface-action" onClick={() => { reveal(discussion.id); selectThread(discussion.id) }} type="button">
                    <GlitchContent>Reveal discussion <span aria-hidden="true">→</span></GlitchContent>
                  </button>
                </article>
              ) : (
                <DiscussionCard discussion={discussion} highlight={highlight} key={discussion.id}
                  onFeedback={showStatus} onOpenReply={() => selectThread(discussion.id)} />
              ))}
            </div>
          ) : (
            <div className="collection-empty-state">
              <h3>{terms.length ? 'No matching discussions' : 'No discussions yet'}</h3>
              {terms.length > 0 && <button className="surface-action" onClick={() => setQuery('')} type="button"><GlitchContent>Clear search</GlitchContent></button>}
            </div>
          )}
          {pageCount > 1 && (
            <nav aria-label="Discussion pages" className="community-pagination">
              <button className="surface-action" disabled={page === 1} onClick={() => selectPage(page - 1)} type="button"><GlitchContent>Previous</GlitchContent></button>
              <ul>
                {pageNumbers.map((number, index) => (
                  <li key={number}>
                    {index > 0 && number - pageNumbers[index - 1] > 1 && <span aria-hidden="true">…</span>}
                    <button aria-current={number === page ? 'page' : undefined} aria-label={`Page ${number}`}
                      className="surface-action" onClick={() => selectPage(number)} type="button"><GlitchContent>{number}</GlitchContent></button>
                  </li>
                ))}
              </ul>
              <button className="surface-action" disabled={page === pageCount} onClick={() => selectPage(page + 1)} type="button"><GlitchContent>Next</GlitchContent></button>
            </nav>
          )}
        </section>

        <aside className="community-sidebar">
          {profile && (
            <section aria-labelledby="community-activity-title" className="community-panel community-activity">
              <h2 id="community-activity-title">My activity</h2>
              {myActivity.length ? (
                <ul>
                  {myActivity.slice(0, 3).map((discussion) => (
                    <li key={discussion.id}>
                      <button className="activity-link" onClick={() => selectThread(discussion.id)} type="button">
                        <GlitchContent>{isHidden(discussion) ? 'Hidden story discussion' : discussion.title}</GlitchContent>
                      </button>
                      <span>{discussion.mine ? 'Your post' : 'You replied'}</span>
                    </li>
                  ))}
                </ul>
              ) : <p>Your posts and replies will appear here.</p>}
              <Link className="surface-action" to="/profile#profile-activity"><GlitchContent>View profile activity <span aria-hidden="true">→</span></GlitchContent></Link>
            </section>
          )}
          <section className="community-panel">
            <h2>Community rules</h2>
            <ul><li>Respect other fans.</li><li>Mark story spoilers.</li><li>Keep discussions relevant.</li></ul>
          </section>
        </aside>
      </div>

      <InteractionStatus status={status} />
      {activeDiscussion && (
        <DiscussionDialog discussion={activeDiscussion} hidden={isHidden(activeDiscussion)} highlight={highlight}
          key={activeDiscussion.id} onClose={closeThread} onReveal={() => reveal(activeDiscussion.id)} />
      )}

      <dialog
        aria-labelledby="new-discussion-title"
        className="discussion-dialog"
        onClick={(event) => {
          if (pressedBackdrop.current && isDiscussionBackdrop(event)) event.currentTarget.close()
          pressedBackdrop.current = false
        }}
        onPointerDown={(event) => {
          pressedBackdrop.current = isDiscussionBackdrop(event)
        }}
        ref={dialogRef}
      >
        <form onSubmit={handleSubmit}>
          <div className="discussion-dialog__heading">
            <div>
              <h2 id="new-discussion-title">Start a discussion</h2>
            </div>
            <button
              aria-label="Close discussion form"
              className="surface-action"
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              <GlitchContent>Close</GlitchContent>
            </button>
          </div>
          <p className="discussion-dialog__note">
            Your post will be visible in Community.
          </p>
          <label htmlFor="discussion-title">Title</label>
          <input
            id="discussion-title"
            maxLength={80}
            name="title"
            placeholder="What is on your mind?"
            required
          />
          <label htmlFor="discussion-message">Message</label>
          <textarea
            id="discussion-message"
            maxLength={360}
            name="message"
            placeholder="Share your take with the community..."
            required
            rows={6}
          />
          <label className="discussion-dialog__spoiler">
            <input name="spoiler" type="checkbox" />
            <span>Contains story spoilers</span>
          </label>
          <div className="discussion-dialog__actions">
            <button
              className="surface-action"
              onClick={() => dialogRef.current?.close()}
              type="button"
            >
              <GlitchContent>Cancel</GlitchContent>
            </button>
            <button className="surface-action surface-action--primary" disabled={sending} type="submit">
              <GlitchContent>{sending ? 'Posting…' : 'Publish post'}</GlitchContent>
            </button>
          </div>
          {submissionError && <p role="alert">{submissionError}</p>}
        </form>
      </dialog>
    </div>
  )
}
