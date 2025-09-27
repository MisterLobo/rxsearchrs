import { search } from '../wasm/pkg'

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.from === 'content' && message.subject === 'ping') {
    sendResponse(1)
  } else if (message.from === 'content' && message.subject === 'search') {
    const results = search(message.search, message.content)
    sendResponse({ results })
  }
  return true
})
