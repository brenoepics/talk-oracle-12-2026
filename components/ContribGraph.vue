<script setup lang="ts">
// Real contribution calendar, fetched from the GitHub GraphQL API into data/github.json
import gh from '../data/github.json'

const cal = gh.data.user.contributionsCollection.contributionCalendar
const weeks = cal.weeks
const max = Math.max(...weeks.flatMap(w => w.contributionDays.map(d => d.contributionCount)))

function level(n: number) {
  if (n === 0) return 0
  const r = n / max
  if (r < 0.08) return 1
  if (r < 0.2) return 2
  if (r < 0.45) return 3
  return 4
}
const size = 11
const gap = 3
</script>

<template>
  <div class="contrib">
    <svg :viewBox="`0 0 ${weeks.length * (size + gap)} ${7 * (size + gap)}`" width="100%">
      <g v-for="(w, wi) in weeks" :key="wi">
        <rect
          v-for="(d, di) in w.contributionDays" :key="d.date"
          :x="wi * (size + gap)" :y="di * (size + gap)" :width="size" :height="size" rx="2"
          :class="`l${level(d.contributionCount)}`"
        >
          <title>{{ d.date }}: {{ d.contributionCount }}</title>
        </rect>
      </g>
    </svg>
    <div class="legend">
      <span><b>{{ cal.totalContributions.toLocaleString('pt-BR') }}</b> contribuições no último ano</span>
      <span class="scale">menos <i class="l0" /><i class="l1" /><i class="l2" /><i class="l3" /><i class="l4" /> mais</span>
    </div>
  </div>
</template>

<style scoped>
.contrib { width: 100%; }
rect.l0, i.l0 { fill: rgba(244, 239, 228, .08); background: rgba(244, 239, 228, .08); }
rect.l1, i.l1 { fill: #5b3f6e; background: #5b3f6e; }
rect.l2, i.l2 { fill: #9b4a63; background: #9b4a63; }
rect.l3, i.l3 { fill: #d85a62; background: #d85a62; }
rect.l4, i.l4 { fill: #ff6b6b; background: #ff6b6b; }
.legend { display: flex; justify-content: space-between; margin-top: .6rem; font-family: 'Martian Mono', monospace; font-size: .62rem; opacity: .8; }
.legend b { color: var(--coral); font-weight: 600; }
.scale { display: flex; align-items: center; gap: 3px; }
.scale i { display: inline-block; width: 10px; height: 10px; border-radius: 2px; }
</style>
