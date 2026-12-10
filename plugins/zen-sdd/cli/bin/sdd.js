#!/usr/bin/env node
'use strict';

// zen-sdd — CLI ligera del método zen-sdd. Sin dependencias (solo Node.js).

const fs = require('fs');
const path = require('path');

const TEMPLATES = path.resolve(__dirname, '..', '..', 'templates');
const SDD = path.join(process.cwd(), 'sdd');
const SPECS = path.join(SDD, 'specs');

// Banners disponibles en ../banners: yin-yang.txt, dragon.txt, tiger.txt
function banner() {
  const arte = path.resolve(__dirname, '..', 'banners', 'yin-yang.txt');
  try {
    return fs.readFileSync(arte, 'utf8');
  } catch {
    return '  (o)  zen-sdd\n';
  }
}

function existe(r) { return fs.existsSync(r); }
function leer(r) { return existe(r) ? fs.readFileSync(r, 'utf8') : ''; }

function escribir(r, contenido) {
  fs.mkdirSync(path.dirname(r), { recursive: true });
  fs.writeFileSync(r, contenido, 'utf8');
  console.log('  + ' + path.relative(process.cwd(), r));
}

function slug(n) {
  return String(n).normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function plantilla(nombre) {
  const r = path.join(TEMPLATES, nombre);
  if (!existe(r)) {
    console.error('x No encuentro la plantilla: ' + r);
    process.exit(1);
  }
  return leer(r);
}

function reemplazar(texto, mapa) {
  let t = texto;
  for (const k of Object.keys(mapa)) t = t.split('{{' + k + '}}').join(mapa[k]);
  return t;
}

function usage() {
  console.log(banner() + 'zen-sdd — metodo ligero de Spec-Driven Development\n\n' + `
Uso:
  sdd init [nombre]       Crea AGENTS.md, CLAUDE.md y sdd/ (memory, roadmap, notas).
  sdd brainstorm          Prepara la lluvia de ideas (sdd/notas.md).
  sdd feature <nombre>    Crea una spec nueva en sdd/specs/.
  sdd plan <nombre>       Muestra el plan técnico de una spec.
  sdd validate <nombre>   Muestra la checklist de validación de una spec.
  sdd status              Muestra el roadmap y el progreso de las specs.
  sdd help                Esta ayuda.
`);
}

function init(args) {
  const nombre = args[0] || path.basename(process.cwd());
  console.log('\n' + banner() + 'zen-sdd · init — ' + nombre + '\n');

  escribir('AGENTS.md', reemplazar(plantilla('AGENTS.md'), { NOMBRE_PROYECTO: nombre }));
  escribir('CLAUDE.md', plantilla('CLAUDE.md'));
  escribir('sdd/memory.md', plantilla('sdd/memory.md'));
  escribir('sdd/roadmap.md', plantilla('sdd/roadmap.md'));
  escribir('sdd/notas.md', plantilla('sdd/notas.md'));
  escribir('sdd/specs/.gitkeep', '');

  console.log('\nListo. Siguientes pasos:');
  console.log('  1. Rellena la constitución en AGENTS.md (misión, stack, reglas).');
  console.log('  2. sdd brainstorm  → ideas sueltas.');
  console.log('  3. Define el camino en sdd/roadmap.md.');
  console.log('  4. sdd feature <nombre>  para cada spec.');
  console.log('  5. Actualiza sdd/memory.md al terminar cada entregable.\n');
}

function brainstorm() {
  const r = path.join(SDD, 'notas.md');
  if (!existe(r)) escribir(r, plantilla('sdd/notas.md'));
  console.log('\nLluvia de ideas — escribe en sdd/notas.md\n');
  console.log('  Deja fluir: ideas, dudas, "y si…". Sin orden.');
  console.log('  Cuando una idea madure, conviértela en spec del roadmap.\n');
}

function especs() {
  if (!existe(SPECS)) return [];
  return fs.readdirSync(SPECS).filter(f => f.endsWith('.md'));
}

function siguienteNumero() {
  let max = 0;
  for (const a of especs()) {
    const m = a.match(/^(\d+)/);
    if (m) max = Math.max(max, parseInt(m[1], 10));
  }
  return max + 1;
}

function feature(args) {
  const nombre = args.join(' ');
  if (!nombre) {
    console.error('x Falta el nombre: sdd feature <nombre>');
    process.exit(1);
  }
  const n = siguienteNumero();
  const archivo = String(n).padStart(3, '0') + '-' + slug(nombre) + '.md';
  escribir(path.join('sdd', 'specs', archivo),
    reemplazar(plantilla('sdd/specs/_plantilla.md'), { NOMBRE: nombre }));
  console.log('\n  + Añádela al roadmap: sdd/roadmap.md\n');
}

function buscarSpec(args) {
  const texto = args.join(' ').toLowerCase();
  const archivos = especs();
  const coincidencias = archivos.filter(f =>
    f.toLowerCase().includes(texto) || (texto && slug(f).includes(slug(texto)))
  );
  if (coincidencias.length === 1) return coincidencias[0];
  if (coincidencias.length > 1) {
    console.error('x Varias specs coinciden: ' + coincidencias.join(', '));
    process.exit(1);
  }
  console.error('x No encuentro la spec: ' + (texto || '?'));
  process.exit(1);
}

function seccion(texto, titulo) {
  const re = new RegExp('##\\s*' + titulo + '([\\s\\S]*?)(?=\\n##\\s|\\n#\\s|$)');
  const m = texto.match(re);
  return m ? m[1].trim() : '';
}

function plan(args) {
  const f = buscarSpec(args);
  const t = seccion(leer(path.join(SPECS, f)), 'Plan técnico');
  console.log('\nPlan técnico — ' + f + '\n');
  console.log(t || '  (vacío)');
  console.log();
}

function validate(args) {
  const f = buscarSpec(args);
  const t = seccion(leer(path.join(SPECS, f)), 'Validación');
  console.log('\nValidación — ' + f + '\n');
  console.log(t || '  (vacío)');
  console.log();
}

function contar(texto) {
  const hechas = (texto.match(/- \[[xX]\]/g) || []).length;
  const total = (texto.match(/- \[[ xX]\]/g) || []).length;
  return { hechas, total };
}

function status() {
  console.log('\nRoadmap\n');
  const roadmap = leer(path.join(SDD, 'roadmap.md'));
  console.log(roadmap || '  (no hay roadmap.md)');

  const archivos = especs();
  if (archivos.length) {
    console.log('\nProgreso por spec\n');
    for (const f of archivos) {
      const t = leer(path.join(SPECS, f));
      const tar = contar(seccion(t, 'Tareas'));
      const val = contar(seccion(t, 'Validación'));
      const barra = (n, d) => (d ? n + '/' + d : '—');
      console.log('  ' + f.padEnd(28) + ' tareas ' + barra(tar.hechas, tar.total) +
        ' · validación ' + barra(val.hechas, val.total));
    }
  } else {
    console.log('\n  (aún no hay specs: sdd feature <nombre>)');
  }
  console.log();
}

const [cmd, ...args] = process.argv.slice(2);

if (!cmd || cmd === 'help' || cmd === '--help' || cmd === '-h') {
  usage();
} else if (cmd === 'init') {
  init(args);
} else if (cmd === 'brainstorm') {
  brainstorm();
} else if (cmd === 'feature') {
  feature(args);
} else if (cmd === 'plan') {
  plan(args);
} else if (cmd === 'validate') {
  validate(args);
} else if (cmd === 'status') {
  status();
} else {
  console.error('x Comando desconocido: ' + cmd + '\n');
  usage();
  process.exit(1);
}
