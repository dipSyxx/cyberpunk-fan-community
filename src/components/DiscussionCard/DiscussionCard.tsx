import type { Discussion } from '../../../shared/community'
import { useCommunity } from '../../api/communityContext'
import { errorMessage } from '../../api/transport'
import { GlitchContent } from '../Button/GlitchContent'

export function HighlightedText({ text, pattern }: { text: string, pattern: RegExp | undefined }) {
  if (!pattern) return text
  return text.split(pattern).map((part, index) => index % 2 ? <mark key={index}>{part}</mark> : part)
}

interface DiscussionCardProps {
  discussion: Discussion
  highlight?: RegExp
  onFeedback: (message: string) => void
  onOpenReply: () => void
}

const postDate = new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' })

export function DiscussionCard({ discussion, highlight, onFeedback, onOpenReply }: DiscussionCardProps) {
  const { mutate } = useCommunity()
  const { liked, likes } = discussion
  const replyCountLabel = `${discussion.replies} ${discussion.replies === 1 ? 'reply' : 'replies'}`

  const handleLike = async () => {
    try {
      await mutate('like', { id: discussion.id, selected: !liked }, 'site')
      onFeedback(liked ? 'Discussion like removed' : 'Discussion liked')
    } catch (error) {
      onFeedback(errorMessage(error))
    }
  }

  return (
    <article className={`discussion-card discussion-card--${discussion.accent} discussion-card--feed`}>
      <div className="discussion-card__meta">
        <p className="discussion-card__author">@<HighlightedText text={discussion.author} pattern={highlight} /></p>
        <time dateTime={discussion.createdAt}>{postDate.format(new Date(discussion.createdAt))}</time>
        <span className="discussion-card__tag"><HighlightedText text={discussion.tag} pattern={highlight} /></span>
      </div>
      <h2>
        <button aria-haspopup="dialog" className="discussion-card__title-action" onClick={onOpenReply} type="button">
          <GlitchContent><HighlightedText text={discussion.title} pattern={highlight} /></GlitchContent>
        </button>
      </h2>
      <p className="discussion-card__excerpt"><HighlightedText text={discussion.excerpt} pattern={highlight} /></p>
      <div className="discussion-card__actions">
        <button aria-label={`${liked ? 'Unlike' : 'Like'} discussion. ${likes} likes`} aria-pressed={liked}
          className={liked ? 'is-active' : undefined} onClick={() => void handleLike()} type="button">
          <GlitchContent><span aria-hidden="true">♥</span> {likes}</GlitchContent>
        </button>
        <button aria-haspopup="dialog" aria-label={`Open replies, ${replyCountLabel}`} className="discussion-card__reply-toggle" onClick={onOpenReply} type="button">
          <GlitchContent>{replyCountLabel} <span aria-hidden="true">→</span></GlitchContent>
        </button>
      </div>
    </article>
  )
}
