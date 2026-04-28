# MemorIA 10X — Roteador de Contexto

Central de criação, gerenciamento e marketing do ecossistema MemorIA 10X (MediaVerso).

**Owner:** **Dr. Daniel Vieira Filho** — médico formado no **Peru**, revalidado no Brasil pela **Universidade Federal Fluminense** (aprovado no Revalida de primeira), pós-graduando em psiquiatria no **Hospital Albert Einstein** (São Paulo), **RT de UBS em São Paulo**, **tradutor oficial de Anki para espanhol** (listado como "Daniel Vieira Memoria 10x"), fala 3 idiomas, TDAH (pior aluno → melhores notas), criador do método com **+4.000 alunos** formados em **6 anos**. **Evento insignia:** Semana del Super Estudiante de Medicina y Salud (SSEMS) — abril 2026 é a **III edição**.

**Data de referência:** 2026-04-14.

## Leitura obrigatória em QUALQUER interação
- [product/mission.md](product/mission.md) — por que existe o projeto
- [product/avatar.md](product/avatar.md) — Carlos/Carla (fonte única)
- [standards/brand-lexicon.md](standards/brand-lexicon.md) — **glossário bloqueado** (termos obrigatórios + termos proibidos)

## Consultar quando a tarefa pedir

| Quando a tarefa envolve... | Consultar |
|---|---|
| Pedagogia, método, aula, conceito | [product/pedagogy.md](product/pedagogy.md) |
| Cross-sell, regras entre produtos | [product/ecosystem.md](product/ecosystem.md) |
| Roadmap, receita, fases | [product/roadmap.md](product/roadmap.md) |
| Copy, email, VSL, ad, página | [standards/brand-voice.md](standards/brand-voice.md) + [standards/copy-principles.md](standards/copy-principles.md) |
| Oferta nova ou variante | [standards/offer-structure.md](standards/offer-structure.md) |
| Preço, desconto, bump, upsell | [standards/pricing-playbook.md](standards/pricing-playbook.md) |
| Revisar antes de publicar | [standards/pre-publish-checklist.md](standards/pre-publish-checklist.md) + [standards/content-quality.md](standards/content-quality.md) |
| Mascote (polvo / mega-pulpos) | [brand/mascot.md](brand/mascot.md) |
| Design visual (paleta, tipografia, componentes) | [brand/design-system.md](brand/design-system.md) |
| Campanha ativa (SSEMS) | [specs/2026-04-ssems/README.md](specs/2026-04-ssems/README.md) |
| Pedagogia em lookup profundo | [RESUMO_COMPLETO_M10X.md](RESUMO_COMPLETO_M10X.md) · [RESUMO_COMPLETO_METODO_FINAL.md](RESUMO_COMPLETO_METODO_FINAL.md) |

## Agentes disponíveis (invocar via Agent tool)

`marketing-manager` · `launch-commander` · `avatar-researcher` · `oferta-architect` · `usp-strategist` · `sales-page-writer` · `vsl-writer` · `ads-copywriter` · `email-sequencer` · `upsell-strategist` · `copy-reviewer` · `content-retriever`

Definições em [agents/](agents/).

## Slash commands

`/lancamento-novo` · `/crp-novo` · `/revisar-copy` · `/vsl-gerar` · `/email-sequence` · `/pedagogia-consultar` · `/daily-standup`

Definições em [commands/](commands/).

## Áreas com contexto próprio (CLAUDE.md local)

- `02-areas/Marketing/` — Furion System + 18 bots
- `02-areas/Desenvolvimento/` — portal SaaS (Next.js + Clerk + Supabase + Vapi + Sentry)

## Política de idiomas

- **Output de copy (VSL, email, ad, página):** **sempre em espanhol**, salvo pedido explícito para PT-BR. Nunca misturar ES+PT na mesma peça.
- **Docs operacionais** (mission, roadmap, ecosystem, commands, specs, pricing): PT-BR está OK se já existe — só se for impactar, traduzir.
- **Docs que definem output de copy** (brand-voice, copy-principles, avatar, pedagogy, brand-lexicon, mascot): têm **blocos literais em ES canônico** — copiáveis diretamente.
- **Novos docs criados daqui pra frente:** preferir espanhol se o conteúdo vai alimentar copy ES; PT-BR se é pura operação.

## Campanha ativa crítica
**SSEMS 2026-04** — Método Final, lives 18-20 abril, carrito 20-25 abril. Spec em [specs/2026-04-ssems/](specs/2026-04-ssems/).

---

## 🛡️ Governança Documental (CRÍTICO — ler antes de escrever em qualquer doc)

### Origem do protocolo
Em 2026-04-14, um bot Furion inventou o termo de marca "Fenómeno ASE™" e redefiniu o FIA como "Fundamentos + IA + Aplicación clínica" (ambos falsos). Esses termos **se propagaram para `.claude/product/pedagogy.md` e `.claude/standards/brand-voice.md` sem validação humana**, quase chegando a ads pagos. Ver auditoria completa em `.claude/audits/2026-04-14_auditoria-documentacao.md`.

### Tipagem de fonte (frontmatter YAML obrigatório)

Todo doc em `.claude/product/`, `.claude/standards/`, `.claude/brand/`, `.claude/specs/` **deve** iniciar com:

```yaml
---
tipo: transcricao | sintese-validada | output-ia-validado | rascunho-ia | governanca
validado-por: Dr. Daniel Vieira Filho | [nome]
validado-em: YYYY-MM-DD
fontes: [lista de aulas, transcrições ou docs de origem]
idioma: ES | PT-BR | bilingue (opcional)
---
```

**Regras:**
- `transcricao` = copy literal de aula/transcrição real
- `sintese-validada` = síntese humana validada pelo Dr. Daniel
- `output-ia-validado` = IA gerou + humano validou explicitamente
- `rascunho-ia` = IA gerou, **NÃO validado** — não tratar como fonte
- `governanca` = docs sobre o próprio sistema (como este)

### Direção de fluxo (nunca inverter)

```
Transcrições reais (acervo)
        ↓
.claude/product/* (fontes de verdade)
        ↓
.claude/standards/* (regras de output)
        ↓
.claude/specs/* (campanhas)
        ↓
.claude/_ia-outputs/pending-review/ (quarentena)
        ↓
[validação humana do Dr. Daniel]
        ↓
outputs publicados (ads, emails, VSLs, pages)
```

**NUNCA** outputs de IA fluem de volta para `product/` ou `standards/` sem passar por quarentena + validação humana.

### Quarentena obrigatória para outputs de IA

Todo output gerado por agente/bot vai primeiro para `.claude/_ia-outputs/pending-review/`. Só depois de validação humana é promovido para a localização final. Ver [_ia-outputs/README.md](_ia-outputs/README.md).

### Checklist antes de publicar qualquer copy

Seguir [standards/pre-publish-checklist.md](standards/pre-publish-checklist.md). 9 zonas, 3 críticas. Zero negociação nas críticas.

---

## Regras duras do ecossistema

1. **Avatar é lei** — toda decisão passa por [product/avatar.md](product/avatar.md)
2. **Glossário bloqueado manda** — ver [standards/brand-lexicon.md](standards/brand-lexicon.md). Nunca inventar termos proprietários sem validação do Dr. Daniel.
3. **Distância 3x entre produtos** (MF ≥ 3x M10X Básico) — nunca canibalizar
4. **Nunca prometer cura/tratamento médico** — compliance
5. **Nunca misturar ES e PT-BR na mesma peça**
6. **Nunca publicar copy sem passar por `copy-reviewer` + pre-publish-checklist**
7. **Nunca alterar preço fora do** [pricing-playbook.md](standards/pricing-playbook.md)
8. **Nunca tratar output de IA como fonte** — passa por quarentena + validação humana (ver Governança acima)
9. **Nome canônico do criador:** sempre **Dr. Daniel Vieira Filho**. Nunca Targinio, nunca Vieira solo.

## Links externos fixos
- **Furion System local:** [../02-areas/Marketing/Furion_System/](../02-areas/Marketing/Furion_System/)
- **Portal SaaS:** `~/Desktop/memoria10x-portal` (repo separado)
- **Boilerplate portal:** `~/Desktop/memoria10x-boilerplate`

## Continuidade entre sessões

- **Hook `SessionStart`** (em `.claude/settings.json`) roda automaticamente `git log -20` + `git status` + lista de specs ativos ao abrir qualquer sessão no Claude Code. Isso dá estado atual sem custo de contexto persistente.
- **Para bots externos** (ChatGPT, Furion.ai, Gemini): colar [CONTEXT_BRIEFING.md](CONTEXT_BRIEFING.md) inteiro no primeiro prompt. É o snapshot canônico compacto (~3KB) que substitui a necessidade de ler o repo.
- **Regra:** não criar "ACTIVITY.md", "session-log.md" ou diários auto-carregados. Git + memory + specs + CONTEXT_BRIEFING já resolvem.
