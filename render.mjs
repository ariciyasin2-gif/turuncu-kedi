import { readFileSync, mkdirSync } from 'node:fs'
import { spawn } from 'node:child_process'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { once } from 'node:events'
import sharp from 'sharp'
import ffmpeg from '@ffmpeg-installer/ffmpeg'
import { fps, frame, timeline } from './animation.mjs'

const [option, audio] = process.argv.slice(2)
if (option && option !== '--preview' && !(option === '--audio' && audio)) {
  throw Error('node render.mjs [--preview | --audio private/ses.wav]')
}
const plan = timeline(JSON.parse(readFileSync('scenes.json', 'utf8')))
const count = Math.round(plan.at(-1).end * fps)
mkdirSync('dist', {recursive:true})
const draw = i => sharp(Buffer.from(frame(plan,i)))
await draw(Math.min(14,count-1)).png().toFile('dist/preview.png')
if (option !== '--preview') {
  const args = ['-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1920x1080',
    '-r',String(fps),'-i','pipe:0']
  if (audio) args.push('-i',audio,'-map','0:v','-map','1:a:0','-c:a','aac','-b:a','192k')
  args.push('-t',String(count/fps),'-c:v','libx264','-pix_fmt','yuv420p',
    '-preset','veryfast','-crf','18','-movflags','+faststart','dist/demo.mp4')
  const proc = spawn(ffmpeg.path,args,{stdio:['pipe','ignore','inherit']})
  async function* pixels() {
    for (let i=0;i<count;i++) {
      yield await sharp(Buffer.from(frame(plan,i)),{density:108}).removeAlpha().raw().toBuffer()
    }
  }
  const [[code]] = await Promise.all([once(proc,'close'),pipeline(Readable.from(pixels()),proc.stdin)])
  if (code !== 0) throw Error('FFmpeg çıkış kodu ' + code)
  console.log('dist/demo.mp4',count,'kare')
}
