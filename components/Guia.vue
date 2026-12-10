<!--
  Legenda de guia: explica termos do slide em uma linha cada.
  Uso:
    <Guia :itens="[['p', 'chance de uma candidatura virar resposta'], ['n', 'número de candidaturas']]" />
-->
<script setup lang="ts">
defineProps<{ itens: [string, string][] }>()
</script>

<template>
  <div class="guia">
    <div class="titulo">guia</div>
    <dl>
      <template v-for="[termo, def] in itens" :key="termo">
        <dt>{{ termo }}</dt>
        <dd>{{ def }}</dd>
      </template>
    </dl>
  </div>
</template>

<style scoped>
.guia { border-left: 2px solid var(--coral); padding: .35rem 0 .35rem .8rem; margin-top: .9rem; background: rgba(0, 0, 0, .12); border-radius: 0 8px 8px 0; }
.titulo { font-family: 'Martian Mono', monospace; font-size: .5rem; text-transform: uppercase; letter-spacing: .1em; color: var(--coral); margin-bottom: .25rem; }
dl { display: grid; grid-template-columns: auto 1fr; gap: .15rem .8rem; margin: 0; }
dt { font-family: 'Martian Mono', monospace; font-size: .6rem; font-weight: 600; color: #ffd2c8; white-space: nowrap; }
dd { margin: 0; font-size: .66rem; line-height: 1.4; color: rgba(244, 239, 228, .8); }
</style>
