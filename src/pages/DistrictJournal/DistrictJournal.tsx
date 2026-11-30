import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import { ActionButton } from '../../components/Button/Button'
import { exportDistrictEntry, journalNoteLimit, readDistrictEntry, type DistrictJournalEntry } from '../../data/districtJournal'
import type { District, DistrictJournal as JournalData } from '../../../shared/community'
import { useCommunity, useResource } from '../../api/communityContext'
import { useFeedbackAction } from '../../api/useFeedbackAction'
import { DistrictCollections } from './DistrictCollections'
import { FindingChecks } from './FindingChecks'
import { GlitchContent } from '../../components/Button/GlitchContent'

const dateFormatter = new Intl.DateTimeFormat('en', { dateStyle: 'medium' })

export function DistrictJournal() {
  const { districtId } = useParams()
  const { site: { districts } } = useCommunity()
  const district = districts.find(({ id }) => id === districtId)
  return district ? <Journal key={district.id} district={district} /> : <Navigate to="/night-city" replace />
}

function Journal({ district }: { district: District }) {
  const { state } = useLocation()
  const fromSaved = state?.fromSaved === true
  const { site: { profile } } = useCommunity()
  const resource = useResource<JournalData>(profile ? `journal/${district.id}` : null)
  const entries = resource.value?.entries ?? []
  const [draft, setDraft] = useState(() =>
    typeof state?.note === 'string' ? state.note.slice(0, journalNoteLimit) : '',
  )
  const [preview, setPreview] = useState<DistrictJournalEntry | null>(null)
  const { message, setMessage, save, busy } = useFeedbackAction()
  const [reading, setReading] = useState(false)
  const fileInput = useRef<HTMLInputElement>(null)

  const addNote = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const note = draft.trim()
    if (!note || note.length > journalNoteLimit) {
      setMessage(`Write a note of up to ${journalNoteLimit} characters.`)
      return
    }

    if (await save('journal-note', { districtId: district.id, note }, 'Note added to the district journal.')) setDraft('')
  }

  async function importNote(entry: DistrictJournalEntry) {
    if (await save('import-note', { districtId: district.id, entry }, 'Note added to the district journal.')) setPreview(null)
  }

  const loadFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ''
    if (!file) return

    setPreview(null)
    setMessage('')
    if (file.size > 4096) {
      setMessage('That file is too large for a district note.')
      return
    }

    setReading(true)
    try {
      const data: unknown = JSON.parse(await file.text())
      const entry = readDistrictEntry(data, district.id)
      if (!entry) {
        setMessage(`Choose a valid note file for ${district.name}.`)
      } else if (entries.some(({ id }) => id === entry.id)) {
        setMessage('This note is already in your district journal.')
      } else {
        setPreview(entry)
        setMessage('Review the imported note before adding it.')
      }
    } catch {
      setMessage('Could not read that note file.')
    } finally {
      setReading(false)
    }
  }

  const download = (entry: DistrictJournalEntry) => {
    const objectUrl = URL.createObjectURL(exportDistrictEntry(district.id, entry))
    const link = document.createElement('a')
    link.href = objectUrl
    link.download = `${district.id}-${entry.id}.json`
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
  }

  return (
    <div className="figma-page district-journal-page">
      <header className="page-title">
        <Link className="surface-action" to={fromSaved ? '/night-city?filter=saved' : '/night-city'}>
          <GlitchContent><span aria-hidden="true">←</span> {fromSaved ? 'Back to saved districts' : 'Back to districts'}</GlitchContent>
        </Link>
        <h1 className="glitch-heading glitch-heading--yellow">{district.name} journal</h1>
        <p>Keep private notes or exchange individual note files with friends.</p>
      </header>

      <div className="district-journal-layout">
        <section aria-labelledby="district-notes-title" className="outing-journal">
          <h2 id="district-notes-title">District notes</h2>
          {!profile ? <p>Log in to view and add your district notes.</p>
            : resource.loading ? <p role="status">Loading notes…</p>
            : resource.error ? <div role="alert">{resource.error.message} <button className="surface-action" onClick={resource.retry} type="button"><GlitchContent>Retry</GlitchContent></button></div>
            : entries.length > 0 ? (
            <ol>
              {entries.map((entry) => (
                <li key={entry.id}>
                  <p className="outings__meta">
                    {entry.imported ? 'Imported' : 'Your note'} · <time dateTime={entry.createdAt}>
                      {dateFormatter.format(new Date(entry.createdAt))}
                    </time>
                  </p>
                  <p>{entry.note}</p>
                  <ActionButton onClick={() => download(entry)} variant="secondary">Export note</ActionButton>
                </li>
              ))}
            </ol>
          ) : <p>No notes in this district yet.</p>}
        </section>

        <div className="district-journal-tools">
          {profile && <><section aria-labelledby="district-add-title" className="journal-panel">
            <h2 id="district-add-title">Add a find</h2>
            <form className="journal-form" onSubmit={(event) => void addNote(event)}>
              <label htmlFor="district-note">Your finding</label>
              <textarea
                id="district-note"
                maxLength={journalNoteLimit}
                onChange={(event) => setDraft(event.target.value)}
                required
                rows={4}
                value={draft}
              />
              <ActionButton disabled={busy} type="submit">Add to journal</ActionButton>
            </form>
          </section>

          <section aria-labelledby="district-import-title" className="journal-panel">
            <h2 id="district-import-title">Import a friend’s note</h2>
            <input accept=".json,application/json" aria-label="District note file" hidden onChange={loadFile} ref={fileInput} type="file" />
            <ActionButton disabled={reading} onClick={() => fileInput.current?.click()} variant="secondary">Choose note file</ActionButton>
            {preview && (
              <div className="journal-panel journal-panel--preview">
                <h3>Import preview</h3>
                <p>{preview.note}</p>
                <div className="outings__actions">
                  <ActionButton disabled={busy} onClick={() => void importNote(preview)}>Add imported note</ActionButton>
                  <ActionButton onClick={() => {
                    setPreview(null)
                    setMessage('Import discarded.')
                  }} variant="secondary">Discard</ActionButton>
                </div>
              </div>
            )}
          </section></>}
          <p className="district-journal-status" role="status">{message}</p>
          <FindingChecks checks={resource.value?.checks ?? []} districtId={district.id} entries={entries} />
          <DistrictCollections collections={resource.value?.collections ?? []} districtId={district.id} entries={entries} />
        </div>
      </div>
    </div>
  )
}
