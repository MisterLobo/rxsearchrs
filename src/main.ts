import './style.css'

let tab: chrome.tabs.Tab;
window.addEventListener('DOMContentLoaded', () => {
  chrome.tabs.query({
    active: true,
    currentWindow: true,
  }, tabs => {
    if (tabs.length === 0) return
    tab = tabs[0]
    chrome.tabs.sendMessage(
      tab.id as number,
      {
        from: 'popup',
        subject: 'ping',
      },
    )
  })
})

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <input type="text" name="search" id="search" placeholder="enter search keyword" />
  </div>
`
let value: string;
const inputHandler = (event: Event) => {
  const target = event.target as HTMLInputElement
  if (value === target.value) return
  value = target.value
  chrome.tabs.sendMessage(
    tab.id as number,
    {
      from: 'popup',
      subject: 'search',
      search: target.value,
    },
  )
}

function setupInput(element: HTMLInputElement) {
  element.addEventListener('keyup', inputHandler)
}

setupInput(document.querySelector<HTMLInputElement>('#search')!)
