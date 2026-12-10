# zen-sdd — la metodología

Método **ligero** de **Spec-Driven Development (SDD)**. Nace de una idea simple:
cuando sigues un patrón, no te estresas.

El SDD clásico funciona, pero completo gasta muchos tokens y repite contexto.
`zen-sdd` conserva los pasos esenciales y elimina lo redundante.

---

## 1. La idea

- La **especificación es la fuente de verdad** del proyecto.
- El agente no improvisa: ejecuta un plan que tú has definido.
- El contexto se **preserva entre sesiones** (sin re-explicar nada).

Tres problemas que resuelve frente al *vibe coding*:

1. **Contexto que se pierde** entre sesiones → lo guarda `memory.md`.
2. **Intención que se desvía** (drift) → cada spec tiene criterios de aceptación y validación.
3. **Código de un solo uso** → cada feature pasa por un ciclo claro y deja huella.

---

## 2. El flujo

```
lluvia de ideas  →  camino (roadmap)  →  spec  →  plan  →  tareas  →  validación
                                                                          ↓
                                                     actualizar memory.md (SIEMPRE)
```

1. **Lluvia de ideas** — ideas sueltas en `sdd/notas.md`. Sin orden.
2. **Camino** — `sdd/roadmap.md`: fases ordenadas y las specs previstas en orden.
3. **Spec** — una por archivo en `sdd/specs/`, con secciones fijas.
4. **Plan** — el *plan técnico* dentro de la propia spec.
5. **Tareas** — checkboxes pequeñas y verificables.
6. **Validación** — checklist final antes de cerrar.
7. **Memory** — se actualiza al terminar *cada* entregable.

---

## 3. Los archivos

```
AGENTS.md            # constitución + convenciones + comandos (auto-cargado)
CLAUDE.md            # solo "@AGENTS.md" (para Claude Code)
sdd/
  memory.md          # memoria viva: estado, decisiones, pendientes, próximos pasos
  roadmap.md         # el camino: fases + specs en orden
  notas.md           # lluvia de ideas
  specs/
    001-login.md     # una spec por archivo
```

### Por qué 2 archivos de contexto (y no 3)

El SDD clásico separa *constitución*, *instrucciones del agente* y *memoria*. Eso
repite contenido y gasta tokens. `zen-sdd` lo reduce:

- **`AGENTS.md` ES la constitución.** OpenCode (y cualquier agente) lo lee solo al
  arrancar, así el contexto entra *gratis*: misión, stack, reglas inmutables y
  convenciones en un único sitio.
- **`memory.md` ES la memoria.** El único archivo que cambia constantemente.

### La spec (un archivo, secciones fijas)

```markdown
# Spec: <nombre>
## Objetivo
## Requisitos
## Criterios de aceptación   (formato EARS: "Cuando…, el sistema deberá…")
## Plan técnico
## Tareas                    (checkboxes)
## Validación                (checklist final)
```

---

## 4. ¿SDD o directo?

Ante cada petición de funcionalidad o cambio, se decide según su peso:

| Petición | Decisión |
|---|---|
| Pantalla nueva, integración, migración, cambio de arquitectura | **SDD** (spec completa) |
| Cambiar un texto, un color, un fix trivial | **Directo** (sin spec) |

Regla práctica: si se puede explicar y acabar en **una** intervención pequeña, es
directo. Si toca varios archivos o decisiones de diseño, es SDD.

---

## 5. Modos de trabajo

- **Modo guiado** — el agente te lleva paso a paso (lluvia de ideas → camino → spec →
  plan → tareas → validación), preguntando en cada punto.
- **Modo manual / otra IA** — solo se genera la estructura; tú (u otra IA) la completas.

---

## 6. La regla de oro

> **Cada entregable termina actualizando `sdd/memory.md`.**

Da igual que sea una spec, un cambio o una decisión importante: al cerrar, se actualiza
la memoria (qué se hizo, qué quedó pendiente, qué sigue). Así cualquier IA retoma la
sesión siguiente sin re-explicar nada. Esa es la tranquilidad.
