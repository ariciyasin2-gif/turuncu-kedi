import { readFileSync } from 'node:fs'
import { grid, mat, txt, rect, wrap, D, H, M, P } from './drawing.mjs'

export const fps = 30
const icons = new Map()
function icon(name) {
  if (!/^[a-z0-9_-]+$/.test(name)) throw Error('Geçersiz ikon adı')
  if (!icons.has(name)) {
    const file = new URL('./icons/' + name + '.svg', import.meta.url)
    icons.set(name, readFileSync(file).toString('base64'))
  }
  return icons.get(name)
}

export function timeline(scenes) {
  if (!Array.isArray(scenes) || !scenes.length) throw Error('Boş plan')
  let end = 0
  return scenes.map(({title, duration, items}, index) => {
    if (typeof title !== 'string' || !Number.isFinite(duration) || duration < 1/fps ||
        !Array.isArray(items) || !items.length || items.length > 5) {
      throw Error('Geçersiz sahne ' + (index+1))
    }
    for (const [i, item] of items.entries()) {
      if (!Number.isFinite(item.at) || item.at < 0 || item.at >= duration ||
          (i && item.at <= items[i-1].at) || typeof item.label !== 'string') {
        throw Error('Vurgu zamanını veya etiketi kontrol et')
      }
      icon(item.icon)
    }
    const start = end
    end += duration
    return { title, start, end, items }
  })
}

// Vurgu tepe noktasına yumuşakça çıkar ve sonraki kelimeden önce söner.
export function pulse(elapsed, length) {
  if (elapsed <= 0 || elapsed >= length) return 0
  return Math.sin(Math.PI * elapsed / length) ** 2
}

export function frame(plan, number) {
  const time = number / fps
  const scene = plan.find(s => number < Math.round(s.end * fps))
  if (!scene || number < 0) throw Error('Plan dışında kare')
  const {title, items, start, end} = scene
  const width = Math.min(490,1120/items.length)
  const size = Math.min(width*.65,270)
  const cards = items.map(({icon:name,label,at},i) => {
    const next = items[i+1]?.at ?? end-start
    const k = pulse(time-start-at, Math.min(.56,next-at))
    const x = 640 + width*(i-(items.length-1)/2)
    const image = '<image x="'+(-size/2)+'" y="'+(-48-size/2)+'" width="'+size+
      '" height="'+size+'" xlink:href="data:image/svg+xml;base64,'+icon(name)+'"/>'
    return wrap(mat(-width*.448,-218,width*.896,436) + image +
      rect(-width*.423,112,width*.846,91,k>.28?H:M,12,D) +
      txt(0,171,label,38,D,width*.79), x,380,1+.09*k)
  }).join('')
  return '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1280" height="720" stroke-linecap="round" stroke-linejoin="round">'+
    grid()+txt(640,104,title,51,P)+cards+'</svg>'
}
