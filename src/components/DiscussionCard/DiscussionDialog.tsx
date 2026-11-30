import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { Discussion, Reply } from '../../../shared/community'
import { useCommunity, useResource } from '../../api/communityContext'
import { errorMessage } from '../../api/transport'
import { HighlightedText } from './DiscussionCard'
import { isDiscussionBackdrop } from './dialogBackdrop'
import { GlitchContent } from '../Button/GlitchContent'

interface DiscussionDialogProps {
  discussion: Discussion
  hidden: boolean
  highlight?: RegExp
  onClose: () => void
  onReveal: () => void
}

export function DiscussionDialog({ discussion, hidden, highlight, onClose, onReveal }: DiscussionDialogProps) {
  const { site: { profile }, mutate } = useCommunity()
  const replies = useResource<Reply[]>(hidden ? null : 'replies/' + discussion.id)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const threadRef = useRef<HTMLDivElement>(null)
  const pressedBackdrop = useRef(false)
  const previousReplyCount = useRef<number | null>(null)
  const [draft, setDraft] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const opener = document.activeElement
    const originalOverflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = originalOverflow
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [hidden])

  useEffect(() => {
    if (previousReplyCount.current === null || !replies.value || replies.value.length <= previousReplyCount.current) return
    const thread = threadRef.current
    if (thread) thread.scrollTop = thread.scrollHeight
    previousReplyCount.current = null
  }, [replies.value])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = draft.trim()
    if (!text || sending) return
    setSending(true)
    previousReplyCount.current = replies.value?.length ?? discussion.replies
    try {
      await mutate('reply', { discussionId: discussion.id, text }, 'all')
      setDraft('')
      setMessage('Reply published.')
    } catch (error) {
      previousReplyCount.current = null
      setMessage(errorMessage(error))
    } finally {
      setSending(false)
    }
  }

  return (
    <dialog aria-labelledby="thread-dialog-title" className="reply-dialog" ref={dialogRef}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onPointerDown={(event) => { pressedBackdrop.current = isDiscussionBackdrop(event) }}
      onClick={(event) => {
        if (pressedBackdrop.current && isDiscussionBackdrop(event)) onClose()
        pressedBackdrop.current = false
      }}>
      <div className="reply-dialog__content">
        <header className="reply-dialog__heading">
          <h2 id="thread-dialog-title" ref={headingRef} tabIndex={-1}>
            {hidden ? 'Story spoilers' : <HighlightedText text={discussion.title} pattern={highlight} />}
          </h2>
          <button aria-label="Close reply dialog" className="surface-action" onClick={onClose} type="button"><GlitchContent>Close</GlitchContent></button>
        </header>
        {hidden ? (
          <div className="reply-dialog__thread">
            <p>This discussion contains story spoilers.</p>
            <button className="surface-action" onClick={onReveal} type="button"><GlitchContent>Reveal discussion</GlitchContent></button>
          </div>
        ) : (
          <>
            <div aria-label="Discussion and replies" className="reply-dialog__thread" ref={threadRef} role="region" tabIndex={0}>
              <div className="reply-dialog__discussion">
                <p className="reply-dialog__author">@<HighlightedText text={discussion.author} pattern={highlight} /></p>
                <p className="reply-dialog__excerpt"><HighlightedText text={discussion.excerpt} pattern={highlight} /></p>
              </div>
              <h3>Replies <span>{discussion.replies}</span></h3>
              {replies.loading && <p role="status">Loading replies…</p>}
              {replies.error && (
                <p role="alert">{replies.error.message} <button className="surface-action" type="button" onClick={replies.retry}><GlitchContent>Retry</GlitchContent></button></p>
              )}
              {replies.value && (replies.value.length ? (
                <ul aria-label="Replies" className="reply-dialog__replies">
                  {replies.value.map((reply) => <li key={reply.id}><strong>@{reply.author}</strong><p>{reply.text}</p></li>)}
                </ul>
              ) : <p>No replies yet.</p>)}
            </div>
            {profile ? (
              <form className="reply-dialog__form" onSubmit={(event) => void submit(event)}>
                <label htmlFor="thread-reply">Your reply</label>
                <textarea id="thread-reply" maxLength={240} onChange={(event) => { setDraft(event.target.value); setMessage('') }}
                  placeholder="Add to the discussion" required rows={2} value={draft} />
                <button className="surface-action surface-action--primary" disabled={sending || !draft.trim()} type="submit">
                  <GlitchContent>{sending ? 'Posting…' : 'Post reply'}</GlitchContent>
                </button>
                {message && <p className="reply-dialog__status" role="status">{message}</p>}
              </form>
            ) : <p className="reply-dialog__guest">Log in to post a reply.</p>}
          </>
        )}
      </div>
    </dialog>
  )
}
