---
name: zen-sdd
description: Método ligero de Spec-Driven Development. Usar cuando el usuario pide una funcionalidad o un cambio: decide si hacerlo con SDD (potente) o directo (chuminá), y guía el flujo manteniendo la memoria del proyecto en sdd/memory.md.
---

# zen-sdd

Método **ligero** de Spec-Driven Development. El objetivo: que desarrollar con IA
sea tranquilo. Sigues un patrón, no improvisas, y el contexto no se pierde entre sesiones.

## Cuándo actuar

Cuando el usuario pida **una funcionalidad nueva o un cambio**, no lo hagas directo.
Pregunta primero:

> ¿Lo hacemos con **SDD** o **directo**?

Y recomienda según el peso:

| Petición | Decisión |
|---|---|
| Pantalla nueva, integración, migración, cambio de arquitectura, toca varios archivos | **SDD** (recomendado) |
| Cambiar un texto, un color, un fix trivial, una intervención pequeña | **directo** |

## Estructura del proyecto

Si el proyecto no tiene `AGENTS.md` ni `sdd/`, ofrécele crearlos (o usa la CLI: `sdd init`).

```
AGENTS.md          # constitución + convenciones (el agente lo lee solo)
CLAUDE.md          # "@AGENTS.md" (solo si usa Claude Code)
sdd/
  memory.md        # memoria viva — actualizar en CADA entregable
  roadmap.md       # el camino: fases + specs en orden
  notas.md         # lluvia de ideas
  specs/           # una spec por archivo: NNN-nombre.md
```

## Modo guiado (paso a paso)

Si el usuario elige SDD, llévalo así, sin saltarte pasos pero sin abultar:

1. **Lluvia de ideas** — recoge ideas en `sdd/notas.md` y, si el proyecto empieza,
   propón el **camino** (`sdd/roadmap.md`): fases ordenadas con varias specs.
2. **Spec** — crea `sdd/specs/NNN-nombre.md` con las secciones fijas (abajo).
3. **Plan** — rellena el plan técnico.
4. **Tareas** — descompón en checkboxes pequeños y verificables.
5. **Validación** — comprueba los criterios de aceptación.
6. **Memory** — actualiza `sdd/memory.md` (obligatorio).

## Modo manual / otra IA

Solo genera la estructura (archivos) y deja los huecos para que el usuario u otra
IA los complete.

## Plantilla de spec

```markdown
# Spec: <nombre>

## Objetivo
<!-- 1-2 frases: qué se consigue y para quién. -->

## Requisitos
<!-- lista breve. -->

## Criterios de aceptación
<!-- EARS: "Cuando <condición>, el sistema deberá <comportamiento>". -->

## Plan técnico
<!-- archivos, componentes, decisiones. Breve. -->

## Tareas
- [ ]

## Validación
- [ ]
```

## Plantilla de memory.md

```markdown
# Memory — memoria viva
## Estado actual
## Decisiones
## Pendientes
## Próximos pasos
```

## Regla de oro

> **Cada entregable termina actualizando `sdd/memory.md`.** (qué se hizo, qué quedó pendiente, qué sigue).
