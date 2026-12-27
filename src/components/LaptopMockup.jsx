const keyboardRows = [
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75],
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.35],
  [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75],
  [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
  [1, 1, 1.25, 1.35, 5.5, 1.35, 1.25, 1, 1, 1],
]

const workspaceFiles = ['App.jsx', 'projects.js', 'index.css']

export default function LaptopMockup() {
  return (
    <div className="hero-laptop" aria-hidden="true">
      <div className="laptop-lid">
        <div className="laptop-display">
          <div className="laptop-editor">
            <div className="laptop-editor-bar"><span>● ● ●</span> Portfolio workspace</div>
            <div className="laptop-editor-body">
              <div className="laptop-editor-files">
                <span>EXPLORER</span>
                <p>⌄ src</p>
                <ul>{workspaceFiles.map((file) => <li key={file}>{file}</li>)}</ul>
              </div>
              <div className="laptop-editor-main">
                <p>projects.js</p>
                <pre><code><b>const</b>{' featuredIds = [\n  '}
                  <em>{"'typencil'"}</em>{',\n  '}
                  <em>{"'mechlab'"}</em>{',\n  '}
                  <em>{"'telegram-odoo'"}</em>{',\n]\n\n'}
                  <b>export const</b>{' featuredProjects =\n  featuredIds.map((id) =>\n    projects.find((project) => project.id === id)\n  )'}</code></pre>
                <div className="laptop-terminal"><span>TERMINAL</span><p>$ npm run dev</p><p>Local <strong>http://localhost:5173/</strong></p></div>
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
