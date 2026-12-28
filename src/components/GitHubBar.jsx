import { useEffect, useState } from 'react'

const CACHE_KEY = 'github-stats'
const CACHE_TTL_MS = 60 * 60 * 1000
const PROFILE_URL = 'https://github.com/kyiithelord'

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    return Date.now() - data.ts < CACHE_TTL_MS ? data : null
  } catch {
    return null
  }
}

export default function GitHubBar() {
  const [stats, setStats] = useState(() => readCache())
  const [display, setDisplay] = useState({ stars: 0, repos: 0 })
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (stats) return undefined
    let cancelled = false

    async function load() {
      try {
        const headers = { Accept: 'application/vnd.github+json' }
        const userResponse = await fetch('https://api.github.com/users/kyiithelord', { headers })
        if (!userResponse.ok) throw new Error('user request failed')
        const user = await userResponse.json()

        let starTotal = 0
        for (let page = 1; page <= 2; page += 1) {
          const reposResponse = await fetch(
            `https://api.github.com/users/kyiithelord/repos?per_page=100&page=${page}&type=owner`,
            { headers },
          )
          if (!reposResponse.ok) break
          const repos = await reposResponse.json()
          starTotal += repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0)
          if (repos.length < 100) break
        }

        if (cancelled) return
        const data = { stars: starTotal, repos: user.public_repos, ts: Date.now() }
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify(data))
        } catch {
          void 0
        }
        setStats(data)
      } catch {
        if (!cancelled) setStats(null)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [stats])

  /* Count-up roll when the stats land, like Leon's specimen figures */
  useEffect(() => {
    if (!stats) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay({ stars: stats.stars, repos: stats.repos })
      return undefined
    }
    let raf = 0
    const start = performance.now()
    const duration = 1200
    function tick(now) {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay({
        stars: Math.round(stats.stars * eased),
        repos: Math.round(stats.repos * eased),
      })
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    /* Safety net: if rAF is throttled (background tab), land on the final values */
    const fallback = window.setTimeout(() => setDisplay({ stars: stats.stars, repos: stats.repos }), 1400)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(fallback)
    }
  }, [stats])

  async function copyProfile() {
    try {
      await navigator.clipboard.writeText(PROFILE_URL)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = PROFILE_URL
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      try {
        document.execCommand('copy')
      } catch {
        void 0
      }
      ta.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  if (!stats) return null

  return (
    <div className="github-stats">
      <div className="shell">
        <div className="github-stats-grid">
          <div className="github-stat">
            <p className="github-stat-num">{display.stars.toLocaleString()}</p>
            <p className="github-stat-caption">GitHub stars</p>
          </div>
          <div className="github-stat">
            <p className="github-stat-num">{display.repos.toLocaleString()}</p>
            <p className="github-stat-caption">Public repositories</p>
          </div>
        </div>
        <div className="github-stats-links">
          <span className="github-copy-pill">
            <span>github.com/kyiithelord</span>
            <button
              type="button"
              className="github-copy-btn"
              onClick={copyProfile}
              aria-label={copied ? 'Copied' : 'Copy GitHub profile URL'}
            >
              {copied ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="9" y="9" width="13" height="13" rx="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              )}
            </button>
          </span>
          <a className="github-text-link" href="https://lesson-relay-kyiithelords-projects.vercel.app/" target="_blank" rel="noopener noreferrer">
            lessonrely.app <span className="arrow" aria-hidden="true">↗</span>
          </a>
          <a className="github-text-link" href="https://github.com/kyiithelord/LessonRelay">
            Repository <span className="arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  )
}
