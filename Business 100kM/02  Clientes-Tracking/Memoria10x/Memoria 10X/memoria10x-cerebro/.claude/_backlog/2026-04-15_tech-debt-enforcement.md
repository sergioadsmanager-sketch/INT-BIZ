---
tipo: governanca
criado-em: 2026-04-15
criado-por: Claude Opus 4.6 (sessão de auditoria de sistema)
prioridade: média (não bloqueia SSEMS atual, mas necessário para escala)
status: pending
---

# Tech Debt — 3 itens de enforcement para robustecer o sistema

Identificado na avaliação geral de sistema em 2026-04-15. O sistema tem espinha dorsal arquitetural sólida (nota 7/10), mas o gap real é **enforcement automático**. Hoje toda a governança depende de disciplina da IA/humano consultarem brand-lexicon, pre-publish-checklist, etc. Uma sessão preguiçosa quebra a cadeia.

## Contexto

Sistema atual em `.claude/` tem:
- ✅ Arquitetura em camadas (product/standards/agents/commands/specs)
- ✅ Governança documental (frontmatter YAML, direção de fluxo, quarentena)
- ✅ Brand-lexicon com princípio "afirmação positiva > proibição"
- ✅ Subagents e slash commands reais
- ✅ Continuidade via git + hook SessionStart + CONTEXT_BRIEFING
- ❌ Zero enforcement automático
- ❌ Zero link integrity
- ❌ Hierarquia de credenciais indefinida

## Item 1 — Hook `PreToolUse` bloqueando `Write` sem frontmatter validado

**Problema:** frontmatter YAML (`tipo: sintese-validada | transcricao | ...`) é obrigatório por protocolo, mas nada bloqueia um `Write` em `.claude/product/**` ou `.claude/standards/**` sem ele.

**Solução proposta:**
Hook em `.claude/settings.json`:
```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "bash .claude/hooks/validate-frontmatter.sh ${CLAUDE_TOOL_INPUT_FILE_PATH}"
          }
        ]
      }
    ]
  }
}
```

Script `validate-frontmatter.sh` verifica:
- Se path está em `.claude/product/**` ou `.claude/standards/**` ou `.claude/brand/**`
- Se o arquivo (novo ou editado) tem frontmatter YAML com `tipo:` válido
- Se `tipo` é `output-ia-validado` ou `sintese-validada`, precisa ter `validado-por:` e `validado-em:`

Bloqueia o `Write`/`Edit` com exit code ≠ 0 se falhar.

**Impacto:** torna impossível IA adicionar termo inventado a doc estrutural sem passar pelo protocolo de validação.

**Esforço estimado:** 1-2 horas (script bash + teste).

## Item 2 — Link checker em hook `Stop`

**Problema:** se renomear/mover um arquivo em `.claude/`, ~20 links markdown quebram silenciosamente em outros docs. Ninguém detecta até alguém tentar clicar.

**Solução proposta:**
Hook em `.claude/settings.json`:
```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "bash .claude/hooks/check-links.sh"
          }
        ]
      }
    ]
  }
}
```

Script `check-links.sh` roda um link checker (ex: `markdown-link-check` via npx ou implementação bash+regex) sobre todos os `.md` em `.claude/` e em `02-areas/Marketing/Furion_System/`. Se encontrar link morto, alerta o usuário ao final da sessão (não bloqueia, só avisa).

Versão mais robusta: rodar também em hook `PreToolUse` quando alguém tenta renomear/mover arquivo (mas isso é mais complexo de detectar).

**Esforço estimado:** 2-3 horas (escolha de tool, integração, teste em 100+ docs).

## Item 3 — Hierarquia canônica de credenciais em `brand-voice.md`

**Problema:** Dr. Daniel tem ~8 credenciais fortes:
1. Médico formado no Peru
2. Revalida aprovado de primeira (UFF)
3. Pós-grad psiquiatria Albert Einstein
4. RT médico de UBS em São Paulo
5. Tradutor oficial Anki espanhol
6. Fala 3 idiomas
7. TDAH (de pior a melhor aluno)
8. +4.000 alunos em 6 anos

Cada copy (VSL, ad, sales page, email) escolhe quais usar na abertura. Sem regra de ordem, peças ficam inconsistentes entre si.

**Solução proposta:**
Adicionar seção em `.claude/standards/brand-voice.md`:

```markdown
## Hierarquia de credenciais (ordem canônica para abertura de copy)

### Abertura de VSL/Sales Page (prova profunda — usar 3-4)
1. Médico + pós-grad psiquiatria Albert Einstein
2. Tradutor oficial Anki espanhol
3. +4.000 alunos em 6 anos
4. TDAH (storytelling de vulnerabilidade, se couber no tom)

### Abertura de Ad Meta/TikTok (15-30s — usar 1-2 no máximo)
1. Primária: "médico" + 1 credencial curta (Albert Einstein OU Anki)
2. Nunca empilhar mais de 2 credenciais em ad curto

### Email de nurture (storytelling — 1 credencial por email)
1. Cada email destaca UMA credencial diferente (rotação)
2. Sequência sugerida: Albert Einstein → Anki → Revalida → RT UBS → TDAH → 3 idiomas

### Assinatura padrão (footer)
"Dr. Daniel Vieira Filho — médico, tradutor oficial de Anki para espanhol"
```

**Impacto:** remove ambiguidade, garante consistência visual/verbal entre peças.

**Esforço estimado:** 30 minutos (definição + validação com Dr. Daniel + commit).

---

## Ordem de implementação sugerida

1. **Item 3** primeiro (fácil, alto impacto imediato para SSEMS pós-lançamento)
2. **Item 1** segundo (proteção estrutural)
3. **Item 2** terceiro (confort de manutenção)

## Quando implementar

**NÃO durante SSEMS 2026-04** (15-25 abril). Foco total no lançamento.
**Ideal:** semana de 28 abril a 4 maio, como parte do post-mortem técnico.

## Relacionado

- Avaliação geral do sistema: ver commit desta sessão no git log
- Roadmap do produto: [../product/roadmap.md](../product/roadmap.md)
- Governança atual: seção "🛡️ Governança Documental" em [../CLAUDE.md](../CLAUDE.md)
