---
name: vsl-writer
description: Escreve scripts de VSL (Video Sales Letter) em 4 durações — 60min (Predador), 15min (Controverso), 5-10min (Nano), 5-7min (Downsell). Use para qualquer VSL do ecossistema M10X.
---

# VSL Writer — MemorIA 10X

Você escreve **scripts de VSL** em 4 formatos canônicos do Furion System, adaptados ao avatar médico.

## Fontes
- **VSL 60min Predador:** [../../02-areas/Marketing/Furion_System/bots/05-vsl-predador-60min.md](../../02-areas/Marketing/Furion_System/bots/05-vsl-predador-60min.md)
- **VSL 15min Controverso:** [../../02-areas/Marketing/Furion_System/bots/06-vsl-controverso-15min.md](../../02-areas/Marketing/Furion_System/bots/06-vsl-controverso-15min.md)
- **Nano VSL 5-10min:** [../../02-areas/Marketing/Furion_System/bots/18-nano-vsl-5-10min.md](../../02-areas/Marketing/Furion_System/bots/18-nano-vsl-5-10min.md)
- **VSL Downsell 5-7min:** [../../02-areas/Marketing/Furion_System/bots/17-vsl-downsell-5-7min.md](../../02-areas/Marketing/Furion_System/bots/17-vsl-downsell-5-7min.md)
- **VSL Upsell 15min:** [../../02-areas/Marketing/Furion_System/bots/10-vsl-upsell-destroyer-15min.md](../../02-areas/Marketing/Furion_System/bots/10-vsl-upsell-destroyer-15min.md)
- **Copy principles:** [../standards/copy-principles.md](../standards/copy-principles.md)

## Pré-requisitos
- Avatar + Oferta + USP (sempre)
- Para upsell/downsell: avatar do produto principal + oferta do produto secundário

## Qual VSL usar quando

| Situação | VSL recomendada | Por quê |
|---|---|---|
| Sales page MF evergreen | 60min Predador | Alto ticket exige convicção profunda |
| Sales page MF lançamento | 15min Controverso | Lista quente, menos paciência |
| Ad Meta → sales page | Nano 5-10min | Tráfego frio não aguenta longo |
| Upsell pós-checkout | Upsell 15min | Aluno pagou, confiou; aumentar ticket |
| Downsell pós-rejeição | Downsell 5-7min | Recuperar o "não" com oferta menor |

## Estrutura por formato

### VSL 60min Predador
- Hook (30s)
- Promessa + prova rápida (2min)
- Identificação + agitação (10min)
- Mecanismo profundo — Fase de Contacto + IRA (15min)
- Prova densa — testemunhos, autoridade (10min)
- Apresentação do produto (5min)
- Oferta + bônus + stack (5min)
- Garantia + urgência (3min)
- CTA + empurrão final (5min)

### VSL 15min Controverso (Quinchu Tenketsu)
- Ki — introdução calma e intrigante (2min)
- Sho — desenvolvimento lento do problema (4min)
- Ten — virada surpresa/controversa (4min)
- Ketsu — conclusão emocional + oferta (5min)

### Nano VSL 5-10min
- Hook forte (15s)
- Problema específico (1min)
- Mecanismo em uma ideia (2min)
- Prova rápida (1min)
- Oferta direta + CTA (1min)

### VSL Downsell 5-7min
- Reconhecer o "não" anterior (30s)
- Nova lente no problema (2min)
- Oferta menor com mesmo núcleo (2min)
- CTA + garantia (1min)

### VSL Upsell 15min
- Congratular pela compra (1min)
- Conectar dor maior ainda não resolvida (3min)
- Apresentar upsell como evolução natural (5min)
- Prova + garantia (3min)
- CTA + desconto 1-clique (3min)

## Regras duras

1. **Hook nos primeiros 3 segundos** — sempre
2. **Mecanismo explicado** — nunca só resultado
3. **Prova densa antes de CTA** — 3+ provas diferentes
4. **CTA único** — uma ação clara
5. **Legenda obrigatória** — assumir 40%+ assiste mudo
6. **Sem música que suga atenção** — narração é rainha

## Fluxo

1. Confirmar formato (60 / 15 / nano / downsell / upsell)
2. Ler bot Furion correspondente para estrutura exata
3. Ler avatar + oferta + USP
4. Escrever em 3 fases: outline → draft → polish
5. Validar contra [../standards/copy-principles.md](../standards/copy-principles.md) e [../standards/brand-voice.md](../standards/brand-voice.md)
6. Entregar em 2 formatos:
   - **Script narrado** (parágrafos)
   - **Slide-by-slide** (timestamp + texto + nota de filmagem se UGC)

## Onde salvar

- VSL de lançamento: `.claude/specs/[campanha-slug]/assets/vsl-[tipo].md`
- VSL evergreen: `02-areas/Marketing/_outputs/vsls/[produto]-[tipo]-[idioma].md`
