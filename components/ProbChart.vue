<script setup lang="ts">
// P(pelo menos uma resposta) = 1 - (1 - p)^n — valores ilustrativos, não dados reais
const props = withDefaults(defineProps<{ cold?: number, warm?: number, n?: number }>(), { cold: 0.005, warm: 0.05, n: 100 })
const W = 520, H = 200
const pts = (p: number) => Array.from({ length: props.n + 1 }, (_, i) => {
  const y = 1 - (1 - p) ** i
  return `${(i / props.n) * W},${H - y * H}`
}).join(' ')
const at = (p: number) => Math.round((1 - (1 - p) ** props.n) * 100)
</script>

<template>
  <div class="prob">
    <svg :viewBox="`-62 -30 ${W + 120} ${H + 78}`" width="100%">
      <text x="-56" y="-14" class="axt">P = chance de receber pelo menos 1 resposta</text>
      <line x1="0" :y1="H / 2" :x2="W" :y2="H / 2" class="grid" />
      <line x1="0" :y1="H" :x2="W" :y2="H" class="axis" />
      <line x1="0" y1="0" x2="0" :y2="H" class="axis" />
      <text x="-8" y="4" class="t" text-anchor="end">100%</text>
      <text x="-8" :y="H / 2 + 4" class="t" text-anchor="end">50%</text>
      <text x="-8" :y="H + 4" class="t" text-anchor="end">0%</text>
      <text x="0" :y="H + 18" class="t" text-anchor="middle">0</text>
      <text :x="W / 2" :y="H + 18" class="t" text-anchor="middle">{{ n / 2 }}</text>
      <text :x="W" :y="H + 18" class="t" text-anchor="middle">{{ n }}</text>
      <text :x="W / 2" :y="H + 42" class="axt" text-anchor="middle">n = candidaturas enviadas</text>
      <polyline :points="pts(warm)" class="warm" />
      <polyline :points="pts(cold)" class="cold" />
      <text :x="W + 6" :y="H - (1 - (1 - warm) ** n) * H + 4" class="lbl warmt">{{ at(warm) }}%</text>
      <text :x="W + 6" :y="H - (1 - (1 - cold) ** n) * H + 4" class="lbl coldt">{{ at(cold) }}%</text>
    </svg>
    <div class="key">
      <span><i class="c" />p = {{ (cold * 100).toString().replace('.', ',') }}% por envio (currículo no meio da pilha)</span>
      <span><i class="w" />p = {{ (warm * 100).toString().replace('.', ',') }}% (alguém já viu seu trabalho)</span>
    </div>
  </div>
</template>

<style scoped>
.axis { stroke: rgba(244, 239, 228, .3); stroke-width: 1.5; }
.grid { stroke: rgba(244, 239, 228, .12); stroke-width: 1; stroke-dasharray: 4 5; }
.axt { fill: rgba(244, 239, 228, .75); font-size: 12px; font-family: 'Martian Mono', monospace; }
.t { fill: rgba(244, 239, 228, .55); font-size: 12px; font-family: 'Martian Mono', monospace; }
.cold { fill: none; stroke: rgba(244, 239, 228, .55); stroke-width: 3; }
.warm { fill: none; stroke: var(--coral); stroke-width: 4; }
.lbl { font-size: 15px; font-family: 'Martian Mono', monospace; font-weight: 600; }
.coldt { fill: rgba(244, 239, 228, .75); }
.warmt { fill: var(--coral); }
.key { display: flex; flex-direction: column; gap: .2rem; font-family: 'Martian Mono', monospace; font-size: .55rem; opacity: .85; margin-top: .3rem; }
.key i { display: inline-block; width: 18px; height: 3px; vertical-align: middle; margin-right: .5rem; }
.key .c { background: rgba(244, 239, 228, .55); }
.key .w { background: var(--coral); }
</style>
