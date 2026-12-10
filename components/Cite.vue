<!-- Small source line at the bottom of a slide: <Cite>Autor (ano), Título. Revista.</Cite> -->
<template>
  <div class="cite"><span>fonte</span><slot /></div>
</template>

<style scoped>
.cite { position: absolute; left: 3.5rem; right: 3.5rem; bottom: 1.4rem; font-family: 'Martian Mono', monospace; font-size: .5rem; line-height: 1.5; opacity: .55; }
.cite span { color: var(--coral); margin-right: .6rem; text-transform: uppercase; letter-spacing: .08em; }
</style>
