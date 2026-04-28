---
tipo: rascunho-ia
validado-por: pendiente (Dr. Daniel Vieira Filho)
validado-em: pendiente
fontes: [avatar.md, brand-voice.md, brand-lexicon.md, mascot.md, SSEMS playbook 2026-04]
idioma: ES
---

# SSEMS Warmup Kit — Calentamiento Grupo WhatsApp

**Contexto:** registrados en SSEMS III (abril 2026) acaban de entrar al grupo de WhatsApp. Este kit los recibe y los prepara emocional y pedagógicamente para la Live 1 del sábado 18 abril.

## Piezas del kit

| # | Pieza | Archivo | Entrega |
|---|---|---|---|
| 1 | Video bienvenida (teleprompter) | `script-video-bienvenida.md` | Grabar + subir al grupo |
| 2 | Encuesta warmup | `encuesta-warmup.md` | Crear Google Form + link al grupo |
| 3 | Bono interactivo HTML | `bono-3-leyes-IRA.html` | Hospedar + link al grupo |

## Orden de envío al grupo (recomendado)

**Día 0 (hoy, 15 abril)** — apenas termines de grabar:
1. **Mensaje 1:** video de bienvenida (anclar en el grupo)
2. **Mensaje 2 (30 seg después):** texto con 2 links
   - 1️⃣ Encuesta: [URL Google Form]
   - 2️⃣ Bono interactivo: [URL del HTML hospedado]

**Día 2 (17 abril) 20:00h ESP** — recordatorio:
- "¿Ya llenaste la encuesta y viste el bono? Mañana 20:00h nos vemos en vivo."

**Día 3 (18 abril) mañana** — recordatorio final:
- "Hoy. 20:00h España. Primera clase. [link zoom]"

## Hospedaje del HTML

**Opción A (más rápida, recomendada):** Netlify Drop
1. Abrir https://app.netlify.com/drop
2. Arrastrar `bono-3-leyes-IRA.html`
3. Netlify da URL tipo `https://bono-ssems-xyz.netlify.app`
4. Opcional: conectar dominio propio tipo `bono.memoria10x.com` (5 min)

**Opción B:** Vercel
1. `vercel --prod` en la carpeta del HTML
2. URL tipo `https://bono-ssems.vercel.app`

**Opción C:** GitHub Pages (gratis, dominio feo)

**Opción D (más pro):** subir a carpeta del portal SaaS M10X — URL tipo `memoria10x.com/ssems/bono`

## Validación pre-envío (crítico)

Antes de mandar NADA al grupo, confirmar contra [pre-publish-checklist.md](../../../standards/pre-publish-checklist.md):

- [ ] Video: Dr. Daniel aparece, audio limpio, ≤90 seg
- [ ] Encuesta: link abre en móvil, formulario completo, campos obligatorios OK
- [ ] Bono HTML: abre en móvil (iOS + Android), countdown funciona, quiz funciona, checklist persiste al cerrar/abrir
- [ ] ZERO términos inventados (Fenómeno ASE, FIA falso, etc.)
- [ ] Nombre "Dr. Daniel Vieira Filho" completo en cada pieza
- [ ] Credenciales consistentes: Albert Einstein, +4.000 alumnos, 6 años, traductor Anki, Revalida de primera
- [ ] 100% español — zero mezcla con PT-BR

## Métricas a trackear

| Métrica | Cómo |
|---|---|
| % abrió el video | Stats WhatsApp Business si está habilitado |
| % llenó encuesta | Google Forms dashboard |
| % abrió el bono HTML | Contador simple: agregar `?v=1` en el link y mirar analytics del host |
| % completó el quiz | Agregar tracking opcional (Plausible/Fathom) |
| % llegó a la Live 1 del sábado | Registro Zoom + conteo al abrir |

**Norte:** al menos **70% del grupo** debe completar al menos 1 de las 3 piezas (video/encuesta/bono). Eso valida temperatura pre-live.

## Promoción a carpeta final

Cuando el Dr. Daniel valide las 3 piezas:

1. Marcar frontmatter `tipo: output-ia-validado` + `validado-em: [fecha]`
2. Mover a: `.claude/specs/2026-04-ssems/assets/warmup/`
3. Actualizar `tasks.md` de la campaña: checklist warmup = ✅
4. Post-SSEMS: mover a `.claude/_ia-outputs/validated/` como referencia para SSEMS IV
