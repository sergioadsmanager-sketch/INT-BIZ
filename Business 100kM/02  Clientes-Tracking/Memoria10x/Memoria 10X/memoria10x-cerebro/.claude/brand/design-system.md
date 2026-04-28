---
tipo: sintese-validada
validado-por: Dr. Daniel Vieira Filho
validado-em: 2026-04-15
fontes:
  - Organizar/Diretrices de Design/MEMORIA_10X_IDENTIDAD_VISUAL.md (v2.0 — Abril 2026, documento rector)
  - Organizar/Diretrices de Design/MEMORIA_10X_DESIGN_SYSTEM.html (preview interativo)
idioma: bilingue (essencial en ES, notas operativas en PT-BR)
---

# Design System — MemorIA 10X

> **Fonte oficial:** `Organizar/Diretrices de Design/MEMORIA_10X_IDENTIDAD_VISUAL.md` (v2.0 Abril 2026).
> **Preview interativo:** `Organizar/Diretrices de Design/MEMORIA_10X_DESIGN_SYSTEM.html`.
> **Este doc:** ponteiro + destilação operacional + tokens copiáveis. Não substitui o original.

## 1. Fundamento de marca

Personalidade em 4 eixos: **Científica ↔ Accesible · Ambiciosa ↔ Energética**.

Metáfora visual: **"El catalizador"** — acelera sem alterar o resultado.

Tradução visual: gradientes de energia + tipografia bold + paleta vibrante que rompe com o azul institucional médico genérico.

## 2. Paleta canônica

**Primários:**
- **M10X Cyan** `#00B4D8` — identidade cromática dominante
- **M10X Magenta** `#E91E88` — logo, acentos, highlights

**Textuais acessíveis (WCAG AA):**
- **Cyan Text** `#0E7490` — texto cyan em fundo claro (5.36:1)
- **Magenta Text / Button** `#D41A80` — logo, CTA (4.94:1)
- **Magenta Hover** `#BE185D` — hover CTA (6.04:1)
- **Cyan Hero BG** `#0891B2` — fundo hero com texto branco bold ≥18px

**Neutros:** Navy Dark `#0F172A` · Navy `#1E293B` · Slate `#334155` · Gray `#64748B` · Silver `#CBD5E1` · Cloud `#F1F5F9` · White `#FFFFFF`

**Acentos semânticos** (nunca como fundo de seção inteira): Deep Purple `#6B21A8` · Neon Cyan `#00E5FF` · Amber `#F59E0B` · Emerald `#047857` · Rose `#E11D48`

### Regra 60/30/10
- 60% neutros (White, Cloud, Navy Dark)
- 30% cyan primário
- 10% magenta + acentos

Nunca mais de 2 acentos simultâneos na mesma seção.

### ⚠️ Regra crítica de acessibilidade
`#00B4D8` puro **nunca** como background de texto branco tamanho normal (2.46:1 falha AA). Só como: decoração, fundo com texto Navy Dark, OU fundo onde texto ≥18px bold e BG real usa `#0891B2`.

## 3. Tipografia

- **Display:** Plus Jakarta Sans (headlines, display, h1-h3)
- **Body:** DM Sans (corpo, UI, small)
- Escala ratio 1.250 · Max 70 chars/linha · Nunca misturar famílias na mesma linha

```css
--font-display: 'Plus Jakarta Sans', system-ui, sans-serif;
--font-body: 'DM Sans', system-ui, sans-serif;
```

## 4. Logo

**Variações:** Full (wordmark + ® + subtítulo) · Standard (wordmark + ®) · Monograma (M10X estilizado).

**Cores por contexto:**
- Fundo claro → Magenta `#D41A80`
- Fundo cyan → Blanco
- Fundo escuro → Blanco
- Monocromático → Negro (formal) / Blanco (fotográfico)

**Zona de exclusão:** altura da "M" em todas direções.

**Proibições absolutas:** não distorcer, rotar, aplicar sombras/3D/glow, recrear em outras tipografias, usar como padrão decorativo.

## 5. Componentes-chave

### Botões (radius 12px, focus 2px outline `#00B4D8`)
| Variante | BG | Text |
|---|---|---|
| Primary | `#D41A80` | White |
| Primary Hover | `#BE185D` | White |
| Secondary | transparent | `#0E7490` (border 2px) |
| Ghost | transparent | `#334155` |
| Dark | `#0F172A` | White |

Tamanhos: sm 36px · md 44px · lg 52px.

### Cards
White + border 1px Silver + radius 16px + padding 32px. Hover: shadow-lg + translateY(-4px).

### Inputs
Height 44px / 52px. Border 1.5px Silver. Focus: 2px `#0E7490` + glow cyan.

## 6. Gradientes

```css
--gradient-hero: linear-gradient(135deg, #0891B2, #0E7490);
--gradient-energy: linear-gradient(135deg, #D41A80, #0891B2);
--gradient-dark: linear-gradient(180deg, #0F172A, #1E293B);
--gradient-premium: linear-gradient(135deg, #6B21A8, #D41A80);
--gradient-subtle: linear-gradient(135deg, #F1F5F9, #E2E8F0);
```

## 7. Iconografia — Lucide Icons (exclusivo)

Stroke style (nunca filled) · width 1.5px default / 2px emphasis · tamanhos 16/20/24/32-48px · cor Gray `#64748B` ou herda contexto.

## 8. Motion

| Easing | CSS |
|---|---|
| Default | `cubic-bezier(0.4, 0, 0.2, 1)` |
| Enter | `cubic-bezier(0, 0, 0.2, 1)` |
| Exit | `cubic-bezier(0.4, 0, 1, 1)` |
| Spring | `cubic-bezier(0.34, 1.56, 0.64, 1)` |

Duração: 100/150/250/400/700ms. **Obrigatório:** `prefers-reduced-motion: reduce` → zera animações.

## 9. Dark mode

Primários (cyan, magenta) não mudam. BGs invertem: White → Navy Dark, Cloud → Navy. **Negro puro proibido.**

## 10. Espaçamento (base-4)

4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 80 · 96 px.

Grid: 12 colunas · max 1200px · gutter 24px desktop / 16px mobile.

Breakpoints: sm 640 · md 768 · lg 1024 · xl 1280.

## 11. Tone of voice (overlap com brand-voice)

Mentor que já passou pelo que o aluno vive. Credibilidade + proximidade.

**Fazer:** dados concretos, 2ª pessoa, reconhecer esforço, verbos de transformação.
**Não fazer:** ALL CAPS excessivo, múltiplas exclamações, urgência falsa.

Brand-voice é fonte primária para voz — design-system contribui com restrições visuais (ALL CAPS só em display-xl/display/badges/labels).

## 12. Como usar

### Peça visual (ad, página, carrossel, slide)
1. Escolher fundo (White/Cloud OU Navy Dark OU Hero Gradient)
2. Aplicar 60/30/10
3. Jakarta para títulos, DM Sans para corpo
4. CTA = botão magenta `#D41A80` / texto White
5. Validar contraste no par usado — tabela em `IDENTIDAD_VISUAL.md` §3.2-3.5

### Copy de ad/VSL (alinhar com visual)
1. Checar tom (seção 11) + [brand-voice.md](../standards/brand-voice.md)
2. ALL CAPS só em display — nunca em body

### Dev do portal SaaS
1. Copiar bloco `--m10x-*` para `globals.css`
2. Importar Google Fonts (Plus Jakarta Sans + DM Sans)
3. Respeitar escala base-4 + grid 12col + breakpoints

## 13. Integração — correções automáticas aplicadas

Docs do sistema M10X mencionavam paleta errada (verde esmeralda `#10b981`). Corrigido nesta integração:
- [mascot.md](mascot.md) — seção "Uso visual" realinhada
- [../standards/content-quality.md](../standards/content-quality.md) — referência visual aponta para este doc

## 14. Divergências sinalizadas (validar com Dr. Daniel)

Não corrigi o doc fonte (material oficial do Dr. Daniel em `Organizar/`), apenas sinalizo aqui:

| Item | No doc fonte | No brand-lexicon canônico |
|---|---|---|
| Nome do criador | "Dr. Daniel Vieira" (§1.1) | **"Dr. Daniel Vieira Filho"** |
| Subtítulo do logo Full | "Super Estudiantes" (§2.1) | ✅ alinhado ao evento oficial |
| Exemplo de tone (§10) | "SÚPER estudiante" com acento (intensificador) | Nome oficial do evento é sem acento; como intensificador coloquial é tolerável |

Recomendação: ao próxima revisão do doc fonte, atualizar §1.1 para "Dr. Daniel Vieira Filho".

## 15. Cross-references

- Voz de marca: [../standards/brand-voice.md](../standards/brand-voice.md)
- Mascote: [mascot.md](mascot.md)
- Brand lexicon: [../standards/brand-lexicon.md](../standards/brand-lexicon.md)
- Content quality: [../standards/content-quality.md](../standards/content-quality.md)
- Portal SaaS: `02-areas/Desenvolvimento/memoria10x-portal/`

## 16. Manutenção

- **Owner:** Dr. Daniel Vieira Filho + design/dev team
- **Revisão:** nova variante de logo, novo componente, mudança paleta, combo sem contraste
- **Processo:** mudar fonte em `Organizar/Diretrices de Design/` → regenerar este destilado → commit
- **Próxima auditoria:** Q3 2026 ou após v1 do portal SaaS
