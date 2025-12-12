
function App(): React.JSX.Element {

  return (
    <>
      <div className="mt-6 text-blue-600 font-semibold">Powered by electron-vite</div>
      <div className="mt-4 rounded-lg border border-dashed border-emerald-500 bg-emerald-50 p-4 text-emerald-700">
        Tailwind check: this box should be green with dashed border.
      </div>
      <div className="text">
        Build an Electron app with <span className="react">React</span>
        &nbsp;and <span className="ts">TypeScript</span>
      </div>
      <p className="tip">
        Please try pressing <code>F12</code> to open the devTool
      </p>
      <div className="actions">
        <div className="action">
          <a href="https://electron-vite.org/" target="_blank" rel="noreferrer">
            Documentation
          </a>
        </div>
  
      </div>
    </>
  )
}

export default App
