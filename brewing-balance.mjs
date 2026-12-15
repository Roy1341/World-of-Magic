// Seeded brewing progression. All play goes through public game actions.
import { create, act, brewMax, ingredientShop, meritCost } from '../dist/v2/game.js'
import { accessible } from '../dist/v2/battle.js'
import { month, actions, formula, spellbook } from '../dist/v2/world.js'
import { stockLeft } from '../dist/v2/alchemy.js'
import { balance } from '../dist/v2/catalog.js'
import { event } from '../dist/v2/events.js'
function run(seed, casual) {
  const s = create('June', 3, 'Observant', [2, 2, 1, 1, 1, 1, 1, 1, 0], seed)
  const go = (k, id = '', v = '') => act(s, k, String(id), String(v))
  const totals = []
  let potions = 0,
    expeditions = 0,
    used = false
  for (let step = 0; s.day < 214 && step < 40000; step++) {
    totals[month(s.day) - 6] = s.alchemy
    if (s.after) {
      go('continue')
      continue
    }
    if (s.fight) {
      const c = s.fight
      const spell = spellbook(s.tech, s.style.n).findLastIndex(
        (x, j) => x.type === 'Offensive' && s.mp >= x.cost && s.tech.xp >= x.need && !(c.ready[j] > c.turn)
      )
      go('turn', spell >= 0 ? spell : s.mp < 14 ? 'meditate' : 'attack')
      continue
    }
    if (s.queue.length) {
      const [k, id, x] = s.queue[0]
      let j = ['exam', 'question'].includes(k)
        ? Number(x)
        : ['rehearsal', 'challenge'].includes(k) || (k === 'room' && id === 'Reliquary')
          ? 1
          : 0
      if (k === 'room' && id === 'Herbs' && s.mastery[4] >= 50) j = 2
      if (k === 'room' && id === 'Lab' && s.alchemy >= 100) j = 2
      if (!event(s).options[j] || event(s).options[j].lock) j = event(s).options.findIndex((o) => !o.lock)
      go('choose', j)
      continue
    }
    if (s.run) {
      const d = s.run,
        priority = [
          'Herbs',
          'Lab',
          'Camp',
          'Spring',
          'Cache',
          'Shrine',
          'Tutor',
          'Inscription',
          'Visitor',
          'Reliquary',
          'Battle',
          'Elite',
          'Boss'
        ]
      const index = d.rows[d.path.length]
        .map((v, i) => [i, priority.indexOf(v)])
        .filter(([i]) => accessible(d, i))
        .sort((a, b) => a[1] - b[1])[0][0]
      go('room', index)
      continue
    }
    const scroll = Object.keys(s.items).find((k) => k.startsWith('r:') && !s.recipes.includes(+k.slice(2)))
    if (scroll) {
      go('use', scroll)
      continue
    }
    if (!casual || s.day % 3 === 0) {
      let crafted = false
      for (const i of [...s.recipes].sort((a, b) => !s.brews[b] - !s.brews[a] || b - a)) {
        const f = formula(i)
        if (s.alchemy < f.need || s.alchemy >= balance.alchemy.caps[f.n] || s.alchemy === 250) continue
        const missing = f.parts.filter((k) => (s.items['m:' + k]?.qty || 0) < f.units(k))
        if (!missing.length) {
          go('brew', i, 1)
          potions++
          crafted = true
          break
        }
        if (!casual && missing.length === 1) {
          const m = missing[0]
          if (ingredientShop.includes(m) && s.merit >= meritCost('ingredient', m) && stockLeft(s, m) > 0) {
            go('ingredient', m)
            crafted = true
            break
          }
          if (m < 3 && s.day % 3 === 0 && s.stock[m].qty && s.gold >= 5 && (s.brews[i] || 0) < 8) {
            go('buy', m, 1)
            crafted = true
            break
          }
        }
      }
      if (crafted) continue
    }
    if (s.day >= 94 && !used) {
      const book = Object.keys(s.items).find((k) => /^[st]:.+:5$/.test(k))
      if (book) {
        go('use', book)
        used = true
        continue
      }
    }
    const train = ['focus', 'body', 'ward', 'meditate'].find((k) => s.base[actions[k][2]] < 292)
    if (s.period === 0 && (!casual || s.day % 4 === 0)) {
      go('act', 'forage')
      continue
    }
    if (train) {
      go('act', train)
      continue
    }
    if (s.day < 94 || s.tech.xp < 220) {
      go('act', 'practice')
      continue
    }
    if (s.cleared < (casual ? 30 : 99) && s.hp > 190 && s.mp > 120 && s.period === 1) {
      go('floor', s.cleared + 1)
      expeditions++
      continue
    }
    go('skip')
  }
  if (s.day !== 214) throw Error('Unfinished campaign')
  return [totals, potions, expeditions, s.cleared, s.recipes.length]
}
for (const casual of [true, false]) {
  for (let n = 0; n < 3; n++) console.log(casual ? 'Occasional' : 'Dedicated', ...run('brew-' + n, casual))
}
