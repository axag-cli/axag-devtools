let isActive = false

function getPageStats() {
  const elements = document.querySelectorAll('[axag-intent]')
  const critical = document.querySelectorAll('[axag-risk-level="high"], [axag-risk-level="critical"]')
  const actions = document.querySelectorAll('[axag-action-type]')

  return {
    total: elements.length,
    critical: critical.length,
    actions: actions.length
  }
}

function updateBodyClass() {
  if (isActive) {
    document.body.classList.add('axag-overlay-active')
  } else {
    document.body.classList.remove('axag-overlay-active')
  }
}

chrome.runtime.onMessage.addListener((message: any, _sender: chrome.runtime.MessageSender, sendResponse: (response?: any) => void) => {
  if (message.type === "TOGGLE_OVERLAY") {
    isActive = message.state
    updateBodyClass()
    sendResponse({ stats: getPageStats() })
  } else if (message.type === "GET_STATE") {
    sendResponse({ isActive, stats: getPageStats() })
  }
  return true
})

// Initialize stats to cache them if needed
getPageStats()
