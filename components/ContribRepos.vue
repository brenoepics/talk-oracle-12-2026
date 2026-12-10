<script setup lang="ts">
// Repositórios de terceiros com PR meu mergeado, ordenados por estrelas (dez/2026).
// Fora da lista: repos de documentação e listas "awesome".
const repos = [
  { name: 'ghostty-org/ghostty', stars: '65 mil', lang: 'Zig' },
  { name: 'reduxjs/redux', stars: '61 mil', lang: 'TypeScript' },
  { name: 'vueuse/vueuse', stars: '22 mil', lang: 'TypeScript' },
  { name: 'mockito/mockito', stars: '15 mil', lang: 'Java' },
  { name: 'brianc/node-postgres', stars: '13 mil', lang: 'JavaScript' },
  { name: 'ReadYouApp/ReadYou', stars: '7,8 mil', lang: 'Kotlin' },
  { name: 'ryo-ma/github-profile-trophy', stars: '6,7 mil', lang: 'TypeScript' },
  { name: 'lucaong/minisearch', stars: '6,2 mil', lang: 'TypeScript' },
  { name: 'npmx-dev/npmx.dev', stars: '3,7 mil', lang: 'TypeScript' },
  { name: 'prometheus/client_java', stars: '2,3 mil', lang: 'Java' },
]
</script>

<template>
  <div class="contrib">
    <div class="titulo">contribuí em</div>
    <ul>
      <li v-for="r in repos" :key="r.name">
        <span class="nome"><span class="org">{{ r.name.split('/')[0] }}/</span>{{ r.name.split('/')[1] }}</span>
        <span class="stars">★ {{ r.stars }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.contrib { font-family: 'Martian Mono', monospace; }
.titulo { font-size: .55rem; letter-spacing: .12em; text-transform: uppercase; color: var(--coral, #ff6b6b); margin-bottom: .4rem; }
ul { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; column-gap: 1.1rem; row-gap: .28rem; }
.contrib ul li { display: flex; justify-content: space-between; gap: .5rem; font-size: .56rem; line-height: 1.3; border-bottom: 1px solid rgba(244, 239, 228, .1); padding: 0 0 .22rem; margin: 0; }
.contrib ul li::before { content: none; }
.nome { color: #ffd2c8; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.org { opacity: .55; }
.stars { opacity: .8; white-space: nowrap; }
</style>
