# Roteiro · Seu GitHub é o seu currículo

**Duração-alvo:** cerca de 38 minutos de fala, mais perguntas. Pulando os slides marcados, cerca de 35.

## Como usar este roteiro

- Cada slide tem o **texto exato** para falar. Você pode ler como está. Ler das notas é normal em palestra técnica.
- O mesmo texto aparece nas **notas do apresentador**: rode `npm run dev` e aperte `P`. Você vê o slide atual, o próximo, o texto e um cronômetro.
- **Clique** diz quantas vezes avançar antes de ir para o próximo slide. Avance quando terminar a frase indicada.
- Não há interação com a plateia, piadas improvisadas nem perguntas no meio da fala. As perguntas ficam para o final.
- Partes entre `[colchetes]` são para você completar antes, com a sua informação real. Depois de completar, leia normalmente.
- No final deste arquivo há **respostas preparadas** para as perguntas mais prováveis.
- Alguns slides têm uma caixa **"guia"** que explica os termos técnicos (p, n, ATS, polling…). Você não precisa ler a caixa em voz alta: ela está ali para a plateia.

## Mapa do tempo

| Bloco | Slides | Tempo | Acumulado |
|---|---|---|---|
| Abertura | 1–2 | 1,5 min | 1:30 |
| O problema | 3–9 | 7,5 min | 9:00 |
| Quem sou eu | 10–13 | 4 min | 13:00 |
| Parte 1 · hard skills | 14–20 | 7 min | 20:15 |
| Parte 2 · soft skills | 21–29 | 10 min | 30:30 |
| Parte 3 · do outro lado da mesa | 30–34 | 6 min | 36:15 |
| Fechamento | 35–37 | 2 min | 38:30 |

**Se estiver atrasado:** pule os slides 17, 22 e 34. Você recupera uns 3 minutos.
**Como saber se está atrasado:** no slide 14 o cronômetro deve marcar perto de 13 minutos. No slide 30, perto de 30 minutos.

---

## Abertura

### 1 · Capa · 0:00
**Clique:** nenhum.
**Fala:**
> Boa noite. Obrigado à organização pelo convite.
> O título desta palestra é "Seu GitHub é o seu currículo". Vou falar sobre como ganhar experiência fora do trabalho, usar open source para ganhar experiência e entrar na comunidade, e conseguir oportunidades, inclusive fora do Brasil.
> Primeiro, eu vou falar do problema. Depois, do lado técnico. Depois, do lado de comunicação. E no final, do ponto de vista de quem contrata. As perguntas ficam para o final.

### 2 · Três situações comuns · 0:30
**Clique:** 3 vezes, um para cada item.
**Fala:**
> Vou começar com três situações comuns.
> [clique] Mandar mais de 50 currículos e não receber resposta.
> [clique] Ver uma vaga júnior pedindo 3 anos de experiência.
> [clique] Deixar de se candidatar por achar que não é bom o suficiente.
> Esta palestra é sobre essas três situações.

---

## O problema

### 3 · Deadlock · 1:30
**Clique:** 4 vezes. Os três primeiros destacam trechos do código. O último mostra a frase de baixo.
**Fala:**
> Em programação, deadlock é quando duas threads esperam uma pela outra para sempre.
> [clique] A primeira thread é a empresa. Ela segura a vaga e espera experiência.
> [clique] A segunda thread é você. Você segura a experiência que ainda não tem e espera a vaga.
> [clique] Nenhuma das duas libera o lock. O programa trava.
> O primeiro emprego funciona assim. Para ter a vaga, precisa de experiência. Para ter experiência, precisa da vaga.
> [clique] Para sair de um deadlock, é preciso quebrar uma das condições. Hoje eu vou quebrar a condição de que experiência só vem de emprego.

### 4 · 42% · 3:00
**Clique:** nenhum.
**Fala:**
> Isso aparece nos dados.
> Segundo o Indeed, 42% das vagas de tecnologia nos Estados Unidos pedem cinco anos ou mais de experiência. Em 2022 eram 37%.
> E as vagas com título de júnior caíram 34% em relação a cinco anos antes.

### 5 · E quem já trabalha? · 3:45
**Clique:** 1 vez, no final.
**Fala:**
> O problema não é só de quem está começando.
> Quem tem um ou dois anos de mercado já fez muita coisa. Por exemplo: migrou um sistema de pagamentos sem downtime, reduziu custo de infraestrutura, treinou pessoas novas.
> Mas no LinkedIn isso vira uma linha: "Desenvolvedor Full Stack, React, Node, AWS". A mesma linha de milhares de outras pessoas.
> [clique] Currículo e LinkedIn são compressão com perdas. O que se perde é exatamente o que diferencia você.

### 6 · A pilha · 5:00
**Clique:** 1 vez, no final.
**Fala:**
> Agora o lado de quem contrata.
> Segundo a Ashby, uma plataforma de recrutamento, cada contratação recebe em média mais de 300 candidaturas. É três vezes mais que em 2021.
> Um estudo de eye-tracking da Ladders mediu que o recrutador olha um currículo por cerca de sete segundos na primeira triagem.
> E antes de uma pessoa olhar, 9 em cada 10 empresas usam software para filtrar ou ranquear candidatos. Esse dado é de uma pesquisa de Harvard com a Accenture.
> [clique] Na mesma pesquisa, 88% das empresas dizem que esse filtro descarta pessoas qualificadas só porque o currículo não bate exatamente com a descrição da vaga.
> Então, mesmo sendo bom, você é uma linha num array de centenas. E ninguém ordena esse array por talento.

### 7 · O algoritmo que todo mundo usa · 6:15
**Clique:** 1 vez, no final.
**Fala:**
> A estratégia mais comum é este for: para cada vaga, mandar o mesmo currículo e esperar.
> O esforço cresce de forma linear, O de n. E a chance de resposta por envio é pequena.
> O gráfico mostra a probabilidade de receber pelo menos uma resposta. Os valores são ilustrativos.
> Nele, p é a chance de uma candidatura virar resposta. E n é o número de candidaturas enviadas. A legenda embaixo do gráfico explica isso.
> Com 0,5% de chance por envio, cem candidaturas dão cerca de 39%.
> Se alguém já conhece o seu trabalho e a chance sobe para 5%, as mesmas cem candidaturas dão cerca de 99%.
> [clique] Mandar mais currículos aumenta o n. Esta palestra é sobre aumentar o p.

### 8 · "Não estou pronto" · 7:30
**Clique:** 2 vezes.
**Fala:**
> Quando ninguém responde, muita gente conclui: "ainda não estou pronto".
> [clique] Às vezes isso é verdade. Mas muitas vezes o problema não é o que você sabe. É que ninguém conseguiu ver o que você sabe.
> [clique] Isso é comum. Numa pesquisa com 624 engenheiros de software em 26 países, 52,7% relataram sentir síndrome do impostor com frequência.
> Falta de resposta não é uma avaliação do seu código.

### 9 · Dois problemas diferentes · 8:30
**Clique:** nenhum.
**Fala:**
> Então existem dois problemas diferentes.
> O primeiro é de hard skill: ganhar experiência de verdade, mesmo sem a vaga.
> O segundo é de soft skill: comunicar o valor do que você faz.
> Vou falar primeiro do hard e depois do soft. Antes, vou explicar por que estou falando sobre isso.

---

## Quem sou eu

### 10 · Prazer · 9:15
**Clique:** nenhum.
**Fala:**
> Meu nome é Breno Andrade.
> Hoje eu sou Engineering Lead na Rounds, uma empresa de contratação dos Estados Unidos.
> Embaixo estão os projetos open source que eu lidero.
> O node-pg-migrate, onde eu sou um dos mantenedores, tem mais de 6 milhões de downloads por mês.
> O video-to-skill, que eu criei em Rust, passou de 100 mil visualizações e chegou a quase 200 estrelas no primeiro mês depois que eu divulguei.
> E o vitepress-carbon, um tema de documentação que eu criei, tem cerca de 75 mil downloads por ano.
> Também faço consultoria para startups na Europa desde 2019. E as melhores oportunidades que eu recebi, de startups da YC a uma das maiores fintechs do mundo, vieram sem eu mandar currículo.

⚠️ Os números são de dezembro de 2026. Rode `npm run update-data` e confira o slide antes da palestra, porque os números do card são fixos no slide.

### 11 · Meu currículo de verdade · 10:30
**Clique:** nenhum.
**Fala:**
> Este é o meu currículo de verdade. Não é um PDF. É o meu perfil no GitHub.
> À esquerda estão os projetos em que eu trabalho. À direita, as minhas contribuições do último ano.
> Embaixo, estão alguns projetos de outras pessoas em que eu já contribuí, como o Ghostty, o VueUse e o Mockito. Alguns têm dezenas de milhares de estrelas.
> Ele mostra o que eu faço, com que frequência e em quais projetos.
> Ninguém precisa acreditar no que eu digo. Dá para ver.

### 12 · node-pg-migrate em 12 meses · 11:30
**Clique:** nenhum.
**Fala:**
> Um exemplo concreto. O node-pg-migrate é uma ferramenta de migrations de PostgreSQL para Node.js.
> Em dezembro do ano passado, ele tinha cerca de 490 mil downloads por mês. Em novembro deste ano, cerca de 5,8 milhões.
> Eu comecei com pull requests pequenos em 2024. Hoje eu sou um dos mantenedores.
> Nenhuma empresa me deu essa experiência. Eu fui buscar.

### 13 · Do outro lado da mesa · 12:30
**Clique:** nenhum.
**Fala:**
> Tem mais um motivo para eu falar sobre isso. No meu trabalho, eu fico do lado de quem contrata.
> Já li milhares de currículos e perfis no LinkedIn. Construí ferramentas de ATS e de triagem de candidatos. E vejo o que as empresas querem por trás de cada vaga.
> Então hoje eu vou falar dos dois lados: de quem procura e de quem filtra.

---

## Parte 1 · Hard skills

### 14 · Divisor · 13:15
**Clique:** nenhum.
**Fala:**
> Parte um: hard skills.
> Lembra do deadlock do começo? Para sair dele, uma das condições precisa cair.
> O open source é uma forma de ganhar experiência técnica real sem esperar alguém te contratar primeiro.

### 15 · Prática deliberada · 13:30
**Clique:** nenhum.
**Fala:**
> Em 1993, o psicólogo Anders Ericsson estudou como as pessoas se tornam especialistas. Ele chamou o método de prática deliberada.
> A habilidade cresce com três coisas: uma tarefa um pouco acima do seu nível, feedback rápido de alguém que sabe mais, e repetição.
> Um to-do app de tutorial não tem nenhuma das três. O problema já tem resposta pronta, ninguém revisa e ninguém usa.
> Um projeto open source tem as três. Você trabalha num código de produção que não escreveu, alguém experiente revisa o que você fez, e usuários reais encontram os bugs.

### 16 · Code review é aula · 14:45
**Clique:** nenhum.
**Fala:**
> Outra parte da experiência vem do code review.
> Em 2013, pesquisadores estudaram o code review na Microsoft. Os desenvolvedores esperavam que o review servisse principalmente para achar bugs. Na prática, o que mais apareceu foi melhoria de código e troca de conhecimento.
> Em outra pesquisa, com 684 desenvolvedores de 287 projetos open source, melhorar as próprias habilidades ficou entre os principais motivos para contribuir.
> Quem revisa o seu pull request num projeto grande muitas vezes é alguém bem mais experiente do que você. Na prática, isso é mentoria.

### 17 · Por onde começar · 16:00
**Clique:** nenhum. (Pode pular se estiver atrasado.)
**Fala:**
> Quatro passos para o primeiro pull request.
> Escolha uma ferramenta que você já usa. Você já entende o problema que ela resolve.
> Leia o guia de contribuição e alguns pull requests que já foram aceitos. Eles mostram o estilo do projeto.
> Antes de corrigir um bug, escreva um teste que reproduz o bug.
> E mande um pull request pequeno, explicando o problema e a solução.
> No slide tem um comando do GitHub CLI que lista issues abertas marcadas como boas para iniciantes.

### 18 · A escada · 17:00
**Clique:** nenhum.
**Fala:**
> Contribuir com open source é uma escada. Não precisa começar pelo topo.
> O primeiro degrau é usar uma ferramenta.
> O segundo é abrir uma issue com um bug bem reproduzido.
> O terceiro é melhorar a documentação ou escrever testes. Muita gente pula esse degrau, e os mantenedores valorizam muito.
> O quarto é mandar pull requests de código, pequenos e focados.
> O quinto é revisar o código de outras pessoas e ajudar a manter o projeto.
> No node-pg-migrate, eu fiz esse caminho: comecei com pull requests pequenos em 2024 e hoje sou mantenedor.
> Uma sugestão de primeiro passo é tradução. Eu fiz a tradução para português do npmx.dev, por exemplo.

### 19 · Polling vs webhook · 18:15
**Clique:** 1 vez, no final.
**Fala:**
> Uma comparação com programação.
> Mandar currículo para vagas é como polling. Você pergunta "tem vaga?" de tempos em tempos. Gasta recurso. Na maioria das vezes, a resposta é vazia.
> Construir em público é como registrar um webhook. Você publica o seu trabalho. Quando alguém precisa de alguém como você, o evento chega até você.
> [clique] Cada post, cada pull request e cada projeto é um endpoint esperando um evento.

### 20 · Luck surface area · 19:15
**Clique:** nenhum.
**Fala:**
> Jason Roberts escreveu sobre um conceito chamado "superfície de sorte". A fórmula dele é: sorte é igual a fazer vezes contar.
> Se você faz e não conta, ninguém vê. Se você conta e não faz, ninguém acredita.
> Build in public não precisa ser um anúncio. Pode seguir quatro tópicos: o que eu construí, o que deu errado, o que eu aprendi e qual é o próximo passo.

---

## Parte 2 · Soft skills

### 21 · Divisor · 20:15
**Clique:** nenhum.
**Fala:**
> Parte dois: soft skills.
> Uma biblioteca boa sem documentação quase ninguém usa. Com pessoas é parecido. O seu código é a implementação. A comunicação é a API.

### 22 · Deming · 20:30
**Clique:** nenhum. (Pode pular se estiver atrasado.)
**Fala:**
> O economista David Deming, de Harvard, analisou o mercado de trabalho dos Estados Unidos entre 1980 e 2012.
> Os empregos com muita interação social cresceram quase 12 pontos percentuais.
> Os empregos de matemática com pouca interação, incluindo muitos de tecnologia, caíram 3,3 pontos.
> Quem mais cresceu foi quem combina as duas coisas. Código bom é o mínimo. Saber explicar, revisar e ensinar diferencia.

### 23 · O que o open source me deu além do código · 21:30
**Clique:** 4 vezes, um para cada item.
**Fala:**
> O open source não me deu só experiência técnica.
> [clique] Me colocou em contato com pessoas de todos os níveis. Inclusive pessoas muito conhecidas na área, que respondem issues como qualquer outra pessoa.
> [clique] Eu aprendi inglês escrevendo descrições de pull request e respondendo revisões de código.
> [clique] Meus primeiros freelas vieram de pessoas que viram meu trabalho em projetos abertos.
> [clique] E depois vieram as ofertas de emprego, sem eu mandar currículo.
> [Um exemplo concreto: "Por exemplo, ______."]

⚠️ Complete o exemplo antes. Se preferir, apague essa linha.

### 24 · Laços fracos · 23:00
**Clique:** nenhum.
**Fala:**
> Em 1973, o sociólogo Mark Granovetter perguntou a pessoas como elas tinham conseguido o emprego atual.
> Entre as que conseguiram por meio de um contato, 83% viam esse contato só de vez em quando ou raramente. Só 17% viam com frequência.
> Em 2022, um experimento com mais de 20 milhões de pessoas no LinkedIn confirmou: conexões moderadamente fracas são as que mais geram mudança de emprego. E em setores digitais, como o nosso, os laços fracos pesam ainda mais.
> A comunidade open source é feita de laços fracos: pessoas que conhecem o seu código, mas não necessariamente você.

### 25 · Founders no LinkedIn · 24:30
**Clique:** nenhum.
**Fala:**
> Agora, formas práticas de usar soft skills. A primeira é o LinkedIn, de um jeito diferente.
> Em startups pequenas, quem contrata costuma ser o próprio fundador. E muitos fundadores postam sobre o que estão construindo.
> A maioria dos comentários nesses posts parece com a linha vermelha: um elogio genérico. Ninguém lembra de quem escreveu.
> A linha verde é um comentário de engenheiro. Você testou o produto, encontrou algo e mostrou a prova.
> Depois de algumas interações assim, uma mensagem direta curta já não vem de um estranho.

### 26 · Feedback de produto · 25:45
**Clique:** nenhum.
**Fala:**
> A segunda forma é dar feedback de produto.
> Fundadores costumam ler mensagens que resolvem um problema deles.
> Use o produto e encontre um bug ou uma melhoria de verdade.
> Reporte com reprodução: os passos, a versão e o que você esperava que acontecesse.
> Se der, sugira a correção ou mande o pull request.
> Depois, mande uma mensagem curta com o link. O slide tem um exemplo.
> Repare que a mensagem pede uma conversa, não um emprego.

### 27 · Cold mail · 26:45
**Clique:** nenhum.
**Fala:**
> A terceira forma é o cold mail: um email para alguém que ainda não te conhece.
> Ele funciona melhor com uma estrutura fixa, como um record em Java.
> Um assunto específico. Uma frase dizendo quem você é. O que você fez ou encontrou. Um link com a prova. E um pedido pequeno, como quinze minutos de conversa.
> Sobre o tamanho: a Boomerang, uma empresa de ferramentas de email, analisou 40 milhões de emails. Os emails entre 50 e 125 palavras tiveram as maiores taxas de resposta.
> É um dado de empresa, não um estudo acadêmico. Mas a direção é clara: curto funciona melhor.
> Se não tiver resposta, mande um follow-up depois de uma semana. Só um.

### 28 · Single point of failure · 28:15
**Clique:** nenhum.
**Fala:**
> A última ideia é não depender de um canal só.
> Em sistemas, um single point of failure é uma peça que, se falhar, derruba tudo. Depender só de job board é isso.
> A solução é redundância: vários canais funcionando ao mesmo tempo.
> Comunidades: Discord, Slack e fóruns dos projetos. Responder a dúvida de outra pessoa também ensina você.
> Eventos: meetups, hackathons e palestras. Vale ir mais de uma vez. Na segunda vez, as pessoas já lembram de você.
> E o produto da empresa: muitas empresas têm repositórios abertos. Um pull request no projeto delas mostra interesse e habilidade ao mesmo tempo.

### 29 · Vagas preenchidas antes do post · 29:30
**Clique:** 1 vez, no final.
**Fala:**
> Por que esses canais funcionam? Por causa de como as vagas são preenchidas.
> A Ashby analisou milhões de candidaturas.
> Indicações são 1% das candidaturas, mas 17% das contratações.
> Uma candidatura comum chega à entrevista em 3% dos casos. Uma indicação chega em 40%.
> Estudos acadêmicos também mostram que pessoas indicadas ficam mais tempo na empresa.
> Por isso, muitas vagas são resolvidas antes de chegar num site de vagas.
> [clique] Isso não é uma fórmula garantida. É pensar fora da caixa. Quando um bug não cede, a gente tenta outra abordagem. Com a busca de emprego, dá para fazer o mesmo.

---

## Parte 3 · Do outro lado da mesa

### 30 · Divisor · 30:30
**Clique:** nenhum.
**Fala:**
> Parte três. Agora eu falo do ponto de vista de quem lê o seu currículo.

### 31 · Code review do currículo · 30:45
**Clique:** nenhum.
**Fala:**
> Este slide é um code review de um currículo. As linhas vermelhas são o que eu mais vejo. As verdes são uma versão melhor. Os exemplos são ilustrativos.
> A primeira linha vermelha diz "responsável pelo desenvolvimento de APIs" e lista doze tecnologias. Ela não diz o que a pessoa fez.
> A versão verde diz o resultado: o tempo de resposta caiu de 800 para 120 milissegundos. Diz a tecnologia usada e por que isso importou.
> Os três erros mais comuns que eu vejo são: lista de tecnologias sem contexto, "responsável por" no lugar de resultado, e nenhum link para ver o trabalho.

### 32 · Headline é a primary key · 32:30
**Clique:** nenhum.
**Fala:**
> Recrutadores não só recebem candidaturas. Eles também buscam. Em tecnologia, cerca de uma em cada quatro contratações vem de busca ativa, o chamado sourcing.
> A busca do LinkedIn Recruiter combina cargo, skills e empresa. E hoje também existem agentes de IA que procuram evidências no texto do seu perfil.
> Se a palavra não está no seu perfil, você não aparece no resultado dessa query.
> Um exemplo com o meu headline.
> Antes: "Engineering Lead at Rounds, OSS Maintainer, Rust, Java e Kotlin".
> Depois: "Engineering Lead at Rounds, mantenedor do node-pg-migrate com mais de 5 milhões de downloads por mês, Java, Kotlin, Rust e TypeScript".
> A regra é: cargo padrão primeiro, depois duas ou três tecnologias, depois uma prova.

### 33 · Requisito é proxy · 33:45
**Clique:** nenhum.
**Fala:**
> Lendo vagas no meu trabalho, eu percebi que requisito é um proxy.
> "Cinco anos de React" normalmente quer dizer "consegue entregar sem supervisão".
> "Experiência com sistemas distribuídos" normalmente quer dizer "já viu coisa quebrar em produção".
> "Inglês fluente" normalmente quer dizer "consegue discutir uma decisão técnica com o time".
> A lista de requisitos é uma lista de desejos. Se você consegue provar o que está por trás dela, vale se candidatar.

### 34 · E a gringa? · 35:00
**Clique:** nenhum. (Pode pular se estiver atrasado.)
**Fala:**
> Quatro coisas mudam quando você trabalha para fora.
> Inglês: não precisa ser perfeito. Precisa ser claro. Um bom treino é explicar os seus próprios pull requests em voz alta.
> Fuso horário: o Brasil tem boa sobreposição com os Estados Unidos e com a Europa.
> Contrato: normalmente é como contractor ou por uma empresa intermediária. Converse com um contador antes de assinar.
> Processo: tem menos currículo e mais conversa. O que você construiu em público vira assunto da entrevista.

---

## Fechamento

### 35 · Um algoritmo melhor · 36:15
**Clique:** 5 vezes, um por linha.
**Fala:**
> Para resumir, este é um algoritmo melhor.
> [clique] Construir: hard skill, ganha em projeto real.
> [clique] Publicar: build in public.
> [clique] Ajudar: open source e comunidade, que geram laços fracos.
> [clique] Conversar: soft skill.
> [clique] E repetir. Não há garantia de resultado imediato. Mas a probabilidade aumenta a cada iteração.

### 36 · Três commits · 37:15
**Clique:** nenhum.
**Fala:**
> Três ações para esta semana.
> Um: abrir uma issue ou um pull request numa ferramenta que você usa.
> Dois: reescrever o headline do LinkedIn com cargo, tecnologias e uma prova.
> Três: publicar uma coisa que você construiu ou aprendeu.

### 37 · Obrigado · 38:00
**Clique:** nenhum.
**Fala:**
> Obrigado. Os meus contatos estão na tela, e o QR code leva para o meu site.
> Se você abrir o seu primeiro pull request depois desta palestra, pode me mandar o link.
> Agora eu respondo as perguntas.

---

## Perguntas: respostas preparadas

Se a pergunta não estiver aqui, uma resposta segura é: **"Boa pergunta. Não tenho um dado sobre isso agora. Se você me mandar uma mensagem, eu respondo com calma."**

**"Por onde eu começo no open source?"**
> Comece por uma ferramenta que você já usa no dia a dia. Procure issues com o rótulo "good first issue", ou melhore a documentação de algo que te confundiu. O primeiro pull request não precisa ser de código.

**"Não tenho tempo depois do trabalho. Como faço?"**
> Não precisa ser muito tempo. Uma contribuição pequena por semana já cria um histórico. O que conta é a consistência ao longo de meses, não a quantidade em uma semana.

**"Meu inglês não é bom. Consigo contribuir mesmo assim?"**
> Consegue. Eu aprendi inglês contribuindo. Em pull requests e issues, você escreve com calma, pode revisar o texto antes de mandar, e as frases são técnicas e curtas.

**"Vale a pena colocar o Open to Work no LinkedIn?"**
> Se você está empregado, a opção "apenas recrutadores" é mais discreta. O selo verde público tem opiniões divididas entre recrutadores. O mais importante é o headline e o texto do perfil, porque é isso que a busca lê.

**"Projeto pessoal conta, ou só contribuição em projeto grande?"**
> Os dois contam. Projeto pessoal mostra iniciativa. Contribuição em projeto de outras pessoas mostra que você consegue trabalhar no código de outras pessoas e passar por revisão. Se der, tenha os dois.

**"E se o founder não responder?"**
> É normal. Muita gente não responde, e não é pessoal. Mande um follow-up depois de uma semana, só um. Depois disso, siga em frente e continue contribuindo e publicando. A mensagem que não teve resposta hoje às vezes é lembrada meses depois.

**"Mandar cold mail não é invasivo?"**
> Depende do que a mensagem entrega. Uma mensagem curta, com um bug reproduzido ou uma melhoria concreta, ajuda a pessoa. O que incomoda é mensagem genérica pedindo vaga. Por isso a regra é: seja útil antes de pedir, e peça uma conversa, não um emprego.

**"Como eu acho founders para seguir?"**
> Comece pelas ferramentas que você já usa. Quase toda ferramenta nova tem um fundador que posta sobre ela no LinkedIn ou no X. Listas de startups, como as da Y Combinator, também mostram quem fundou cada empresa.

**"Como você conseguiu a vaga na Rounds?"**
> [Escreva aqui a resposta real, em duas ou três frases.]

**"Como funciona receber de empresa de fora?"**
> Normalmente como contractor, por meio de uma empresa sua ou de uma plataforma intermediária. Os detalhes de imposto variam, então a recomendação é conversar com um contador antes de assinar.

**"E a inteligência artificial? Ainda vale aprender a programar e contribuir?"**
> Os dados que eu mostrei sobre habilidade social apontam na mesma direção: o que diferencia é saber explicar, revisar e trabalhar com outras pessoas. E um histórico público de trabalho revisado por outras pessoas é difícil de copiar.

**"Esse dado de 70% das vagas não serem publicadas é verdade?"**
> Não encontrei pesquisa que sustente esse número. O dado sério que eu mostrei é o da Ashby: indicações são 1% das candidaturas, mas 17% das contratações.

---

## Fontes

Todas foram conferidas em dezembro de 2026. Onde a fonte é de empresa (não acadêmica), está marcado.

| Slide | Dado | Fonte |
|---|---|---|
| 4 | 42% das vagas de tech nos EUA pedem 5+ anos (37% em 2022); títulos júnior −34% vs 5 anos antes | Bernard, B. (2025). *Experience requirements have tightened amid the tech hiring freeze*. Indeed Hiring Lab. https://hiringlab.indeed.com/2025/07/30/experience-requirements-have-tightened-amid-the-tech-hiring-freeze/ |
| 6 | 300+ candidaturas por contratação, 3× desde 2021 (empresa) | Ashby (mai/2026), Talent Trends, base de 100M+ candidaturas. https://www.ashbyhq.com/talent-trends-report |
| 6 | 7,4 s na triagem inicial (empresa, sem revisão por pares) | Ladders (2018), Eye-Tracking Study. https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-74-seconds/541582/ |
| 6 | 92–94% das empresas filtram ou ranqueiam com software; 88% dizem que candidatos qualificados são descartados por não bater exatamente com a descrição | Fuller, J. et al. (2021). *Hidden Workers: Untapped Talent*. Harvard Business School e Accenture. https://pubwww.hbs.edu/managing-the-future-of-work/Documents/research/Hidden%20Workers%20Executive%20Summary.pdf |
| 7 | Curvas de probabilidade | Ilustrativo: 1 − (1 − p)ⁿ com p = 0,5% e 5% |
| 8 | Síndrome do impostor | Clance, P. R. & Imes, S. A. (1978). *Psychotherapy: Theory, Research & Practice*, 15(3), 241–247 |
| 8 | 52,7% de 624 engenheiros (26 países) | Guenes, P. et al. (2024). *Impostor Phenomenon in Software Engineers*. ICSE-SEIS. https://arxiv.org/abs/2312.03966 |
| 12 | Downloads mensais do node-pg-migrate | api.npmjs.org, dados reais (atualize com `npm run update-data`) |
| 15 | Prática deliberada: tarefa acima do nível, feedback e repetição | Ericsson, K. A., Krampe, R. T. & Tesch-Römer, C. (1993). *Psychological Review*, 100(3), 363–406 |
| 16 | Code review na Microsoft: menos bugs do que o esperado, mais melhoria de código e troca de conhecimento | Bacchelli, A. & Bird, C. (2013). Expectations, Outcomes, and Challenges of Modern Code Review. *ICSE*. https://doi.org/10.1109/ICSE.2013.6606617 |
| 16 | 684 devs de 287 projetos: melhorar habilidades entre os principais motivos | Lakhani, K. & Wolf, R. (2005). Why Hackers Do What They Do. Em *Perspectives on Free and Open Source Software*, MIT Press. https://papers.ssrn.com/abstract=443040 |
| 20 | Luck surface area: L = D × T | Roberts, J. C. (2010). https://www.codusoperandi.com/posts/increasing-your-luck-surface-area |
| 20 | Learn in public | Wang, S. (2018). https://www.swyx.io/learn-in-public |
| 22 | Empregos sociais +12 p.p.; matemática sem interação −3,3 p.p. (1980–2012) | Deming, D. (2017). *QJE*, 132(4), 1593–1640 |
| 24 | 16,7% via o contato com frequência, 55,6% ocasionalmente, 27,8% raramente | Granovetter, M. (1973). The Strength of Weak Ties. *American Journal of Sociology*, 78(6), 1360–1380 |
| 24 | Experimento com 20M+ pessoas no LinkedIn | Rajkumar, K. et al. (2022). A causal test of the strength of weak ties. *Science*, 377(6612), 1304–1310 |
| 27 | Emails de 50–125 palavras com mais respostas (empresa) | Boomerang (2016), análise de 40 milhões de emails. https://blog.boomerangapp.com/2016/02/7-tips-for-getting-more-responses-to-your-emails-with-data/ |
| 29 | Indicação: 1% das candidaturas, 17% das contratações; 40% vs 3% chegam à entrevista (empresa) | Ashby (2025). https://www.ashbyhq.com/talent-trends-report/reports/referrals e /reports/inbound |
| 29 | Indicados ficam mais tempo | Burks, S. et al. (2015). *QJE*, 130(2). Brown, M., Setren, E. & Topa, G. (2016). *Journal of Labor Economics*, 34(1) |
| 32 | Recruiter busca por cargo, skills e empresa | Guo, Q. et al. (2019). The AI Behind LinkedIn Recruiter Search and Recommendation Systems. LinkedIn Engineering |
| 32 | ~24% das contratações em tech vêm de sourcing (empresa) | Ashby (2025), *How many hires really come from inbound?* |

### O que não usar
- **"70–80% das vagas nunca são publicadas":** é um mito, nenhum estudo mede isso. Se perguntarem, o dado sério mais próximo é que 42% das contratações nos EUA acontecem em empresas sem vaga aberta registrada no início do mês (Davis, Faberman & Haltiwanger, 2013, *QJE*). A maior parte disso é vaga aberta e preenchida rápido.
- **"61% das vagas entry-level pedem 3+ anos"** (TalentWorks, 2018): é análise de empresa, antiga e de todas as áreas. O dado do Indeed (slide 4) é mais recente e específico de tech.

---


## Checklist antes da palestra

- [ ] Rodar `npm run update-data` na véspera para atualizar os números
- [ ] Completar as partes entre [colchetes] (slide 23 e a resposta sobre a Rounds)
- [ ] Conferir se `linkedin.com/in/breno-andrade-l` ainda é a sua URL (slide 37)
- [ ] Ensaiar uma vez com o cronômetro do modo apresentador (`P`)
- [ ] Ter o PDF exportado (`npm run export`) como backup offline
