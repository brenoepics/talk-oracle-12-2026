<script setup lang="ts">
// A GitHub-style profile card built from real data (data/github.json), so it never looks blurry on a projector
import gh from '../data/github.json'

const u = gh.data.user
const pinned = u.pinnedItems.nodes.slice(0, 4)
</script>

<template>
  <div class="gh">
    <div class="who">
      <img src="/avatar.jpg" alt="" class="avatar">
      <div>
        <div class="name">Breno Andrade</div>
        <div class="login">github.com/{{ u.login }}</div>
      </div>
    </div>
    <div class="pins">
      <div v-for="r in pinned" :key="r.nameWithOwner" class="pin">
        <div class="repo">{{ r.nameWithOwner.split('/')[1] }}</div>
        <div class="desc">{{ r.description }}</div>
        <div class="meta">
          <span v-if="r.primaryLanguage"><i :style="{ background: r.primaryLanguage.color }" />{{ r.primaryLanguage.name }}</span>
          <span>★ {{ r.stargazerCount.toLocaleString('pt-BR') }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gh { font-family: 'Bricolage Grotesque', sans-serif; }
.who { display: flex; align-items: center; gap: .9rem; margin-bottom: .9rem; }
.avatar { width: 64px; height: 64px; border-radius: 50%; border: 2px solid rgba(244, 239, 228, .25); }
.name { font-family: 'Instrument Serif', serif; font-size: 1.5rem; line-height: 1; }
.login { font-family: 'Martian Mono', monospace; font-size: .62rem; opacity: .7; margin-top: .3rem; }
.pins { display: grid; grid-template-columns: 1fr 1fr; gap: .55rem; }
.pin { border: 1px solid rgba(244, 239, 228, .18); border-radius: 8px; padding: .55rem .7rem; background: rgba(0, 0, 0, .12); }
.repo { font-family: 'Martian Mono', monospace; font-size: .66rem; font-weight: 600; color: #ffd2c8; }
.desc { font-size: .58rem; line-height: 1.35; opacity: .75; margin: .25rem 0 .35rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.meta { display: flex; gap: .9rem; font-size: .56rem; opacity: .8; font-family: 'Martian Mono', monospace; }
.meta i { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 4px; }
</style>
