import PropTypes from 'prop-types'

const keyboardRows = [
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75],
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.35],
  [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75],
  [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
  [1, 1, 1.25, 1.35, 5.5, 1.35, 1.25, 1, 1, 1],
]

const workspaceFiles = ['App.jsx', 'Contact.jsx', 'index.css']

function CodeLine({ number, active = false, children }) {
  return (
    <span className={`laptop-line${active ? ' laptop-line--active' : ''}`}>
      <span className="laptop-lineno">{number}</span>
      <code>{children}</code>
    </span>
  )
}

CodeLine.propTypes = {
  number: PropTypes.number.isRequired,
  active: PropTypes.bool,
  children: PropTypes.node,
}

export default function LaptopMockup() {
  return (
    <div className="hero-laptop" aria-hidden="true">
      <div className="laptop-lid">
        <div className="laptop-display">
          <div className="laptop-editor">
            <div className="laptop-editor-bar">
              <span className="laptop-dots"><i /><i /><i /></span>
              <span className="laptop-editor-title">Portfolio workspace</span>
            </div>
            <div className="laptop-editor-body">
              <div className="laptop-editor-files">
                <span>EXPLORER</span>
                <p>⌄ src</p>
                <ul>{workspaceFiles.map((file) => <li key={file}>{file}</li>)}</ul>
              </div>
              <div className="laptop-editor-main">
                <div className="laptop-tabs">
                  <span className="laptop-tab">App.jsx</span>
                  <span className="laptop-tab laptop-tab--active">Contact.jsx <i>×</i></span>
                  <span className="laptop-tab">index.css</span>
                </div>
                <div className="laptop-code">
                  <CodeLine number={1}>{'<' }<span className="tok-tag">div</span> <span className="tok-attr">className</span>=<span className="tok-str">{'"social-links"'}</span>{'>'}</CodeLine>
                  <CodeLine number={2}>{'  <'}<span className="tok-tag">a</span> <span className="tok-attr">href</span>=<span className="tok-str">{'"https://github.com/kyiithelord"'}</span></CodeLine>
                  <CodeLine number={3} active>{'    '}<span className="tok-attr">target</span>=<span className="tok-str">{'"_blank"'}</span> <span className="tok-attr">rel</span>=<span className="tok-str">{'"noreferrer"'}</span>{'>'}</CodeLine>
                  <CodeLine number={4}>{'    '}GitHub <span className="tok-arr">↗</span></CodeLine>
                  <CodeLine number={5}>{'  </'}<span className="tok-tag">a</span>{'>'}</CodeLine>
                  <CodeLine number={6}>{'  <'}<span className="tok-tag">a</span> <span className="tok-attr">href</span>=<span className="tok-str">{'"https://www.linkedin.com/in/thetzkyii"'}</span></CodeLine>
                  <CodeLine number={7}>{'    '}<span className="tok-attr">target</span>=<span className="tok-str">{'"_blank"'}</span> <span className="tok-attr">rel</span>=<span className="tok-str">{'"noreferrer"'}</span>{'>'}</CodeLine>
                  <CodeLine number={8}>{'    '}LinkedIn <span className="tok-arr">↗</span></CodeLine>
                  <CodeLine number={9}>{'  </'}<span className="tok-tag">a</span>{'>'}</CodeLine>
                  <CodeLine number={10}>{'</'}<span className="tok-tag">div</span>{'>'}</CodeLine>
                  <CodeLine number={11}>{'<'}<span className="tok-tag">form</span> <span className="tok-attr">className</span>=<span className="tok-str">{'"contact-form"'}</span> <span className="tok-attr">onSubmit</span>={<span className="tok-fn">sendEmail</span>}{'>'}</CodeLine>
                </div>
                <div className="laptop-terminal">
                  <span>TERMINAL</span>
                  <p><span className="tok-prompt">$</span> npm run dev <span className="tok-ok">— ready in 412 ms</span></p>
                  <p>➜ Local: <strong>http://localhost:5173/</strong></p>
                </div>
                <div className="laptop-statusbar">
                  <span>⎇ main</span>
                  <span>✓ 0 problems</span>
                  <span className="laptop-statusbar-right">Ln 3, Col 18 · UTF-8</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="laptop-base">
        <div className="laptop-deck">
          <div className="laptop-keyboard">
            {keyboardRows.map((row, rowIndex) => (
              <div className="laptop-key-row" key={rowIndex}>
                {row.map((width, keyIndex) => <span key={keyIndex} style={{ flexGrow: width }} />)}
              </div>
            ))}
          </div>
          <div className="laptop-trackpad" />
        </div>
      </div>
    </div>
  )
}
