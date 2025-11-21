const browserAPI = typeof browser !== 'undefined' ? browser : chrome

function inside() {
  const next = {
    '270deg': '180deg',
    '180deg': '90deg',
    '90deg': '',
  }
  const useScale = { '270deg': true, '90deg': true }
  const scale = 'calc(100vh / 100vw)'
  document.querySelectorAll('video').forEach(el => {
    const rotate = next[el.style.rotate] ?? '270deg'
    el.style.rotate = rotate
    el.style.scale = useScale[rotate] ? scale : ''
  })
}

browserAPI.action.onClicked.addListener(tab => {
  browserAPI.scripting.executeScript({
    target: { tabId: tab.id, allFrames: true },
    func: inside,
  })
})
