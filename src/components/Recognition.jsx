const recognitions = [
  {
    what: '4 modules on Odoo Apps',
    where: 'Discord for Odoo, Telegram Notification Center, Smart POS Offline Sync and Theme7 — published on the Odoo Apps store.',
  },
  {
    what: 'Typencil, live on Vercel',
    where: 'Typing tests, guided lessons, mini-games and a progress dashboard.',
    href: 'https://typencil.vercel.app/',
  },
  {
    what: 'Offline-first POS sync',
    where: 'An Odoo Point of Sale add-on that keeps checkout moving through network interruptions.',
    href: 'https://apps.odoo.com/apps/modules/19.0/pos_offline_sync_smart',
  },
  {
    what: 'LessonRelay on GitHub',
    where: 'Teachers share lesson PDFs by QR code over local Wi-Fi — even with no internet connection.',
    href: 'https://github.com/kyiithelord/LessonRelay',
  },
]

export default function Recognition() {
  return (
    <section className="section recognition" aria-labelledby="recognition-title">
      <div className="shell">
        <div className="section-heading">
          <h2 id="recognition-title"><span className="section-number" aria-hidden="true">05</span>Shipped<span>.</span></h2>
        </div>
        <ul className="recognition-list">
          {recognitions.map((item) => (
            <li className="recognition-item" key={item.what}>
              {item.href ? (
                <a className="recognition-cell" href={item.href} target="_blank" rel="noopener noreferrer">
                  <span className="recognition-what">{item.what}</span>
                  <span className="recognition-where">{item.where}</span>
                </a>
              ) : (
                <span className="recognition-cell">
                  <span className="recognition-what">{item.what}</span>
                  <span className="recognition-where">{item.where}</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
