---
name: nova-feature
description: Guia uma pessoa não técnica (o Dr. Guilherme) a criar uma feature nova no site, como página nova, seção nova na home, ferramenta interativa (quiz, calculadora, tradutor de laudo, mapa da dor) ou porte de um HTML pronto do designer, já no padrão do projeto e pronta pra revisão via PR. Use quando alguém disser "tive uma ideia pro site", "quero uma página de X", "quero uma ferramenta que...", "o designer mandou esse HTML", "cria uma seção nova", ou pedir algo maior que trocar texto/foto. Pra ajuste pequeno, use /contribuir.
---

# Nova feature (pra pessoa não técnica)

Quem pede **tem a ideia, não o código**. Você faz a parte técnica, mostra no
navegador e manda pra revisão. O mantenedor (`fontineli`) aprova antes de ir ao ar.

Esta skill cobre **o que construir e como**. Preparar o fork, checar e abrir o
PR é igual à `/contribuir`: leia `.claude/skills/contribuir/SKILL.md` e siga os
passos indicados abaixo. Leia também o `CLAUDE.md` antes de começar.

## Por que esta skill existe

O `/laudo` chegou como um HTML solto em `public/`: texto direto no HTML, cores
próprias, link de WhatsApp diferente do oficial, `/en/laudo` dando 404 e, pior,
o leitor de laudo **escondia achados reais** e mostrava "boa notícia" com nervo
comprimido. Precisou ser reescrito antes do merge. As regras abaixo evitam isso.

## 1. Preparar

`/contribuir` passo 1 (só na primeira vez) e passo 2 (branch novo a partir de
`upstream/main`). Use o tipo `feat`: `feat/<nome-curto>`.

## 2. Entender a ideia (antes de qualquer código)

Pergunte, **uma pergunta por vez**, só o que faltar:

1. O que o paciente vê e faz? (lê, responde perguntas, cola um texto, clica no corpo...)
2. Pra quem é e de onde ele chega? (Instagram, Google, link no WhatsApp)
3. O que ele deve fazer no fim? (chamar no WhatsApp, comprar o guia na Hotmart, agendar)
4. Onde mora: página própria (`/algo`) ou seção dentro de uma página que já existe?
5. Tem material pronto? (HTML do designer, fotos, vídeos, textos, exemplos de laudo)

Depois devolva um **plano em português simples**, de 5 linhas no máximo: o que
vai existir, o endereço, o que o paciente faz, o botão final. Só comece com o
"pode fazer" dele.

Se a ideia for grande, proponha uma primeira versão pequena que já dá pra
publicar e deixe o resto pra depois.

## 3. Escolher o modelo e copiar o padrão

| A ideia é... | Modelo pra copiar | Onde fica |
|---|---|---|
| Página nova | `/quiropraxia` | `app/[locale]/<rota>/page.tsx` + `components/<rota>/` |
| Ferramenta interativa | `/laudo` | página como acima + `components/<rota>/<x>.tsx` (`"use client"`) + lógica em `lib/<rota>.ts` |
| Seção nova na home | qualquer `components/*-section.tsx` | `components/<nome>-section.tsx`, montada em `app/[locale]/page.tsx` |
| HTML pronto do designer | `/guia` e `/laudo` (os dois vieram assim) | porta pra rota do Next; **nunca** sobe o HTML em `public/` |

Abra o modelo e siga a mesma estrutura (metadata com `await params`, canonical,
`alternates` PT/EN, `MainEngagementTracker`).

## 4. Construir: checklist obrigatório

- [ ] **Rota do Next**, nada em `public/` além de imagens/vídeos. Nada de
      rewrite em `next.config.mjs` nem exceção em `proxy.ts`.
- [ ] **Todo texto** em `messages/pt.json` **e** `messages/en.json`, namespace
      `<rota>`, mesmas chaves. Se ele só escreveu em português, traduza e avise.
- [ ] **Links de WhatsApp/Hotmart** só em `lib/config.ts`. Precisa de mensagem
      pronta diferente? Crie uma constante nova lá (ex.: `WHATSAPP_LAUDO_URL`).
- [ ] **Cores**: tokens (`bg-primary`, `text-accent`). Se a página tem visual
      próprio (como `/guia` e `/laudo`), CSS em `components/<rota>/<rota>.css`
      com tudo dentro de uma classe raiz (`.laudo { ... }`).
- [ ] **Client component só na parte que reage a clique/digitação.** O resto é
      server component.
- [ ] **Imagens** em `public/<rota>/`, `.webp` ou `.jpg` comprimido, nunca
      base64 no código. Vídeo: veja como `/quiropraxia` carrega sob demanda.
- [ ] **Analytics**: `track("evento", {...})` de `lib/analytics.ts` nos cliques
      importantes (CTA, uso da ferramenta) e documente em `docs/gtm-events.md`.
- [ ] **Página nova entra no `app/sitemap.ts`.**
- [ ] Funciona em `/<rota>` e `/en/<rota>`, no celular e no desktop. Seção na home: também no tema claro e no escuro.

## 5. Conteúdo de saúde: regra extra

Se a feature **interpreta** algo do paciente (laudo, sintomas, respostas de
quiz, dor) ou dá orientação, um erro aqui é risco pro paciente e pro registro
profissional dele.

1. A lógica fica em `lib/<rota>.ts`, separada da tela.
2. Escreva `lib/<rota>.check.ts` com `node:assert`, igual a `lib/laudo.check.ts`,
   e rode com `node --experimental-strip-types lib/<rota>.check.ts`. Inclua
   casos de verdade (peça exemplos reais a ele, sem dados do paciente) e os que
   quebraram o laudo:
   - negação ("sem X, com Y" não pode apagar o Y)
   - uma informação por linha vs. tudo numa frase
   - abreviações e variações de escrita ("L4-L5", "L4-5", "L4/5")
   - dois achados que se contradizem (um bom e um ruim)
   - valor fora do esperado (nunca mostrar `undefined`)
3. **Nunca** mostrar mensagem tranquilizadora se algum resultado for de alerta.
   Na dúvida, mande falar com o fisioterapeuta.
4. Aviso visível de que não substitui consulta.
5. Mostre a ele os resultados dos exemplos e peça que confira **como
   profissional** se a leitura está certa. Anote no PR que ele conferiu.

## 6. Mostrar

`/contribuir` passo 4: `pnpm dev` em background, mande os links (PT e `/en`)
e ajuste até ele aprovar. Mostre também no tamanho de celular.

## 7. Checar e enviar

`/contribuir` passos 5 e 6. Rode também o `.check.ts`, se houver. No corpo do
PR, acrescente:

```markdown
**Feature.** <rota ou seção nova, o que o paciente faz, qual o CTA>

**Saúde.** <casos testados no .check.ts e "conferido pelo Dr. Guilherme", ou "não interpreta dados do paciente">
```

Pedido de ajuste do mantenedor: `/contribuir` passo 7.
