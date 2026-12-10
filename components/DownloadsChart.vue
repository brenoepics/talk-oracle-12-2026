<script setup lang="ts">
// node-pg-migrate monthly npm downloads (data/npm.json, from api.npmjs.org)
import npm from '../data/npm.json'

const months = Object.entries(npm.monthly as Record<string, number>)
const max = Math.max(...months.map(([, v]) => v))
const label = (m: string) => ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'][Number(m.slice(5)) - 1]
const fmt = (v: number) => v >= 1e6 ? `${(v / 1e6).toFixed(1).replace('.', ',')}M` : `${Math.round(v / 1e3)}k`
</script>

<template>
  <div class="chart">
    <div v-for="([m, v], i) in months" :key="m" class="col">
      <div class="val" :class="{ show: i === 0 || i === months.length - 1 }">{{ fmt(v) }}</div>
      <div class="bar" :class="{ hot: i === months.length - 1 }" :style="{ height: `${(v / max) * 100}%` }" />
      <div class="m">{{ label(m) }}</div>
    </div>
  </div>
  <div class="src">npm downloads por mês · node-pg-migrate · fonte: api.npmjs.org, dez/2026</div>
</template>

<style scoped>
.chart { display: flex; align-items: flex-end; gap: 8px; height: 220px; padding-top: 1.4rem; }
.col { flex: 1; height: 100%; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; }
.bar { width: 100%; border-radius: 4px 4px 1px 1px; background: rgba(244, 239, 228, .28); min-height: 3px; }
.bar.hot { background: var(--coral); box-shadow: 0 0 24px rgba(255, 107, 107, .45); }
.val { font-family: 'Martian Mono', monospace; font-size: .6rem; margin-bottom: .3rem; visibility: hidden; white-space: nowrap; }
.val.show { visibility: visible; }
.m { font-family: 'Martian Mono', monospace; font-size: .5rem; opacity: .6; margin-top: .35rem; }
.src { font-family: 'Martian Mono', monospace; font-size: .5rem; opacity: .5; margin-top: .6rem; }
</style>
