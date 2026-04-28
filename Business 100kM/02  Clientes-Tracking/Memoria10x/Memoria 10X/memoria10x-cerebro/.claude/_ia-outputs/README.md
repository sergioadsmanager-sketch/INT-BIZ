---
tipo: governanca
validado-por: Dr. Daniel Vieira Filho
validado-em: 2026-04-14
---

# `_ia-outputs/` — Zona de Cuarentena de Outputs de IA

> **Todo output generado por bot, agente o modelo de IA entra primero aquí.**
> **Nunca se promueve para `product/`, `standards/` o `Furion_System/memoria10x/` sin validación humana datada.**

## Contexto (por qué esta pasta existe)

En 2026-04-14, durante la generación de ads para el SSEMS, se detectó que **términos de marca registrada inventados por IA** (Fenómeno ASE™, FIA redefinido como Fundamentos+IA+Aplicación) se habían propagado hacia documentos considerados "fuente de verdad" — incluyendo `pedagogy.md` y `brand-voice.md`.

El fallo de gobernanza: **output de IA fue tratado como fuente sin validación explícita**.

Esta pasta existe para **proteger la dirección de flujo de la información**:

```
Output de IA → _ia-outputs/pending-review/
                       ↓
              [validación humana del Dr. Daniel]
                       ↓
        ┌──────────────┴──────────────┐
        ↓                              ↓
    validated/                    rejected/
        ↓
   promover a product/ o standards/ con frontmatter validado
```

## Estructura

```
_ia-outputs/
├── pending-review/    # Outputs recién generados, esperando validación
├── validated/         # Outputs aprobados, listos para promover
└── rejected/          # Outputs rechazados con motivo documentado
```

## Reglas duras

1. **Todo output de bot/agente se salva aquí primero.** Zero excepciones.
2. **Solo humano promueve.** IA nunca mueve archivos de `pending-review/` a `validated/` ni a la jerarquía real del proyecto.
3. **Validación requiere firma:** quien aprueba agrega frontmatter con `tipo: sintese-validada` + `validado-por: [nombre]` + `validado-em: YYYY-MM-DD` + `fontes: [...]`.
4. **Rechazo requiere motivo:** archivo va para `rejected/YYYY-MM-DD-[slug]-motivo.md` con razón clara.
5. **Revisión obligatoria cada 30 días** — limpiar `pending-review/` de outputs olvidados.

## Cómo usar (flujo operacional)

### Generación
Cuando un agente (ej: `vsl-writer`, `ads-copywriter`) produce output:

1. Guarda en `_ia-outputs/pending-review/YYYY-MM-DD-[tipo]-[slug].md`
2. Anota en el encabezado: agente generador, inputs usados, fecha
3. Notifica al humano: "Nuevo output pendiente de revisión"

### Validación
Dr. Daniel (o revisor designado):

1. Abre el archivo en `pending-review/`
2. Revisa contra [../standards/brand-lexicon.md](../standards/brand-lexicon.md) y [../standards/pre-publish-checklist.md](../standards/pre-publish-checklist.md)
3. Si aprobado: mueve a `validated/` + agrega frontmatter de validación
4. Si rechazado: mueve a `rejected/` con archivo complementario `-motivo.md`

### Promoción
Solo después de `validated/`:

1. Ajustes finales (formatación, cabeçalho)
2. Movido a ubicación final (`product/`, `standards/`, `specs/`, o `Furion_System/`)
3. Commit con referencia al output validado

## Excepción documentada

Archivos generados ANTES de 2026-04-14 (cuando la pasta fue creada) **no están aquí** — están directamente en sus ubicaciones finales. Esos ya pasaron por la auditoría retroactiva de 2026-04-14 y fueron corregidos o marcados.

## Mantenimiento

- **Quincenal:** revisar `pending-review/` — cualquier archivo > 14 días sin validación pasa a `rejected/`
- **Mensual:** archivar `validated/` de mes anterior (si ya promovido, borrar)
- **Trimestral:** revisar `rejected/` para detectar patrones (¿qué tipo de output es rechazado más seguido?)

## Historial de incidentes

### 2026-04-14 — Incidente "Fenómeno ASE"
- **Qué pasó:** bot Furion USP Beast Mode inventó el término ™ "Fenómeno ASE (Ataque al Subconsciente Eficiente)"
- **Cómo se propagó:** output fue incorporado a `03-usp.md` sin validación → propagado a `pedagogy.md` y `brand-voice.md`
- **Cómo se detectó:** durante generación de 10 ads para SSEMS, el Dr. Daniel preguntó "¿qué es el Fenómeno ASE?" y el modelo no supo explicar con referencia a material real
- **Corrección:** auditoría completa 2026-04-14 (ver `.claude/audits/`), reescritura de documentos contaminados, creación de esta pasta + `brand-lexicon.md` + `pre-publish-checklist.md`
- **Prevención:** de ahora en adelante, **ningún output de IA se incorpora a documento oficial sin pasar por esta pasta y sin validación humana explícita.**
