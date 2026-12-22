export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>© {new Date().getFullYear()} Thet Zin Kyaw</p>
        <a href="#home">Back to top <span className="arrow" aria-hidden="true">↑</span></a>
      </div>
    </footer>
  )
}
