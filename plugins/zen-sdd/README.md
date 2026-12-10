# 🪷 zen-sdd

Método **ligero** de Spec-Driven Development (SDD) para desarrollar con IA sin estrés.

Sigue un patrón, todo es calma: la IA pregunta antes de actuar, recomienda SDD solo
cuando merece la pena, y la memoria del proyecto vive en un único archivo que se
actualiza en cada entregable.

## Qué incluye

| Pieza | Qué es | Dónde |
|---|---|---|
| **Método** | Plantillas (`AGENTS.md` + `sdd/`) que se copian a cada proyecto | [`templates/`](templates/) |
| **Skill** | Instrucciones para agentes (Claude Code / OpenCode) | [`skills/zen-sdd/SKILL.md`](skills/zen-sdd/SKILL.md) |
| **CLI** | Herramienta de línea de comandos `sdd` | [`cli/`](cli/) |
| **Panel** | Dashboard de seguimiento (localhost, privado) | [`panel-sdd/`](panel-sdd/) |

## Cómo funciona (en 30 segundos)

- En la raíz de cada proyecto: `AGENTS.md` (la **constitución**, que el agente lee solo) y
  la carpeta `sdd/` con el **camino** (`roadmap.md`), la **memoria** (`memory.md`), las
  **notas** (`notas.md`) y las **specs** (`specs/`).
- Ante una funcionalidad nueva, el agente pregunta: **¿SDD o directo?**
  - Potente (pantalla nueva, integración, migración) → **SDD**.
  - Chuminá (un texto, un color, un fix) → **directo**.
- **Regla de oro:** cada entregable termina actualizando `sdd/memory.md`.

## Requisitos

- **Método y skill:** nada. Son solo Markdown que la IA lee.
- **CLI y panel:** Node.js LTS (≥18). Instálalo con
  `winget install OpenJS.NodeJS.LTS` o desde <https://nodejs.org>.

## Instalación

### 1. Skill global (Claude Code y OpenCode)

```bash
mkdir -p ~/.claude/skills
cp -r skills/zen-sdd ~/.claude/skills/zen-sdd
```

OpenCode también lee `~/.claude/skills` como skills globales, así que **una sola
instalación sirve para ambos**. Si prefieres OpenCode nativo, cópiala a
`~/.config/opencode/skills/`.

### 2. CLI

```bash
cd cli
npm link        # deja disponible el comando `sdd` globalmente
```

O úsala directa, sin instalar:

```bash
node cli/bin/sdd.js init mi-proyecto
```

### 3. Panel

```bash
cd panel-sdd
npm install
npm run dev        # abre http://localhost:5173 (solo tú lo ves)
```

Tus proyectos y tareas viven en tu navegador (`localStorage`), no en la nube.
Importa/exporta JSON para respaldar o mover entre equipos. Ver
[`panel-sdd/README.md`](panel-sdd/README.md).

## Uso

```bash
sdd init [nombre]       # crea AGENTS.md + sdd/ en el proyecto actual
sdd brainstorm          # lluvia de ideas (sdd/notas.md)
sdd feature <nombre>    # crea una spec nueva
sdd plan <nombre>       # revisa el plan técnico de una spec
sdd validate <nombre>   # checklist de validación de una spec
sdd status              # roadmap y progreso
```

## La metodología completa

Ver [`docs/metodo.md`](docs/metodo.md).

## Licencia

MIT.
