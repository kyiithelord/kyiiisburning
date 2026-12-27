import { useEffect, useRef, useState } from 'react'
import PropTypes from 'prop-types'

export default function CaseVideo({ src, poster, label }) {
  const videoRef = useRef(null)
  const playbackChoice = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let intersection = 0

    function updatePlayback() {
      const choice = playbackChoice.current
      const shouldPlay = !document.hidden && (
        choice === true ? intersection > 0 : choice === null && !motion.matches && intersection >= 0.3
      )

      if (shouldPlay) video.play().catch(() => {})
      else video.pause()
    }

    const observer = new IntersectionObserver(([entry]) => {
      intersection = entry.intersectionRatio
      updatePlayback()
    }, { threshold: [0, 0.3] })

    observer.observe(video)
    document.addEventListener('visibilitychange', updatePlayback)
    motion.addEventListener('change', updatePlayback)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', updatePlayback)
      motion.removeEventListener('change', updatePlayback)
      video.pause()
    }
  }, [])

  function togglePlayback() {
    const video = videoRef.current
    playbackChoice.current = video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div className="case-video">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="none"
        muted
        loop
        playsInline
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />
      <button className="case-video-toggle" type="button" aria-label={`${playing ? 'Pause' : 'Play'} ${label}`} onClick={togglePlayback}>
        <span className="case-video-icon" data-playing={playing} aria-hidden="true" />
      </button>
    </div>
  )
}

CaseVideo.propTypes = {
  src: PropTypes.string.isRequired,
  poster: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
}
