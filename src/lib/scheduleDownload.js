/* Suggested filename for a schedule image download from title + index. */
function downloadName(title, url, index, total) {
  const ext = (url.split('.').pop() || '').split(/[?#]/)[0]
  const base = (title || 'schedule').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const suffix = total > 1 ? `-${index + 1}` : ''
  return ext && ext.length <= 5 ? `${base}${suffix}.${ext}` : `${base}${suffix}`
}

/* Trigger a download (or open) for every image in the schedule, staggered so
   browsers don't drop the requests. */
export function downloadScheduleImages(images, title) {
  const list = (images || []).filter(Boolean)
  list.forEach((url, i) => {
    setTimeout(() => {
      const a = document.createElement('a')
      a.href = url
      a.download = downloadName(title, url, i, list.length)
      a.target = '_blank'
      a.rel = 'noopener noreferrer'
      document.body.appendChild(a)
      a.click()
      a.remove()
    }, i * 350)
  })
}
