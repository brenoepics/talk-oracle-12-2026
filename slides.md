---
theme: default
title: Seu GitHub é o seu currículo
info: |
  Como ganhar experiência com open source e chegar na gringa.
  Palestra de Breno Andrade.
colorSchema: dark
fonts:
  sans: Bricolage Grotesque
  serif: Instrument Serif
  mono: Martian Mono
  weights: '300,400,600,700'
  italic: true
transition: fade
mdc: true
drawings:
  persist: false
layout: cover
class: cover
---

<div class="eyebrow">palestra · breno andrade</div>

# Seu GitHub é o seu <em>currículo</em>

<p class="muted" style="font-size:1.25rem;max-width:70%">como ganhar experiência com open source e chegar na gringa</p>

<div class="mono muted" style="position:absolute;left:3.5rem;bottom:3rem;font-size:.7rem">Breno Andrade · Engineering Lead na Rounds · mantenedor do node-pg-migrate</div>

<!--
[0:00] Clique: nenhum.

Boa noite. Obrigado à organização pelo convite.

O título desta palestra é "Seu GitHub é o seu currículo". Vou falar sobre como ganhar experiência fora do trabalho, usar open source para ganhar experiência e entrar na comunidade, e conseguir oportunidades, inclusive fora do Brasil.

Primeiro, eu vou falar do problema. Depois, do lado técnico. Depois, do lado de comunicação. E no final, do ponto de vista de quem contrata. As perguntas ficam para o final.
-->

---
layout: center
---

<div class="eyebrow">três situações comuns</div>

# Talvez você já tenha passado por isso

<v-clicks>

- Mandou **mais de 50 currículos** e não recebeu resposta
- Viu uma vaga "júnior" pedindo **3 anos de experiência**
- Deixou de se candidatar por achar que **não era bom o suficiente**

</v-clicks>

<!--
[0:30] Clique: 3 vezes, um para cada item.

Vou começar com três situações comuns.

[clique] Mandar mais de 50 currículos e não receber resposta.

[clique] Ver uma vaga júnior pedindo 3 anos de experiência.

[clique] Deixar de se candidatar por achar que não é bom o suficiente.

Esta palestra é sobre essas três situações.
-->

---
class: compact
---

<div class="eyebrow">o problema · 1/5</div>

# O <em>deadlock</em> do primeiro emprego

```java {all|5-7|9-11|13}
// Carreira.java (Java 21+)
var vaga = new ReentrantLock();
var experiencia = new ReentrantLock();

Thread.startVirtualThread(() -> {  // empresa
  vaga.lock();          // "só contratamos com experiência"
  experiencia.lock();
});
Thread.startVirtualThread(() -> {  // você
  experiencia.lock();   // "só tenho experiência se alguém me contratar"
  vaga.lock();
});
// ⏳ cada thread segura o lock que a outra precisa… para sempre
```

<v-click>

<p style="font-size:1.2rem;margin-top:1.2rem">Para sair de um deadlock, é preciso <strong>quebrar uma das condições</strong>.</p>

</v-click>

<Guia :itens="[['deadlock', 'duas threads esperando uma pela outra, para sempre'], ['lock', 'recurso que só uma thread pode segurar por vez']]" />

<!--
[1:30] Clique: 4 vezes. Os três primeiros destacam trechos do código. O último mostra a frase de baixo.

Em programação, deadlock é quando duas threads esperam uma pela outra para sempre.

[clique] A primeira thread é a empresa. Ela segura a vaga e espera experiência.

[clique] A segunda thread é você. Você segura a experiência que ainda não tem e espera a vaga.

[clique] Nenhuma das duas libera o lock. O programa trava.

O primeiro emprego funciona assim. Para ter a vaga, precisa de experiência. Para ter experiência, precisa da vaga.

[clique] Para sair de um deadlock, é preciso quebrar uma das condições. Hoje eu vou quebrar a condição de que experiência só vem de emprego.
-->

---

<div class="eyebrow">o problema · 2/5</div>

<div class="big"><em>42%</em></div>

## das vagas de tecnologia nos EUA pedem 5+ anos de experiência

<p class="muted">Eram 37% em 2022. E as vagas com título de júnior caíram 34% em relação a cinco anos antes.</p>

<Cite>Indeed Hiring Lab, B. Bernard (2025), "Experience requirements have tightened amid the tech hiring freeze".</Cite>

<!--
[3:00] Clique: nenhum.

Isso aparece nos dados.

Segundo o Indeed, 42% das vagas de tecnologia nos Estados Unidos pedem cinco anos ou mais de experiência. Em 2022 eram 37%.

E as vagas com título de júnior caíram 34% em relação a cinco anos antes.
-->

---

<div class="eyebrow">o problema · 3/5</div>

# E quem <em>já</em> trabalha?

<div class="grid2" style="margin-top:1.5rem;align-items:center">
<div class="card">
<div class="mono muted" style="font-size:.6rem">input · 2 anos de trabalho</div>
<p style="font-size:.85rem;margin-top:.4rem">Migrou o sistema de pagamentos sem downtime. Reduziu o custo de infra pela metade. Treinou 3 devs. Apagou incêndio às 2h da manhã. Descobriu um bug que custava R$ 40 mil por mês…</p>
</div>
<div>
<div class="mono" style="font-size:.7rem;color:var(--coral)">$ gzip -9 --lossy</div>
<div class="card" style="margin-top:.5rem">
<div class="mono muted" style="font-size:.6rem">output · 256 caracteres</div>
<p style="font-size:1rem;margin-top:.4rem">Desenvolvedor Full Stack · React · Node · AWS</p>
</div>
</div>
</div>

<v-click>

<p style="margin-top:1.4rem">Currículo e LinkedIn são <strong>compressão com perdas</strong>. O que se perde é justamente o que te diferencia.</p>

</v-click>

<!--
[3:45] Clique: 1 vez, no final.

O problema não é só de quem está começando.

Quem tem um ou dois anos de mercado já fez muita coisa. Por exemplo: migrou um sistema de pagamentos sem downtime, reduziu custo de infraestrutura, treinou pessoas novas.

Mas no LinkedIn isso vira uma linha: "Desenvolvedor Full Stack, React, Node, AWS". A mesma linha de milhares de outras pessoas.

[clique] Currículo e LinkedIn são compressão com perdas. O que se perde é exatamente o que diferencia você.
-->

---
class: compact
---

<div class="eyebrow">o problema · 4/5</div>

# A pilha

<div class="grid3" style="margin-top:1.6rem;text-align:center">
<div class="card"><div class="big" style="font-size:3rem">300+</div><p class="muted">candidaturas por contratação, 3× mais que em 2021</p></div>
<div class="card"><div class="big" style="font-size:3rem">× 7,4 s</div><p class="muted">por currículo, na primeira triagem</p></div>
<div class="card"><div class="big" style="font-size:3rem"><em>9 em 10</em></div><p class="muted">empresas usam software para filtrar ou ranquear antes de um humano</p></div>
</div>

<v-click>

<p style="margin-top:.8rem;font-size:.95rem">Mesmo sendo bom, você é <strong>uma linha num array de centenas</strong>. E ninguém faz <code>sort()</code> por talento: 88% das empresas admitem que o filtro descarta gente qualificada só por não bater exatamente com a descrição da vaga.</p>

</v-click>

<Guia :itens="[['ATS', 'Applicant Tracking System: o software que recebe, filtra e ranqueia candidaturas'], ['triagem', 'a primeira olhada, que decide se o currículo segue no processo']]" />

<Cite>Ashby (2026), Talent Trends. Ladders (2018), Eye-Tracking Study, estudo da indústria. Fuller et al. (2021), Hidden Workers: Untapped Talent, Harvard Business School e Accenture.</Cite>

<!--
[5:00] Clique: 1 vez, no final.

Agora o lado de quem contrata.

Segundo a Ashby, uma plataforma de recrutamento, cada contratação recebe em média mais de 300 candidaturas. É três vezes mais que em 2021.

Um estudo de eye-tracking da Ladders mediu que o recrutador olha um currículo por cerca de sete segundos na primeira triagem.

E antes de uma pessoa olhar, 9 em cada 10 empresas usam software para filtrar ou ranquear candidatos. Esse dado é de uma pesquisa de Harvard com a Accenture.

[clique] Na mesma pesquisa, 88% das empresas dizem que esse filtro descarta pessoas qualificadas só porque o currículo não bate exatamente com a descrição da vaga.

Então, mesmo sendo bom, você é uma linha num array de centenas. E ninguém ordena esse array por talento.
-->

---

<div class="eyebrow">o problema · 5/5</div>

# O algoritmo que todo mundo usa

<div class="grid2" style="align-items:center">
<div>

```java
for (Vaga vaga : linkedin.vagas()) {
  aplicar(vaga, curriculoGenerico);
  esperar(resposta); // 🦗
}
```

<p style="font-size:.9rem;margin-top:1rem">Esforço <code>O(n)</code> em candidaturas, com <strong>p</strong> minúsculo por envio. Funciona… devagar.</p>

<v-click>

<p style="font-size:.9rem">A pergunta certa não é "como mando mais?". É <strong>"como aumento o p?"</strong></p>

</v-click>
</div>
<div>
<ProbChart :cold="0.005" :warm="0.05" :n="100" />

<Guia :itens="[['p', 'chance de uma candidatura virar resposta'], ['n', 'número de candidaturas enviadas'], ['O(n)', 'o esforço cresce junto com n'], ['fórmula', 'P = 1 − (1 − p)ⁿ · valores ilustrativos']]" />
</div>
</div>

<!--
[6:15] Clique: 1 vez, no final.

A estratégia mais comum é este for: para cada vaga, mandar o mesmo currículo e esperar.

O esforço cresce de forma linear, O de n. E a chance de resposta por envio é pequena.

O gráfico mostra a probabilidade de receber pelo menos uma resposta. Os valores são ilustrativos.

Nele, p é a chance de uma candidatura virar resposta. E n é o número de candidaturas enviadas. A legenda embaixo do gráfico explica isso.

Com 0,5% de chance por envio, cem candidaturas dão cerca de 39%.

Se alguém já conhece o seu trabalho e a chance sobe para 5%, as mesmas cem candidaturas dão cerca de 99%.

[clique] Mandar mais currículos aumenta o n. Esta palestra é sobre aumentar o p.
-->

---
layout: center
---

<div class="eyebrow">a consequência</div>

# "Acho que eu ainda <span class="squiggle">não estou pronto</span>."

<v-click>

<p style="font-size:1.2rem;max-width:80%">Quando ninguém responde, a gente conclui que o problema é técnico. Às vezes é. Muitas vezes, o problema é que <strong>ninguém conseguiu ver</strong> o que você sabe.</p>

</v-click>

<v-click>

<p class="muted" style="font-size:.9rem">Numa pesquisa com 624 engenheiros de software em 26 países, <strong>52,7%</strong> relataram sentimentos de impostor frequentes ou intensos.</p>

</v-click>

<Guia :itens="[['síndrome do impostor', 'sentir que não é capaz o suficiente, mesmo com evidências do contrário']]" />

<Cite>Clance & Imes (1978), The impostor phenomenon. Guenes et al. (2024), Impostor Phenomenon in Software Engineers, ICSE-SEIS.</Cite>

<!--
[7:30] Clique: 2 vezes.

Quando ninguém responde, muita gente conclui: "ainda não estou pronto".

[clique] Às vezes isso é verdade. Mas muitas vezes o problema não é o que você sabe. É que ninguém conseguiu ver o que você sabe.

[clique] Isso é comum. Numa pesquisa com 624 engenheiros de software em 26 países, 52,7% relataram sentir síndrome do impostor com frequência.

Falta de resposta não é uma avaliação do seu código.
-->

---

<div class="eyebrow">dois problemas diferentes</div>

# Vamos separar as coisas

<div class="grid2" style="margin-top:1.4rem">
<div class="card">
<span class="tag hard">hard skills</span>
<h2 style="font-size:1.6rem;margin-top:.8rem">Ganhar experiência de verdade</h2>
<p class="muted" style="font-size:.9rem">Código, sistemas, debugging. Problema: sem vaga, parece que não tem onde praticar em projeto real.</p>
</div>
<div class="card">
<span class="tag soft">soft skills</span>
<h2 style="font-size:1.6rem;margin-top:.8rem">Comunicar o valor que você gera</h2>
<p class="muted" style="font-size:.9rem">Explicar, convencer, colaborar, se conectar. Problema: ninguém ensina, e quase ninguém pratica.</p>
</div>
</div>

<p style="margin-top:1.4rem">Primeiro o <strong>hard</strong>, depois o <strong>soft</strong>. Mas antes…</p>

<!--
[8:30] Clique: nenhum.

Então existem dois problemas diferentes.

O primeiro é de hard skill: ganhar experiência de verdade, mesmo sem a vaga.

O segundo é de soft skill: comunicar o valor do que você faz.

Vou falar primeiro do hard e depois do soft. Antes, vou explicar por que estou falando sobre isso.
-->

---
layout: center
---

<div class="eyebrow">prazer</div>

<div style="display:flex;align-items:center;gap:1.4rem">
<img src="/avatar.jpg" style="width:110px;height:110px;border-radius:50%;border:3px solid rgba(244,239,228,.2)">
<div>
<h1 style="margin:0">Breno <em>Andrade</em></h1>
<div style="display:flex;align-items:center;gap:.8rem;margin-top:.5rem">
<span class="mono" style="font-size:.7rem">Engineering Lead na</span>
<img src="/rounds-logo.svg" alt="Rounds" style="height:72px;width:auto;margin:-14px 0">
</div>
<p class="muted" style="font-size:.8rem;margin:.3rem 0 0">empresa de contratação dos EUA</p>
</div>
</div>

<div class="grid3" style="margin-top:1.4rem">
<div class="card" style="border-color:var(--coral)">
<div class="mono" style="font-size:.6rem;color:var(--coral)">mantenedor</div>
<div style="font-weight:600;margin:.2rem 0">node-pg-migrate</div>
<div class="big" style="font-size:2.6rem"><em>6,2M</em></div>
<p class="muted" style="font-size:.72rem;margin:0">downloads por mês · 1,5 mil ★</p>
</div>
<div class="card">
<div class="mono" style="font-size:.6rem;color:var(--coral)">criador</div>
<div style="font-weight:600;margin:.2rem 0">video-to-skill</div>
<div class="big" style="font-size:2.6rem">+100 mil</div>
<p class="muted" style="font-size:.72rem;margin:0">views · 196 ★ em 1 mês</p>
</div>
<div class="card">
<div class="mono" style="font-size:.6rem;color:var(--coral)">criador</div>
<div style="font-weight:600;margin:.2rem 0">vitepress-carbon</div>
<div class="big" style="font-size:2.6rem">75 mil</div>
<p class="muted" style="font-size:.72rem;margin:0">downloads por ano · 119 ★</p>
</div>
</div>

<p class="muted" style="font-size:.8rem;margin-top:1rem">Consultoria para startups na Europa desde 2019 · ofertas de startups da YC a uma das maiores fintechs do mundo, <strong>sem mandar currículo</strong></p>

<!--
[9:15] Clique: nenhum.

Meu nome é Breno Andrade.

Hoje eu sou Engineering Lead na Rounds, uma empresa de contratação dos Estados Unidos.

Embaixo estão os projetos open source que eu lidero.

O node-pg-migrate, onde eu sou um dos mantenedores, tem mais de 6 milhões de downloads por mês.

O video-to-skill, que eu criei em Rust, passou de 100 mil visualizações e chegou a quase 200 estrelas no primeiro mês depois que eu divulguei.

E o vitepress-carbon, um tema de documentação que eu criei, tem cerca de 75 mil downloads por ano.

Também faço consultoria para startups na Europa desde 2019. E as melhores oportunidades que eu recebi, de startups da YC a uma das maiores fintechs do mundo, vieram sem eu mandar currículo.

⚠️ Os números são de dezembro de 2026. Rode `npm run update-data` e confira o slide antes da palestra, porque os números do card são fixos no slide.
-->

---

<div class="eyebrow">meu currículo de verdade</div>

<div class="grid2" style="gap:2rem;align-items:start">
<div>
<GithubCard />
</div>
<div>
<p class="mono muted" style="font-size:.6rem;margin-bottom:.6rem">github.com/brenoepics · últimos 12 meses</p>
<ContribGraph />
<div style="margin-top:1rem"><ContribRepos /></div>
<p style="font-size:.95rem;margin-top:1rem">Ninguém precisa acreditar no que eu <em>digo</em>. Dá para <strong>ver</strong>.</p>
</div>
</div>

<!--
[10:30] Clique: nenhum.

Este é o meu currículo de verdade. Não é um PDF. É o meu perfil no GitHub.

À esquerda estão os projetos em que eu trabalho. À direita, as minhas contribuições do último ano.

Embaixo, estão alguns projetos de outras pessoas em que eu já contribuí, como o Ghostty, o VueUse e o Mockito. Alguns têm dezenas de milhares de estrelas.

Ele mostra o que eu faço, com que frequência e em quais projetos.

Ninguém precisa acreditar no que eu digo. Dá para ver.
-->

---

<div class="eyebrow">um exemplo concreto</div>

# node-pg-migrate em 12 meses

<DownloadsChart />

<p style="margin-top:.8rem">Comecei com PRs pequenos em 2024. Hoje sou um dos mantenedores. <strong>Nenhuma empresa me deu essa experiência: eu fui buscar.</strong></p>

<!--
[11:30] Clique: nenhum.

Um exemplo concreto. O node-pg-migrate é uma ferramenta de migrations de PostgreSQL para Node.js.

Em dezembro do ano passado, ele tinha cerca de 490 mil downloads por mês. Em novembro deste ano, cerca de 5,8 milhões.

Eu comecei com pull requests pequenos em 2024. Hoje eu sou um dos mantenedores.

Nenhuma empresa me deu essa experiência. Eu fui buscar.
-->

---

<div class="eyebrow">do outro lado da mesa</div>

# Eu também sou a <em>pilha</em>

<div class="grid3" style="margin-top:1.4rem">
<div class="card"><div class="mono" style="color:var(--coral);font-size:.65rem">li</div><p>milhares de currículos e perfis de LinkedIn</p></div>
<div class="card"><div class="mono" style="color:var(--coral);font-size:.65rem">construí</div><p>ferramentas de ATS e triagem de candidatos</p></div>
<div class="card"><div class="mono" style="color:var(--coral);font-size:.65rem">vi</div><p>o que as empresas realmente querem por trás da vaga</p></div>
</div>

<p style="margin-top:1.4rem">Então hoje eu falo dos <strong>dois lados</strong>: de quem procura e de quem filtra.</p>

<!--
[12:30] Clique: nenhum.

Tem mais um motivo para eu falar sobre isso. No meu trabalho, eu fico do lado de quem contrata.

Já li milhares de currículos e perfis no LinkedIn. Construí ferramentas de ATS e de triagem de candidatos. E vejo o que as empresas querem por trás de cada vaga.

Então hoje eu vou falar dos dois lados: de quem procura e de quem filtra.
-->

---
layout: section
---

<div class="eyebrow">parte 1 · hard skills</div>

# Experiência sem pedir <em>permissão</em>

<!--
[13:15] Clique: nenhum.

Parte um: hard skills.

Lembra do deadlock do começo? Para sair dele, uma das condições precisa cair.

O open source é uma forma de ganhar experiência técnica real sem esperar alguém te contratar primeiro.
-->

---

<div class="eyebrow">prática deliberada</div>

# Tutorial ensina sintaxe. Projeto real ensina o <em>ofício</em>.

<div class="grid2" style="margin-top:1.2rem">
<div class="card">
<div class="mono muted" style="font-size:.6rem">to-do app de tutorial</div>
<p style="font-size:1rem;margin-top:.5rem">O problema já tem resposta pronta. Ninguém revisa. Ninguém usa.</p>
</div>
<div class="card" style="border-color:var(--coral)">
<div class="mono" style="font-size:.6rem;color:var(--coral)">projeto open source</div>
<p style="font-size:1rem;margin-top:.5rem">Código de produção que você não escreveu. Review de quem mantém o projeto. Usuários reais abrindo bug.</p>
</div>
</div>

<p style="margin-top:1.2rem">A habilidade cresce com três coisas: uma tarefa <strong>um pouco acima</strong> do seu nível, <strong>feedback rápido</strong> de quem sabe mais e repetição. O open source tem as três.</p>

<Guia :itens="[['prática deliberada', 'treino focado no que você ainda não domina, com feedback'], ['mantenedor', 'pessoa que revisa e aceita mudanças num projeto']]" />

<Cite>Ericsson, K. A., Krampe, R. T. & Tesch-Römer, C. (1993). The Role of Deliberate Practice in the Acquisition of Expert Performance. Psychological Review, 100(3), 363–406.</Cite>

<!--
[13:30] Clique: nenhum.

Em 1993, o psicólogo Anders Ericsson estudou como as pessoas se tornam especialistas. Ele chamou o método de prática deliberada.

A habilidade cresce com três coisas: uma tarefa um pouco acima do seu nível, feedback rápido de alguém que sabe mais, e repetição.

Um to-do app de tutorial não tem nenhuma das três. O problema já tem resposta pronta, ninguém revisa e ninguém usa.

Um projeto open source tem as três. Você trabalha num código de produção que não escreveu, alguém experiente revisa o que você fez, e usuários reais encontram os bugs.
-->

---

<div class="eyebrow">code review</div>

# Cada review é uma <em>aula</em> de graça

<div class="grid2" style="margin-top:1.2rem">
<div class="card">
<p class="mono" style="font-size:.6rem;color:var(--coral)">o que o review entrega</p>
<p style="font-size:.95rem">Na Microsoft, devs esperavam que o code review servisse principalmente para <strong>achar bugs</strong>. Na prática, o que mais apareceu foi <strong>melhoria de código e troca de conhecimento</strong>.</p>
</div>
<div class="card">
<p class="mono" style="font-size:.6rem;color:var(--coral)">por que as pessoas contribuem</p>
<p style="font-size:.95rem">Numa pesquisa com 684 devs de 287 projetos open source, <strong>melhorar as próprias habilidades</strong> ficou entre os principais motivos para contribuir.</p>
</div>
</div>

<p style="margin-top:1.1rem;font-size:.95rem">Quem revisa o seu PR num projeto grande muitas vezes é alguém bem mais experiente que você. <strong>Isso é mentoria.</strong></p>

<Cite>Bacchelli, A. & Bird, C. (2013). Expectations, Outcomes, and Challenges of Modern Code Review. ICSE. Lakhani, K. & Wolf, R. (2005). Why Hackers Do What They Do. MIT Press.</Cite>

<!--
[14:45] Clique: nenhum.

Outra parte da experiência vem do code review.

Em 2013, pesquisadores estudaram o code review na Microsoft. Os desenvolvedores esperavam que o review servisse principalmente para achar bugs. Na prática, o que mais apareceu foi melhoria de código e troca de conhecimento.

Em outra pesquisa, com 684 desenvolvedores de 287 projetos open source, melhorar as próprias habilidades ficou entre os principais motivos para contribuir.

Quem revisa o seu pull request num projeto grande muitas vezes é alguém bem mais experiente do que você. Na prática, isso é mentoria.
-->

---
class: compact
---

<div class="eyebrow">o primeiro pr</div>

# Por onde <em>começar</em>

<div class="grid2" style="margin-top:1rem">
<div>

```bash
# issues abertas marcadas para iniciantes, em Java
$ gh search issues --label "good first issue" \
    --language java --state open
```

</div>
<div>

- Escolha uma ferramenta que **você já usa**
- Leia o `CONTRIBUTING.md` e **PRs já aceitos** para pegar o estilo
- Reproduza o bug com **um teste** antes de corrigir
- PR **pequeno**, explicando o problema e a solução

</div>
</div>

<Guia :itens="[['good first issue', 'etiqueta para issues boas para quem está começando no projeto'], ['CONTRIBUTING.md', 'arquivo com as regras para contribuir']]" />

<!--
[16:00] Clique: nenhum. (Pode pular se estiver atrasado.)

Quatro passos para o primeiro pull request.

Escolha uma ferramenta que você já usa. Você já entende o problema que ela resolve.

Leia o guia de contribuição e alguns pull requests que já foram aceitos. Eles mostram o estilo do projeto.

Antes de corrigir um bug, escreva um teste que reproduz o bug.

E mande um pull request pequeno, explicando o problema e a solução.

No slide tem um comando do GitHub CLI que lista issues abertas marcadas como boas para iniciantes.
-->

---

<div class="eyebrow">open source na prática</div>

# A escada

<div style="display:flex;align-items:flex-end;gap:.7rem;margin-top:1.4rem;height:260px">
<div class="card" style="flex:1;height:38%;box-sizing:border-box"><b>usar</b><p class="muted" style="font-size:.7rem;margin:.25rem 0 0;line-height:1.3">a ferramenta que você já usa</p></div>
<div class="card" style="flex:1;height:53%;box-sizing:border-box"><b>issue</b><p class="muted" style="font-size:.7rem;margin:.25rem 0 0;line-height:1.3">bug bem reproduzido</p></div>
<div class="card" style="flex:1;height:68%;box-sizing:border-box"><b>docs e testes</b><p class="muted" style="font-size:.7rem;margin:.25rem 0 0;line-height:1.3">o PR que todo mundo pula</p></div>
<div class="card" style="flex:1;height:84%;box-sizing:border-box"><b>código</b><p class="muted" style="font-size:.7rem;margin:.25rem 0 0;line-height:1.3">PRs pequenos e focados</p></div>
<div class="card" style="flex:1;height:100%;box-sizing:border-box;border-color:var(--coral)"><b style="color:var(--coral)">revisar e manter</b><p class="muted" style="font-size:.7rem;margin:.25rem 0 0;line-height:1.3">ajudar os próximos</p></div>
</div>

<p style="margin-top:1rem;font-size:.95rem">Não precisa começar pelo kernel do Linux. Comece pela <strong>ferramenta que travou seu projeto semana passada</strong>.</p>

<!--
[17:00] Clique: nenhum.

Contribuir com open source é uma escada. Não precisa começar pelo topo.

O primeiro degrau é usar uma ferramenta.

O segundo é abrir uma issue com um bug bem reproduzido.

O terceiro é melhorar a documentação ou escrever testes. Muita gente pula esse degrau, e os mantenedores valorizam muito.

O quarto é mandar pull requests de código, pequenos e focados.

O quinto é revisar o código de outras pessoas e ajudar a manter o projeto.

No node-pg-migrate, eu fiz esse caminho: comecei com pull requests pequenos em 2024 e hoje sou mantenedor.

Uma sugestão de primeiro passo é tradução. Eu fiz a tradução para português do npmx.dev, por exemplo.
-->

---

<div class="eyebrow">build in public</div>

# Aplicar para vagas é <em>polling</em>

<div class="grid2" style="margin-top:1rem">
<div>

```java
// polling: você vai atrás, um por um
scheduler.scheduleAtFixedRate(
    () -> aplicar(proximaVaga()),
    0, 1, TimeUnit.HOURS);
```

</div>
<div>

```java
// webhook: as oportunidades chegam até você
trabalhoPublico.onOportunidade(evento ->
    conversar(evento.pessoa()));
```

</div>
</div>

<v-click>

<p style="margin-top:1.2rem">Construir em público é registrar um webhook. Cada post, PR e projeto é um endpoint esperando evento.</p>

</v-click>

<Guia :itens="[['polling', 'perguntar de tempos em tempos se há novidade'], ['webhook', 'ser avisado automaticamente quando algo acontece'], ['build in public', 'mostrar publicamente o que você está construindo, enquanto constrói']]" />

<!--
[18:15] Clique: 1 vez, no final.

Uma comparação com programação.

Mandar currículo para vagas é como polling. Você pergunta "tem vaga?" de tempos em tempos. Gasta recurso. Na maioria das vezes, a resposta é vazia.

Construir em público é como registrar um webhook. Você publica o seu trabalho. Quando alguém precisa de alguém como você, o evento chega até você.

[clique] Cada post, cada pull request e cada projeto é um endpoint esperando um evento.
-->

---

<div class="eyebrow">luck surface area</div>

# Sorte = <em>fazer</em> × contar

<div class="grid2" style="margin-top:1.2rem;align-items:center">
<div>
<p>Quanto mais você <strong>faz</strong> e mais pessoas <strong>ficam sabendo</strong>, maior a superfície onde a sorte pode te encontrar.</p>
<p class="muted" style="font-size:.9rem">Fazer sem contar: ninguém vê. Contar sem fazer: ninguém acredita.</p>
</div>
<div class="card">
<p class="mono" style="font-size:.6rem;color:var(--coral)">um post de build in public</p>
<p style="font-size:.85rem">1. o que eu construí essa semana<br>2. o que deu errado<br>3. o que eu aprendi<br>4. o próximo passo</p>
<p class="muted" style="font-size:.7rem">Sem "estou animado em anunciar". Só o trabalho.</p>
</div>
</div>

<Cite>Jason C. Roberts (2010), "Increase Your Luck Surface Area", codusoperandi.com. Shawn Wang (2018), "Learn in Public", swyx.io.</Cite>

<!--
[19:15] Clique: nenhum.

Jason Roberts escreveu sobre um conceito chamado "superfície de sorte". A fórmula dele é: sorte é igual a fazer vezes contar.

Se você faz e não conta, ninguém vê. Se você conta e não faz, ninguém acredita.

Build in public não precisa ser um anúncio. Pode seguir quatro tópicos: o que eu construí, o que deu errado, o que eu aprendi e qual é o próximo passo.
-->

---
layout: section
---

<div class="eyebrow">parte 2 · soft skills</div>

# Seu código é a implementação. Comunicação é a <em>API</em>.

<!--
[20:15] Clique: nenhum.

Parte dois: soft skills.

Uma biblioteca boa sem documentação quase ninguém usa. Com pessoas é parecido. O seu código é a implementação. A comunicação é a API.
-->

---

<div class="eyebrow">por que importa</div>

# O mercado paga por <em>trabalhar junto</em>

<p style="margin-top:1rem;max-width:85%">De 1980 a 2012, empregos com muita interação social cresceram <strong>quase 12 pontos percentuais</strong> na força de trabalho dos EUA. Empregos de matemática com pouca interação, incluindo muitos de STEM, <strong>caíram 3,3 pontos</strong>. O que mais cresceu foi quem junta as duas coisas.</p>

<p class="muted" style="max-width:85%">Código bom é o mínimo. Saber explicar, negociar, revisar e ensinar é o que te diferencia.</p>

<Cite>Deming, D. (2017). The Growing Importance of Social Skills in the Labor Market. Quarterly Journal of Economics, 132(4), 1593–1640.</Cite>

<!--
[20:30] Clique: nenhum. (Pode pular se estiver atrasado.)

O economista David Deming, de Harvard, analisou o mercado de trabalho dos Estados Unidos entre 1980 e 2012.

Os empregos com muita interação social cresceram quase 12 pontos percentuais.

Os empregos de matemática com pouca interação, incluindo muitos de tecnologia, caíram 3,3 pontos.

Quem mais cresceu foi quem combina as duas coisas. Código bom é o mínimo. Saber explicar, revisar e ensinar diferencia.
-->

---

<div class="eyebrow">open source não é só código</div>

# O que o open source me deu <em>além</em> do código

<v-clicks>

- **Gente de todos os níveis.** Conversei com iniciantes e com pessoas muito relevantes da área, que respondem issue como qualquer um
- **Inglês.** Aprendi escrevendo descrição de PR, respondendo review e discutindo em issue
- **Meus primeiros freelas.** Vieram de pessoas que viram meu trabalho em projetos abertos
- **Ofertas.** De startups da YC a uma das maiores fintechs do mundo, sem currículo

</v-clicks>

<!--
[21:30] Clique: 4 vezes, um para cada item.

O open source não me deu só experiência técnica.

[clique] Me colocou em contato com pessoas de todos os níveis. Inclusive pessoas muito conhecidas na área, que respondem issues como qualquer outra pessoa.

[clique] Eu aprendi inglês escrevendo descrições de pull request e respondendo revisões de código.

[clique] Meus primeiros freelas vieram de pessoas que viram meu trabalho em projetos abertos.

[clique] E depois vieram as ofertas de emprego, sem eu mandar currículo.

[Um exemplo concreto: "Por exemplo, ______."]

⚠️ Complete o exemplo antes. Se preferir, apague essa linha.
-->

---
class: compact
---

<div class="eyebrow">a força dos laços fracos</div>

# Quem te indica <em>não</em> é seu melhor amigo

<div class="grid2" style="margin-top:1rem">
<div class="card">
<p class="mono" style="font-size:.6rem;color:var(--coral)">1973</p>
<p style="font-size:.88rem">Entre quem conseguiu emprego por um contato, <strong>83%</strong> via essa pessoa só ocasionalmente ou raramente. Só 17% via com frequência.</p>
</div>
<div class="card">
<p class="mono" style="font-size:.6rem;color:var(--coral)">2022 · 20 milhões de pessoas no LinkedIn</p>
<p style="font-size:.88rem">Experimento causal: conexões <strong>moderadamente fracas</strong> são as que mais geram mudança de emprego, e em setores digitais os laços fracos pesam ainda mais.</p>
</div>
</div>

<p style="margin-top:.8rem;font-size:.95rem">A comunidade open source é uma máquina de laços fracos: gente que <strong>conhece seu trabalho</strong>, mas não necessariamente você.</p>

<Guia :itens="[['laço forte', 'família e amigos próximos, com quem você fala sempre'], ['laço fraco', 'conhecidos, com quem você fala de vez em quando']]" />

<Cite>Granovetter, M. (1973). The Strength of Weak Ties. American Journal of Sociology, 78(6). Rajkumar et al. (2022). A causal test of the strength of weak ties. Science, 377(6612).</Cite>

<!--
[23:00] Clique: nenhum.

Em 1973, o sociólogo Mark Granovetter perguntou a pessoas como elas tinham conseguido o emprego atual.

Entre as que conseguiram por meio de um contato, 83% viam esse contato só de vez em quando ou raramente. Só 17% viam com frequência.

Em 2022, um experimento com mais de 20 milhões de pessoas no LinkedIn confirmou: conexões moderadamente fracas são as que mais geram mudança de emprego. E em setores digitais, como o nosso, os laços fracos pesam ainda mais.

A comunidade open source é feita de laços fracos: pessoas que conhecem o seu código, mas não necessariamente você.
-->

---

<div class="eyebrow">founders no linkedin</div>

# Comente como <em>engenheiro</em>, não como fã

```diff
- Que post incrível! Parabéns pela conquista 🚀
+ Testei a API nova de vocês com Postgres 17. O batch insert ficou
+ mais rápido, mas o retry ignora o timeout. Abri uma issue com a
+ reprodução: github.com/…/issues/412
```

<div class="grid3" style="margin-top:1rem">
<div class="card"><b>Siga quem constrói</b><p class="muted" style="font-size:.78rem">Em startup pequena, quem contrata costuma ser o próprio founder. E muitos postam o que estão construindo.</p></div>
<div class="card"><b>Comente com substância</b><p class="muted" style="font-size:.78rem">Uma pergunta técnica, um teste que você fez, uma experiência parecida.</p></div>
<div class="card"><b>Mensagem depois</b><p class="muted" style="font-size:.78rem">Depois de algumas interações, a sua DM já não vem de um estranho.</p></div>
</div>

<Guia :itens="[['founder', 'fundador ou fundadora de uma empresa'], ['DM', 'mensagem direta, privada']]" />

<!--
[24:30] Clique: nenhum.

Agora, formas práticas de usar soft skills. A primeira é o LinkedIn, de um jeito diferente.

Em startups pequenas, quem contrata costuma ser o próprio fundador. E muitos fundadores postam sobre o que estão construindo.

A maioria dos comentários nesses posts parece com a linha vermelha: um elogio genérico. Ninguém lembra de quem escreveu.

A linha verde é um comentário de engenheiro. Você testou o produto, encontrou algo e mostrou a prova.

Depois de algumas interações assim, uma mensagem direta curta já não vem de um estranho.
-->

---

<div class="eyebrow">feedback de produto</div>

# Seja útil <em>antes</em> de pedir

<div class="grid2" style="margin-top:1rem;align-items:start">
<div>

- Use o produto. Ache um bug ou uma melhoria **de verdade**
- Reporte com **reprodução**: passos, versão, o que esperava
- Se der, sugira o fix ou mande o **PR**
- Depois, uma mensagem **curta** com o link

</div>
<div class="card">
<p class="mono" style="font-size:.6rem;color:var(--coral)">exemplo</p>
<p style="font-size:.85rem">"Oi, Ana! Uso o [produto] e notei que o export trava com arquivos grandes. Abri uma issue com uma reprodução e uma ideia de fix (link). Já resolvi algo parecido no [projeto]. Toparia 15 min de conversa?"</p>
</div>
</div>

<p class="muted" style="margin-top:1rem;font-size:.9rem">Peça uma conversa, não um emprego.</p>

<!--
[25:45] Clique: nenhum.

A segunda forma é dar feedback de produto.

Fundadores costumam ler mensagens que resolvem um problema deles.

Use o produto e encontre um bug ou uma melhoria de verdade.

Reporte com reprodução: os passos, a versão e o que você esperava que acontecesse.

Se der, sugira a correção ou mande o pull request.

Depois, mande uma mensagem curta com o link. O slide tem um exemplo.

Repare que a mensagem pede uma conversa, não um emprego.
-->

---
class: compact
---

<div class="eyebrow">cold mail</div>

# Cold mail tem <em>schema</em>

<div class="grid2" style="margin-top:1rem;align-items:start">
<div>

```java
record ColdMail(
    String assunto,   // específico: "bug no export do X"
    String contexto,  // 1 frase: quem é você
    String valor,     // o que você fez ou encontrou
    URI prova,        // link: PR, demo, repositório
    String pedido     // pequeno: "15 min de conversa?"
) {}
```

</div>
<div class="card">
<div class="big" style="font-size:2.6rem"><em>50–125</em></div>
<p style="font-size:.85rem;margin:.2rem 0">palavras: a faixa com mais respostas numa análise de 40 milhões de emails</p>
<p class="muted" style="font-size:.75rem;margin:0">Sem resposta? Um follow-up depois de uma semana. Só um.</p>
</div>
</div>

<Guia :itens="[['cold mail', 'email para alguém que ainda não te conhece'], ['follow-up', 'mensagem de lembrete depois de alguns dias sem resposta']]" />

<Cite>Boomerang (2016), análise de 40 milhões de emails (dado de empresa, não estudo acadêmico).</Cite>

<!--
[26:45] Clique: nenhum.

A terceira forma é o cold mail: um email para alguém que ainda não te conhece.

Ele funciona melhor com uma estrutura fixa, como um record em Java.

Um assunto específico. Uma frase dizendo quem você é. O que você fez ou encontrou. Um link com a prova. E um pedido pequeno, como quinze minutos de conversa.

Sobre o tamanho: a Boomerang, uma empresa de ferramentas de email, analisou 40 milhões de emails. Os emails entre 50 e 125 palavras tiveram as maiores taxas de resposta.

É um dado de empresa, não um estudo acadêmico. Mas a direção é clara: curto funciona melhor.

Se não tiver resposta, mande um follow-up depois de uma semana. Só um.
-->

---
class: compact
---

<div class="eyebrow">formas alternativas</div>

# Job board é um <em>single point of failure</em>

```java
// redundância: vários canais rodando em paralelo
List.of(jobBoards, comunidades, openSource, linkedin, coldMail, eventos)
    .parallelStream()
    .forEach(Canal::participar);
```

<div class="grid3" style="margin-top:1rem">
<div class="card"><b>Comunidades</b><p class="muted" style="font-size:.78rem">Discord, Slack e fóruns dos projetos. Responder a dúvida de alguém também ensina você.</p></div>
<div class="card"><b>Eventos</b><p class="muted" style="font-size:.78rem">Meetups, hackathons e palestras. Vá mais de uma vez: na segunda, as pessoas lembram de você.</p></div>
<div class="card"><b>O produto da empresa</b><p class="muted" style="font-size:.78rem">Muitas empresas têm repositórios abertos. Um PR no projeto delas mostra interesse e habilidade juntos.</p></div>
</div>

<Guia :itens="[['single point of failure', 'uma peça que, se falhar, derruba o sistema inteiro']]" />

<!--
[28:15] Clique: nenhum.

A última ideia é não depender de um canal só.

Em sistemas, um single point of failure é uma peça que, se falhar, derruba tudo. Depender só de job board é isso.

A solução é redundância: vários canais funcionando ao mesmo tempo.

Comunidades: Discord, Slack e fóruns dos projetos. Responder a dúvida de outra pessoa também ensina você.

Eventos: meetups, hackathons e palestras. Vale ir mais de uma vez. Na segunda vez, as pessoas já lembram de você.

E o produto da empresa: muitas empresas têm repositórios abertos. Um pull request no projeto delas mostra interesse e habilidade ao mesmo tempo.
-->

---

<div class="eyebrow">o mercado que não aparece</div>

# Muita vaga é preenchida <em>antes</em> do post

<div class="grid2" style="margin-top:1rem;max-width:90%">
<div class="card"><div class="big" style="font-size:3.2rem">1% <span class="muted" style="font-size:1.6rem">→</span> <em>17%</em></div><p class="muted" style="font-size:.85rem">indicações são 1% das candidaturas, mas 17% das contratações</p></div>
<div class="card"><div class="big" style="font-size:3.2rem">3% <span class="muted" style="font-size:1.6rem">vs</span> <em>40%</em></div><p class="muted" style="font-size:.85rem">chegam à entrevista: candidatura comum vs indicação</p></div>
</div>

<p style="max-width:85%;font-size:.95rem">Indicados também tendem a <strong>ficar mais tempo</strong> na empresa. Por isso, muita vaga é resolvida antes de chegar no job board.</p>

<v-click>

<div class="card" style="margin-top:1rem;max-width:85%">
<p style="font-size:.95rem">Não é uma fórmula garantida. É pensar fora da caixa: o mesmo dev que <strong>procura outra abordagem quando um bug não cede</strong> também pode procurar outra abordagem para o emprego.</p>
</div>

</v-click>

<Cite>Ashby (2025), "Are referred candidates more likely to get hired?" e "How many hires really come from inbound?". Burks et al. (2015), QJE. Brown, Setren & Topa (2016), Journal of Labor Economics.</Cite>

<!--
[29:30] Clique: 1 vez, no final.

Por que esses canais funcionam? Por causa de como as vagas são preenchidas.

A Ashby analisou milhões de candidaturas.

Indicações são 1% das candidaturas, mas 17% das contratações.

Uma candidatura comum chega à entrevista em 3% dos casos. Uma indicação chega em 40%.

Estudos acadêmicos também mostram que pessoas indicadas ficam mais tempo na empresa.

Por isso, muitas vagas são resolvidas antes de chegar num site de vagas.

[clique] Isso não é uma fórmula garantida. É pensar fora da caixa. Quando um bug não cede, a gente tenta outra abordagem. Com a busca de emprego, dá para fazer o mesmo.
-->

---
layout: section
---

<div class="eyebrow">parte 3 · do outro lado da mesa</div>

# O que eu vi lendo <em>milhares</em> de currículos

<!--
[30:30] Clique: nenhum.

Parte três. Agora eu falo do ponto de vista de quem lê o seu currículo.
-->

---

<div class="eyebrow">code review do seu currículo</div>

# Onde os devs <em>falham</em>

```diff
- Responsável pelo desenvolvimento de APIs utilizando Node.js, React,
- Docker, AWS, Kubernetes, MongoDB, Redis, GraphQL, Jest, CI/CD…
+ Reduzi o tempo de resposta da API de checkout de 800 ms para 120 ms
+ (Node.js + PostgreSQL), o que cortou o abandono de carrinho.

- Desenvolvedor Full Stack apaixonado por tecnologia
+ Engenheiro Backend · Node.js e PostgreSQL · mantenedor do node-pg-migrate
```

<div class="grid3" style="margin-top:1rem;font-size:.8rem">
<div>❌ lista de tecnologias sem contexto</div>
<div>❌ "responsável por" em vez de resultado</div>
<div>❌ nenhum link para ver o trabalho</div>
</div>

<!--
[30:45] Clique: nenhum.

Este slide é um code review de um currículo. As linhas vermelhas são o que eu mais vejo. As verdes são uma versão melhor. Os exemplos são ilustrativos.

A primeira linha vermelha diz "responsável pelo desenvolvimento de APIs" e lista doze tecnologias. Ela não diz o que a pessoa fez.

A versão verde diz o resultado: o tempo de resposta caiu de 800 para 120 milissegundos. Diz a tecnologia usada e por que isso importou.

Os três erros mais comuns que eu vejo são: lista de tecnologias sem contexto, "responsável por" no lugar de resultado, e nenhum link para ver o trabalho.
-->

---
class: compact
---

<div class="eyebrow">linkedin é um índice de busca</div>

# Seu headline é a <em>primary key</em>

<div class="grid2" style="margin-top:1rem;align-items:start">
<div>
<p style="font-size:.95rem">Recrutadores não só recebem candidaturas: eles <strong>buscam</strong>. Em tech, cerca de <strong>1 em cada 4 contratações</strong> vem de sourcing. A busca do LinkedIn Recruiter combina <strong>cargo, skills e empresa</strong>, e agentes de IA procuram evidência no texto do seu perfil.</p>
<p class="muted" style="font-size:.85rem">Se a palavra não está lá, você não aparece no <code>WHERE</code>.</p>
</div>
<div>

```sql
SELECT * FROM perfis
WHERE cargo ILIKE '%backend%'
  AND 'PostgreSQL' = ANY(skills)
  AND aberto_a_remoto
ORDER BY relevancia DESC
LIMIT 25;
```

</div>
</div>

<Guia :itens="[['sourcing', 'quando o recrutador procura candidatos em vez de esperar candidaturas'], ['primary key', 'o campo usado para encontrar um registro; aqui, o seu headline']]" />

<Cite>Guo et al. (2019), "The AI Behind LinkedIn Recruiter Search and Recommendation Systems", LinkedIn Engineering. Ashby (2025), "How many hires really come from inbound?".</Cite>

<!--
[32:30] Clique: nenhum.

Recrutadores não só recebem candidaturas. Eles também buscam. Em tecnologia, cerca de uma em cada quatro contratações vem de busca ativa, o chamado sourcing.

A busca do LinkedIn Recruiter combina cargo, skills e empresa. E hoje também existem agentes de IA que procuram evidências no texto do seu perfil.

Se a palavra não está no seu perfil, você não aparece no resultado dessa query.

Um exemplo com o meu headline.

Antes: "Engineering Lead at Rounds, OSS Maintainer, Rust, Java e Kotlin".

Depois: "Engineering Lead at Rounds, mantenedor do node-pg-migrate com mais de 5 milhões de downloads por mês, Java, Kotlin, Rust e TypeScript".

A regra é: cargo padrão primeiro, depois duas ou três tecnologias, depois uma prova.
-->

---

<div class="eyebrow">lendo a vaga por trás</div>

# Requisito é <em>proxy</em>

<div class="grid2" style="margin-top:1rem">
<div class="card">
<div class="mono muted" style="font-size:.6rem">o que está escrito</div>
<p style="font-size:.95rem">"5+ anos de React"<br>"Experiência com sistemas distribuídos"<br>"Inglês fluente"</p>
</div>
<div class="card" style="border-color:var(--coral)">
<div class="mono" style="font-size:.6rem;color:var(--coral)">o que geralmente querem dizer</div>
<p style="font-size:.95rem">"Entrega sem precisar de supervisão"<br>"Já viu coisa quebrar em produção"<br>"Consegue discutir uma decisão técnica com o time"</p>
</div>
</div>

<p style="margin-top:1.2rem">A lista de requisitos é uma <strong>lista de desejos</strong>. Se você consegue <strong>provar</strong> o que está por trás dela, aplique.</p>

<!--
[33:45] Clique: nenhum.

Lendo vagas no meu trabalho, eu percebi que requisito é um proxy.

"Cinco anos de React" normalmente quer dizer "consegue entregar sem supervisão".

"Experiência com sistemas distribuídos" normalmente quer dizer "já viu coisa quebrar em produção".

"Inglês fluente" normalmente quer dizer "consegue discutir uma decisão técnica com o time".

A lista de requisitos é uma lista de desejos. Se você consegue provar o que está por trás dela, vale se candidatar.
-->

---

<div class="eyebrow">e a gringa?</div>

# O que muda ao trabalhar para fora

<div class="grid2" style="margin-top:1rem">
<div class="card"><b>Inglês</b><p class="muted" style="font-size:.85rem">Não precisa ser perfeito, precisa ser claro. Treine explicando seus próprios PRs em voz alta.</p></div>
<div class="card"><b>Fuso horário</b><p class="muted" style="font-size:.85rem">O Brasil tem boa sobreposição com os EUA e a Europa. Use isso a seu favor.</p></div>
<div class="card"><b>Contrato</b><p class="muted" style="font-size:.85rem">Normalmente como contractor ou via empresa intermediária. Entenda impostos antes de assinar.</p></div>
<div class="card"><b>Processo</b><p class="muted" style="font-size:.85rem">Menos currículo, mais conversa e projeto. O que você construiu em público vira assunto da entrevista.</p></div>
</div>

<!--
[35:00] Clique: nenhum. (Pode pular se estiver atrasado.)

Quatro coisas mudam quando você trabalha para fora.

Inglês: não precisa ser perfeito. Precisa ser claro. Um bom treino é explicar os seus próprios pull requests em voz alta.

Fuso horário: o Brasil tem boa sobreposição com os Estados Unidos e com a Europa.

Contrato: normalmente é como contractor ou por uma empresa intermediária. Converse com um contador antes de assinar.

Processo: tem menos currículo e mais conversa. O que você construiu em público vira assunto da entrevista.
-->

---

<div class="eyebrow">resumindo</div>

# Um algoritmo <em>melhor</em>

```java {all|2|3|4|5|8}
while (true) {
  construir();   // hard skill, em projeto real
  publicar();    // build in public
  ajudar();      // open source e comunidade: laços fracos
  conversar();   // soft skill
}
// sem garantia de O(1). mas o p sobe a cada iteração.
```

<!--
[36:15] Clique: 5 vezes, um por linha.

Para resumir, este é um algoritmo melhor.

[clique] Construir: hard skill, ganha em projeto real.

[clique] Publicar: build in public.

[clique] Ajudar: open source e comunidade, que geram laços fracos.

[clique] Conversar: soft skill.

[clique] E repetir. Não há garantia de resultado imediato. Mas a probabilidade aumenta a cada iteração.
-->

---

<div class="eyebrow">para fazer essa semana</div>

# Três commits

<div class="grid3" style="margin-top:1.4rem">
<div class="card"><div class="big" style="font-size:3rem"><em>1</em></div><p>Abra <strong>uma issue ou PR</strong> numa ferramenta que você usa</p></div>
<div class="card"><div class="big" style="font-size:3rem"><em>2</em></div><p>Reescreva seu <strong>headline</strong>: cargo, stack e uma prova</p></div>
<div class="card"><div class="big" style="font-size:3rem"><em>3</em></div><p>Publique <strong>uma coisa</strong> que você construiu ou aprendeu</p></div>
</div>

<!--
[37:15] Clique: nenhum.

Três ações para esta semana.

Um: abrir uma issue ou um pull request numa ferramenta que você usa.

Dois: reescrever o headline do LinkedIn com cargo, tecnologias e uma prova.

Três: publicar uma coisa que você construiu ou aprendeu.
-->

---
layout: center
class: text-center
---

<div class="eyebrow">perguntas</div>

# <em>Obrigado</em>

<div style="display:flex;gap:2.5rem;justify-content:center;align-items:center;margin-top:1.2rem">
<img src="/qr.svg" style="width:170px;height:170px;background:var(--cream);padding:10px;border-radius:12px">
<div class="mono" style="text-align:left;font-size:.8rem;line-height:2">
breno.tech<br>
github.com/brenoepics<br>
linkedin.com/in/breno-andrade-l
</div>
</div>

<p class="muted" style="font-size:.95rem;margin-top:1.2rem">Se você abrir seu primeiro PR depois desta palestra, pode me mandar o link.</p>

<!--
[38:00] Clique: nenhum.

Obrigado. Os meus contatos estão na tela, e o QR code leva para o meu site.

Se você abrir o seu primeiro pull request depois desta palestra, pode me mandar o link.

Agora eu respondo as perguntas.
-->
