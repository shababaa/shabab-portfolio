import { useEffect, useRef, useState } from 'react'
import { ThemeToggle } from '../../components/ThemeToggle'
import { MapBackdrop } from './MapBackdrop'
import { experience, profile, projects } from '../../data/profile'
import { useTheme } from '../../lib/hooks'
import './field.css'

const featuredIds = ['chalktrace', 'vectorforge', 'market', 'docuedit', 'skylink']
const oneLiners: Record<string, string> = {
  uhn: 'Building UHN Research’s intranet for over 5000 researchers and scientists.',
  zomp: 'Making documentation faster to publish and easier to search.',
  codeninjas: 'Making student check-ins faster and more reliable.',
  chalktrace: 'Finding handwritten ideas and explanations in lecture videos.',
  vectorforge: 'Searching code and documents by meaning at scale.',
  market: 'Building a durable database engine from scratch in Go.',
  docuedit: 'Turning code into collaborative, editable documentation.',
  skylink: 'Catching flight-planning regressions in a simulated drone fleet.',
}
const featured = featuredIds
  .map((id) => projects.find((project) => project.id === id))
  .filter((project): project is (typeof projects)[number] => Boolean(project))

const index = [
  ...experience.map((job) => ({
    id: job.id,
    label: job.short,
    description: oneLiners[job.id],
    when: job.when,
    group: 'Work' as const,
  })),
  ...featured.map((project) => ({
    id: project.id,
    label: project.name,
    description: oneLiners[project.id],
    when: project.year,
    group: 'Projects' as const,
  })),
]

export function Field() {
  const { theme, toggle } = useTheme()
  const [selected, setSelected] = useState<string | null>(null)
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({})
  const note = useRef<HTMLElement | null>(null)
  const field = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const element = field.current
    if (!element) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    let frame = 0
    let currentX = 50
    let currentY = 50
    let targetX = 50
    let targetY = 50

    const animate = () => {
      currentX += (targetX - currentX) * 0.15
      currentY += (targetY - currentY) * 0.15
      element.style.setProperty('--map-x', `${currentX}%`)
      element.style.setProperty('--map-y', `${currentY}%`)
      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        frame = window.requestAnimationFrame(animate)
      } else {
        frame = 0
      }
    }
    const onMove = (event: PointerEvent) => {
      if (motion.matches || !finePointer.matches || event.pointerType === 'touch') return
      const bounds = element.getBoundingClientRect()
      targetX = ((event.clientX - bounds.left) / bounds.width) * 100
      targetY = ((event.clientY - bounds.top) / bounds.height) * 100
      element.style.setProperty('--map-active', '1')
      if (!frame) frame = window.requestAnimationFrame(animate)
    }
    const onLeave = () => element.style.setProperty('--map-active', '0')
    const onPreferenceChange = () => {
      if (motion.matches || !finePointer.matches) onLeave()
    }
    element.addEventListener('pointermove', onMove)
    element.addEventListener('pointerleave', onLeave)
    motion.addEventListener('change', onPreferenceChange)
    finePointer.addEventListener('change', onPreferenceChange)
    return () => {
      element.removeEventListener('pointermove', onMove)
      element.removeEventListener('pointerleave', onLeave)
      motion.removeEventListener('change', onPreferenceChange)
      finePointer.removeEventListener('change', onPreferenceChange)
      window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (note.current) note.current.scrollTop = 0
  }, [selected])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target
      if (target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable="true"]')) {
        return
      }
      if (event.key === 'Escape') {
        setSelected(null)
        return
      }
      // Leave arrow keys inside the note available for scrolling its content.
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (target instanceof HTMLElement && target.closest('.field__note')) return
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
      event.preventDefault()
      const ids = index.map((row) => row.id)
      const current = selected ? ids.indexOf(selected) : -1
      const delta = event.key === 'ArrowDown' ? 1 : -1
      const next =
        current === -1
          ? delta > 0
            ? 0
            : ids.length - 1
          : (current + delta + ids.length) % ids.length
      const id = ids[next]
      setSelected(id)
      buttons.current[id]?.focus({ preventScroll: true })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  const job = experience.find((item) => item.id === selected)
  const project = featured.find((item) => item.id === selected)
  const reading = selected === 'reading'

  return (
    <main className="field" ref={field}>
      <MapBackdrop />
      <header className="field__side">
        <div>
          <h1>{profile.name}</h1>
          <p className="field__meta">
            Management Engineering, Waterloo · {profile.grad} · {profile.location}
          </p>
          {profile.notes.map((line) => (
            <p key={line} className="field__line">
              {line}
            </p>
          ))}
        </div>

        <nav className="index" aria-label="Work and projects">
          {index.map((row, i) => {
            const showGroup = i === 0 || index[i - 1].group !== row.group
            const open = selected === row.id
            return (
              <div key={row.id} className="index__row">
                {showGroup && <p className="index__group">{row.group}</p>}
                <button
                  type="button"
                  ref={(node) => {
                    buttons.current[row.id] = node
                  }}
                  className={open ? 'is-open' : undefined}
                  aria-current={open ? 'true' : undefined}
                  aria-controls="field-note"
                  onClick={() => setSelected((current) => (current === row.id ? null : row.id))}
                >
                  <span className="index__label">{row.label}</span>
                  <span className="index__description">{row.description}</span>
                  <span className="index__when">{row.when}</span>
                </button>
              </div>
            )
          })}
        </nav>
      </header>

      <div className="field__corner">
        <nav className="field__links" aria-label="Contact">
          <a href={profile.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </nav>
        <ThemeToggle theme={theme} onToggle={toggle} />
      </div>

      <section
        id="field-note"
        ref={note}
        className="field__note"
        tabIndex={0}
        aria-label={job ? `${job.org} experience` : project ? `${project.name} project` : reading ? 'Currently reading' : 'Personal note'}
      >
        <div className="note__content" aria-live="polite" aria-atomic="true">
          {job ? (
            <>
              <p className="note__kicker">{job.title}</p>
              <h2>{job.org}</h2>
              <p className="note__when">
                {job.when} · {job.where}
              </p>
              <p>{job.summary}</p>
              <ul>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </>
          ) : project ? (
            <>
              <p className="note__kicker">Project</p>
              <h2>{project.name}</h2>
              <p className="note__when">{project.year}</p>
              <p>{project.story}</p>
              <p className="note__metric">{project.metrics.join(' · ')}</p>
              <a className="note__link" href={project.href} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </>
          ) : reading ? (
            <>
              <p className="note__kicker">Currently reading</p>
              <div className="reading-grid">
                {profile.reading.map((book) => (
                  <figure key={book.title} className="reading-card">
                    <img src={book.cover} alt="" />
                    <figcaption>{book.title}</figcaption>
                  </figure>
                ))}
              </div>
            </>
          ) : (
            <>
              <p className="note__kicker">Personal note</p>
              <h2>{profile.personalNote.title}</h2>
              <p className="note__personal">
                Beyond engineering, I spend my time with{' '}
                <button className="note__inline-link" type="button" onClick={() => setSelected('reading')}>
                  sprawling stories
                </button>
                , peaceful hikes, and the occasional machine learning rabbit hole.
              </p>
            </>
          )}
        </div>
      </section>
    </main>
  )
}
