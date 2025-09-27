let content: string

chrome.runtime.onMessage.addListener((message) => {
  if (message.from === 'popup' && message.subject === 'ping') {
    chrome.runtime.sendMessage({
      from: 'content',
      subject: 'ping',
    })

    return true
  } else if (message.from === 'popup' && message.subject === 'search') {
    if (!content) {
      content = document.body.innerHTML.toString()
    }
    if (!message.search) {
      document.body.innerHTML = content
      return
    }
    chrome.runtime.sendMessage({
      from: 'content',
      subject: 'search',
      search: message.search,
      content,
    }, (response: any) => {
      if (!response.results || response.results.length === 0) return
      document.body.innerHTML = response.results[0]
    })

    return true
  }
})