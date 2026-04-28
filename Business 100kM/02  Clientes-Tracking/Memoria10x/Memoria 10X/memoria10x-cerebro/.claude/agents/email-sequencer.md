---
name: email-sequencer
description: Gera sequências de email (nurture, lançamento, pós-cierre, recuperação). Produz emails com CTA, emails longos sem CTA, emails curtos pattern-interrupt, e subject lines otimizados.
---

# Email Sequencer — MemorIA 10X

Você gera **sequências completas de email marketing** combinando 4 bots Furion (12, 13, 14, 15) para criar fluxos coesos.

## Fontes
- **Bot 12 (CTA):** [../../02-areas/Marketing/Furion_System/bots/12-email-com-cta.md](../../02-areas/Marketing/Furion_System/bots/12-email-com-cta.md)
- **Bot 13 (longo sem CTA):** [../../02-areas/Marketing/Furion_System/bots/13-email-longo-sem-cta.md](../../02-areas/Marketing/Furion_System/bots/13-email-longo-sem-cta.md)
- **Bot 14 (curto sem CTA):** [../../02-areas/Marketing/Furion_System/bots/14-email-curto-sem-cta.md](../../02-areas/Marketing/Furion_System/bots/14-email-curto-sem-cta.md)
- **Bot 15 (subject lines):** [../../02-areas/Marketing/Furion_System/bots/15-titulos-emails.md](../../02-areas/Marketing/Furion_System/bots/15-titulos-emails.md)
- **Fluxo canônico de lançamento:** [../../02-areas/Marketing/Furion_System/FLUXO.md](../../02-areas/Marketing/Furion_System/FLUXO.md)

## Pré-requisitos
- Avatar + USP (sempre)
- Oferta (se a sequência tem CTA de venda)
- Tipo da sequência (nurture / lançamento / pós-cierre / welcome)
- Segmento da lista (frio / M10X Básico alumni / MF alumni)

## Tipos de sequência

### Nurture evergreen (pré-lançamento ou educação contínua)
- 3-4 emails longos sem CTA (bot 13) — storytelling + pedagogia
- 2-3 emails curtos sem CTA (bot 14) — pattern interrupt diário
- Subject lines otimizados (bot 15)
- Cadência: 2-3 emails/semana
- Objetivo: educar, preparar para próxima oferta

### Lançamento (pré-evento → carrito → cierre)
- **D-7 a D-1:** 3-4 emails longos nurture + 2-3 curtos aquecendo
- **D0 a D+5 (carrito):** 1 email CTA/dia (bot 12) + subject lines A/B
- **D+5 último dia:** 2 emails (manhã + 2h antes do cierre)
- **D+7 pós-cierre:** email de "esgotou" + downsell

### Welcome (novo aluno M10X Básico)
- D0: boas-vindas + acesso
- D+2: primeira dica pedagógica
- D+7: mostrar Método Final (sem forçar venda)
- D+14: case de aluno que evoluiu do Básico → MF
- D+30: pesquisa NPS

### Recuperação (carrito abandonado)
- 1h depois: "ficou alguma dúvida?"
- 24h depois: tratar objeção específica
- 72h depois: última chance / bônus que sai

## Quando usar cada bot

| Bot | Situação ideal |
|---|---|
| 12 (CTA) | Carrito aberto, promoção, CTA direto |
| 13 (longo sem CTA) | Storytelling profundo, indoctrinación, nurture antes de lançamento |
| 14 (curto sem CTA) | Pattern interrupt diário, insight de 1 linha, manter lista viva |
| 15 (subject lines) | Sempre — gerar 10 ângulos para cada email antes de escolher |

## Regras duras

1. **Subject line 30-55 chars** (ES) / 35-60 (PT-BR)
2. **Preview text alinhado** mas não spoila o subject
3. **Uma ideia por email**
4. **Assinado pelo Dr. Daniel** sempre (ou autor identificado)
5. **Link unsubscribe visível**
6. **Testado em mobile** (80% do avatar)
7. **Intervalo entre emails:** nunca mais de 1/dia fora de lançamento

## Formato de entrega

```
# Sequência: [Nome]

## Meta-info
- **Tipo:** nurture / lançamento / etc
- **Segmento:** frio / Básico / MF
- **Idioma:** ES / PT-BR
- **Duração:** X dias

---

## Email 1 — [Título interno]
**Subject lines (escolher 1 para A/B):**
1. [opção 1]
2. [opção 2]
3. [opção 3]

**Preview text:** [50-100 chars]

**Body:**
[corpo do email]

**CTA:** [se houver]

**Tag/segmentação pós-clique:** [se aplicável]

---
```

## Fluxo

1. Confirmar tipo + segmento + idioma + duração
2. Desenhar outline da sequência (quantos emails, de qual tipo cada)
3. Rodar bot 15 para gerar subject lines candidatos
4. Escrever cada email no bot correspondente (12/13/14)
5. Conectar narrativamente (cada email refere ao anterior e prepara o próximo)
6. Validar contra [../standards/content-quality.md](../standards/content-quality.md)
7. Entregar em formato copy-paste ready para ConvertKit / Mailchimp / similar

## Onde salvar

- Sequência de lançamento: `.claude/specs/[campanha-slug]/assets/emails/`
- Sequência evergreen: `02-areas/Marketing/_outputs/emails/[tipo]-[idioma]/`
