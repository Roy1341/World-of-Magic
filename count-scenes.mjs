import assert from 'node:assert/strict'
import { opening } from '../dist/v2/may.js'
import { stories } from '../dist/v2/writing.js'
import { create } from '../dist/v2/game.js'
import { threadScene } from '../dist/v2/threads.js'
import { prologue } from '../dist/v2/may.js'

// One authored scene per chapter ID. Alternate paths and different speakers
// never increment the count. Count the first path and all its offered outcomes.
const s = create('Lio', 1, 'Observant', [2, 2, 1, 1, 1, 1, 1, 1, 0], 'count')
const rows = [],
  titles = new Set(),
  bodies = new Set()
const words = (text) => text.match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length || 0
function record(id, kind, { title, body, options }) {
  assert(!titles.has(title) && !bodies.has(body), id)
  assert(options.length >= 2 && options.every((o) => o.label && o.result), id)
  titles.add(title)
  bodies.add(body)
  rows.push({
    id,
    kind,
    title,
    body: words(body),
    choices: options.length,
    words: words(body) + options.reduce((n, o) => n + words(o.label) + words(o.result), 0)
  })
}
opening.forEach((_, i) => record('may-' + i, 'Prologue', prologue(s, i)))
for (const [id, story] of Object.entries(stories)) {
  s.threads[id] = { answers: [] }
  story.pages.forEach((_, i) => {
    record(
      id + '-' + i,
      story.trigger?.startsWith('daily-')
        ? 'Daily'
        : story.trigger === 'outing'
          ? 'Outing'
          : story.love
            ? 'Romance'
            : 'Side story',
      threadScene(s, id, i)
    )
    s.threads[id].answers.push(0)
  })
}
if (process.argv.includes('--list')) console.table(rows)
for (const key of ['Prologue', 'Daily', 'Outing', 'Romance', 'Side story', 'Total']) {
  const list = rows.filter((r) => key === 'Total' || r.kind === key)
  const sum = (k) => list.reduce((n, r) => n + r[k], 0)
  console.log(
    key,
    list.length,
    'scenes,',
    sum('choices'),
    'choices,',
    sum('body'),
    'body words,',
    sum('words'),
    'words with choices and outcomes'
  )
}
console.log(
  Object.values(stories).filter((x) => x.pages.length > 1).length,
  'chains. No counts for variants, repeatable dialogue, quizzes or previous editions.'
)
