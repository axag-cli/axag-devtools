import { useState, useEffect } from "react"

export default function Popup() {
  const [isActive, setIsActive] = useState(false)
  const [stats, setStats] = useState({ total: 0, critical: 0, actions: 0 })

  useEffect(() => {
    // Check if injected overlay is active by querying current tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs: any[]) => {
      if (tabs[0]?.id) {
        chrome.tabs.sendMessage(tabs[0].id, { type: "GET_STATE" }, (response: any) => {
          if (response) {
            setIsActive(response.isActive)
            setStats(response.stats)
          }
        })
      }
    })
  }, [])

  const toggleOverlay = async () => {
    const nextState = !isActive
    setIsActive(nextState)
    
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs: any[]) => {
      if (tabs[0]?.id) {
        chrome.tabs.sendMessage(tabs[0].id, { type: "TOGGLE_OVERLAY", state: nextState }, (response: any) => {
          if (response?.stats) {
            setStats(response.stats)
          }
        })
      }
    })
  }

  return (
    <div className="w-[320px] p-4 bg-white text-slate-900 shadow-lg">
      <div className="flex items-center justify-between border-b pb-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="bg-blue-600 text-white font-bold py-1 px-1.5 rounded text-[10px] select-none tracking-wider">AXAG</span>
          <h1 className="font-semibold text-lg text-slate-800 tracking-tight">Agent DevTools</h1>
        </div>
      </div>

      <div className="mb-5 bg-slate-50 p-3 rounded-lg border border-slate-100">
        <h2 className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-2">Page Overview</h2>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="bg-white py-2 rounded shadow-sm border border-slate-100">
            <div className="text-xl font-bold text-blue-600">{stats.total}</div>
            <div className="text-[10px] text-slate-500 font-medium">Elements</div>
          </div>
          <div className="bg-white py-2 rounded shadow-sm border border-slate-100">
            <div className="text-xl font-bold text-slate-700">{stats.actions}</div>
            <div className="text-[10px] text-slate-500 font-medium">Actions</div>
          </div>
          <div className="bg-white py-2 rounded shadow-sm border border-red-100">
            <div className="text-xl font-bold text-red-600">{stats.critical}</div>
            <div className="text-[10px] text-slate-500 font-medium">Critical</div>
          </div>
        </div>
      </div>

      <button
        onClick={toggleOverlay}
        className={`w-full py-2.5 px-4 rounded font-medium text-sm transition-colors text-white ${
          isActive 
            ? "bg-red-500 hover:bg-red-600 shadow-sm" 
            : "bg-blue-600 hover:bg-blue-700 shadow-sm"
        }`}
      >
        {isActive ? "Disable Agent Overlay" : "Enable Agent Overlay"}
      </button>

      <div className="mt-4 pt-4 border-t border-slate-100 text-center">
        <a href="https://axag.org" target="_blank" rel="noreferrer" className="text-xs text-blue-500 hover:text-blue-600 hover:underline">
          View AXAG Standard
        </a>
      </div>
    </div>
  )
}
