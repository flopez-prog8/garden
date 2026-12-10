import { useEffect, useRef, useState } from 'react';
import YinYang from './components/YinYang.jsx';
import { cargar, guardar, exportar, importar, uid } from './lib/storage.js';

const ESTADOS = {
  pendiente: { label: 'Pendiente', dot: 'bg-tintaSuave', text: 'text-tintaSuave' },
  en_curso: { label: 'En curso', dot: 'bg-violeta', text: 'text-violetaClaro' },
  hecha: { label: 'Hecha', dot: 'bg-teal-400', text: 'text-teal-300' },
  verificada: { label: 'Verificada', dot: 'bg-emerald-400', text: 'text-emerald-300' },
};
const ORDEN_ESTADOS = ['pendiente', 'en_curso', 'hecha', 'verificada'];

function EstadoBadge({ estado, onClick }) {
  const e = ESTADOS[estado];
  return (
    <button
      onClick={onClick}
      title="Clic para cambiar de estado"
      className={`inline-flex items-center gap-1.5 rounded-full border border-borde px-2.5 py-0.5 text-xs ${e.text} transition hover:border-violeta/50`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${e.dot}`} />
      {e.label}
    </button>
  );
}

function SpecCard({ spec, acciones }) {
  const hechas = spec.tareas.filter((t) => t.hecho).length;
  const total = spec.tareas.length;
  return (
    <div className="rounded-xl border border-borde bg-papel p-4 transition hover:border-violeta/30">
      <div className="flex items-start justify-between gap-3">
        <input
          value={spec.nombre}
          onChange={(ev) => acciones.renombrarSpec(spec.id, ev.target.value)}
          className="w-full bg-transparent font-serif text-lg text-tinta outline-none"
        />
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            onClick={() => acciones.moverSpec(spec.id, -1)}
            title="Subir"
            className="text-tintaSuave hover:text-white"
          >
            ↑
          </button>
          <button
            onClick={() => acciones.moverSpec(spec.id, 1)}
            title="Bajar"
            className="text-tintaSuave hover:text-white"
          >
            ↓
          </button>
          <EstadoBadge estado={spec.estado} onClick={() => acciones.cicloEstado(spec.id)} />
          <button
            onClick={() => acciones.borrarSpec(spec.id)}
            title="Borrar spec"
            className="pl-1 text-tintaSuave hover:text-white"
          >
            ×
          </button>
        </div>
      </div>

      <div className="mt-1 text-xs text-tintaSuave">
        {total > 0 ? `${hechas}/${total} tareas` : 'sin tareas'}
      </div>

      <ul className="mt-3 space-y-1.5">
        {spec.tareas.map((t) => (
          <li key={t.id} className="group flex items-center gap-2">
            <input
              type="checkbox"
              checked={t.hecho}
              onChange={() => acciones.toggleTarea(spec.id, t.id)}
              className="h-4 w-4 accent-[#8b5cf6]"
            />
            <input
              value={t.texto}
              onChange={(ev) => acciones.editarTarea(spec.id, t.id, ev.target.value)}
              className={`flex-1 bg-transparent text-sm outline-none ${
                t.hecho ? 'text-tintaSuave line-through' : 'text-tinta'
              }`}
            />
            <button
              onClick={() => acciones.borrarTarea(spec.id, t.id)}
              className="hidden text-tintaSuave hover:text-white group-hover:block"
            >
              ×
            </button>
          </li>
        ))}
      </ul>

      <form
        onSubmit={(ev) => {
          ev.preventDefault();
          const v = ev.target.elements.tarea.value.trim();
          if (v) {
            acciones.addTarea(spec.id, v);
            ev.target.reset();
          }
        }}
        className="mt-3"
      >
        <input
          name="tarea"
          placeholder="+ añadir tarea"
          className="w-full border-b border-borde bg-transparent py-1 text-sm text-tintaSuave outline-none placeholder:text-tintaSuave/50 focus:border-violeta/60"
        />
      </form>

      <textarea
        value={spec.notas}
        onChange={(ev) => acciones.editarNotasSpec(spec.id, ev.target.value)}
        placeholder="Notas de la spec…"
        rows={2}
        className="mt-3 w-full resize-none bg-transparent text-xs text-tintaSuave outline-none placeholder:text-tintaSuave/40"
      />
    </div>
  );
}

export default function App() {
  const [estado, setEstado] = useState(cargar);
  const [activoId, setActivoId] = useState(() => estado.proyectos[0]?.id ?? null);
  const fileRef = useRef(null);

  useEffect(() => {
    guardar(estado);
  }, [estado]);

  const activo = estado.proyectos.find((p) => p.id === activoId) ?? null;

  function modProyecto(id, cambios) {
    setEstado((e) => ({
      ...e,
      proyectos: e.proyectos.map((p) => (p.id === id ? { ...p, ...cambios } : p)),
    }));
  }

  function crearProyecto() {
    const p = {
      id: uid(),
      nombre: 'Nuevo proyecto',
      descripcion: '',
      notas: '',
      creadoEn: new Date().toISOString(),
      specs: [],
    };
    setEstado((e) => ({ ...e, proyectos: [...e.proyectos, p] }));
    setActivoId(p.id);
  }

  function borrarProyecto(id) {
    if (!confirm('¿Borrar este proyecto y todas sus specs?')) return;
    const restantes = estado.proyectos.filter((p) => p.id !== id);
    setEstado((e) => ({ ...e, proyectos: e.proyectos.filter((p) => p.id !== id) }));
    if (activoId === id) setActivoId(restantes[0]?.id ?? null);
  }

  function crearSpec() {
    if (!activo) return;
    const s = { id: uid(), nombre: 'Nueva spec', estado: 'pendiente', tareas: [], notas: '' };
    modProyecto(activo.id, { specs: [...activo.specs, s] });
  }

  function modSpec(specId, cambios) {
    if (!activo) return;
    modProyecto(activo.id, {
      specs: activo.specs.map((s) => (s.id === specId ? { ...s, ...cambios } : s)),
    });
  }

  function borrarSpec(specId) {
    if (!activo) return;
    modProyecto(activo.id, { specs: activo.specs.filter((s) => s.id !== specId) });
  }

  function cicloEstado(specId) {
    if (!activo) return;
    const s = activo.specs.find((x) => x.id === specId);
    if (!s) return;
    const i = ORDEN_ESTADOS.indexOf(s.estado);
    modSpec(specId, { estado: ORDEN_ESTADOS[(i + 1) % ORDEN_ESTADOS.length] });
  }

  function moverSpec(specId, delta) {
    if (!activo) return;
    const specs = [...activo.specs];
    const i = specs.findIndex((s) => s.id === specId);
    const j = i + delta;
    if (i < 0 || j < 0 || j >= specs.length) return;
    [specs[i], specs[j]] = [specs[j], specs[i]];
    modProyecto(activo.id, { specs });
  }

  function toggleTarea(specId, tareaId) {
    if (!activo) return;
    const s = activo.specs.find((x) => x.id === specId);
    if (!s) return;
    modSpec(specId, {
      tareas: s.tareas.map((t) => (t.id === tareaId ? { ...t, hecho: !t.hecho } : t)),
    });
  }

  function addTarea(specId, texto) {
    if (!activo) return;
    const s = activo.specs.find((x) => x.id === specId);
    if (!s) return;
    modSpec(specId, { tareas: [...s.tareas, { id: uid(), texto, hecho: false }] });
  }

  function editarTarea(specId, tareaId, texto) {
    if (!activo) return;
    const s = activo.specs.find((x) => x.id === specId);
    if (!s) return;
    modSpec(specId, {
      tareas: s.tareas.map((t) => (t.id === tareaId ? { ...t, texto } : t)),
    });
  }

  function borrarTarea(specId, tareaId) {
    if (!activo) return;
    const s = activo.specs.find((x) => x.id === specId);
    if (!s) return;
    modSpec(specId, { tareas: s.tareas.filter((t) => t.id !== tareaId) });
  }

  function editarNotasSpec(specId, notas) {
    modSpec(specId, { notas });
  }

  async function onImportar(ev) {
    const file = ev.target.files?.[0];
    if (!file) return;
    try {
      const data = await importar(file);
      setEstado(data);
      setActivoId(data.proyectos[0]?.id ?? null);
    } catch {
      alert('No se pudo importar: el archivo no es un JSON válido de panel-sdd.');
    }
    ev.target.value = '';
  }

  const stats = activo
    ? (() => {
        const tareas = activo.specs.flatMap((s) => s.tareas);
        return {
          specs: activo.specs.length,
          hechas: tareas.filter((t) => t.hecho).length,
          total: tareas.length,
        };
      })()
    : { specs: 0, hechas: 0, total: 0 };

  return (
    <div className="flex h-full">
      {/* Sidebar */}
      <aside className="flex w-72 shrink-0 flex-col border-r border-borde bg-papel/60">
        <div className="flex items-center gap-3 px-5 py-6">
          <YinYang size={34} className="drop-shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
          <div>
            <h1 className="font-serif text-xl text-tinta">panel-sdd</h1>
            <p className="text-[11px] tracking-wide text-tintaSuave">jardín zen · zen-sdd</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-3">
          {estado.proyectos.length === 0 && (
            <p className="px-3 py-4 text-sm text-tintaSuave">
              Aún no hay proyectos. Crea el primero.
            </p>
          )}
          <ul className="space-y-1">
            {estado.proyectos.map((p) => {
              const activoP = p.id === activoId;
              const hechas = p.specs.flatMap((s) => s.tareas).filter((t) => t.hecho).length;
              const total = p.specs.flatMap((s) => s.tareas).length;
              return (
                <li key={p.id}>
                  <button
                    onClick={() => setActivoId(p.id)}
                    className={`group flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left transition ${
                      activoP
                        ? 'border border-violeta/40 bg-violeta/10 shadow-glow'
                        : 'border border-transparent hover:bg-papelClaro'
                    }`}
                  >
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        activoP ? 'bg-violeta' : 'bg-tintaSuave/40'
                      }`}
                    />
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-sm ${activoP ? 'text-tinta' : 'text-tintaSuave'}`}>
                        {p.nombre}
                      </span>
                      <span className="block text-[11px] text-tintaSuave/70">
                        {p.specs.length} specs · {total > 0 ? `${hechas}/${total} tareas` : 'sin tareas'}
                      </span>
                    </span>
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        borrarProyecto(p.id);
                      }}
                      title="Borrar proyecto"
                      className="hidden text-tintaSuave hover:text-white group-hover:block"
                    >
                      ×
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="space-y-2 border-t border-borde p-4">
          <button
            onClick={crearProyecto}
            className="w-full rounded-lg border border-violeta/40 bg-violeta/10 py-2 text-sm text-violetaClaro transition hover:bg-violeta/20 hover:shadow-glow"
          >
            + Nuevo proyecto
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => exportar(estado)}
              className="flex-1 rounded-lg border border-borde py-1.5 text-xs text-tintaSuave transition hover:border-violeta/40 hover:text-tinta"
            >
              Exportar
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              className="flex-1 rounded-lg border border-borde py-1.5 text-xs text-tintaSuave transition hover:border-violeta/40 hover:text-tinta"
            >
              Importar
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            onChange={onImportar}
            className="hidden"
          />
          <p className="pt-1 text-center text-[10px] text-tintaSuave/60">
            Datos solo en tu navegador (localStorage)
          </p>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        {!activo ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
            <YinYang size={72} className="drop-shadow-[0_0_18px_rgba(139,92,246,0.45)]" />
            <h2 className="font-serif text-2xl text-tinta">Un jardín, un camino</h2>
            <p className="max-w-sm text-sm text-tintaSuave">
              Crea un proyecto y ve sembrando specs. Sigue el camino y deja que el flujo
              crezca solo.
            </p>
            <button
              onClick={crearProyecto}
              className="mt-2 rounded-lg border border-violeta/40 bg-violeta/10 px-5 py-2.5 text-sm text-violetaClaro transition hover:bg-violeta/20 hover:shadow-glow"
            >
              + Crear mi primer proyecto
            </button>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl px-8 py-8">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <input
                  value={activo.nombre}
                  onChange={(ev) => modProyecto(activo.id, { nombre: ev.target.value })}
                  className="w-full bg-transparent font-serif text-3xl text-tinta outline-none"
                />
                <input
                  value={activo.descripcion}
                  onChange={(ev) => modProyecto(activo.id, { descripcion: ev.target.value })}
                  placeholder="Descripción del proyecto…"
                  className="mt-1 w-full bg-transparent text-sm text-tintaSuave outline-none placeholder:text-tintaSuave/40"
                />
              </div>
              <div className="shrink-0 rounded-lg border border-borde bg-papel px-4 py-2 text-right">
                <div className="text-xs text-tintaSuave">progreso</div>
                <div className="font-serif text-lg text-violetaClaro">
                  {stats.total > 0 ? `${stats.hechas}/${stats.total}` : '—'}
                </div>
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg text-tinta">
                  Camino <span className="text-tintaSuave">· {stats.specs} specs</span>
                </h3>
              </div>

              <div className="mt-3 space-y-3">
                {activo.specs.map((s) => (
                  <SpecCard
                    key={s.id}
                    spec={s}
                    acciones={{
                      renombrarSpec: (id, nombre) => modSpec(id, { nombre }),
                      cicloEstado,
                      moverSpec,
                      borrarSpec,
                      toggleTarea,
                      addTarea,
                      editarTarea,
                      borrarTarea,
                      editarNotasSpec,
                    }}
                  />
                ))}
              </div>

              <button
                onClick={crearSpec}
                className="mt-4 w-full rounded-xl border border-dashed border-borde py-3 text-sm text-tintaSuave transition hover:border-violeta/40 hover:text-violetaClaro"
              >
                + Nueva spec
              </button>
            </div>

            <div className="mt-8">
              <h3 className="font-serif text-lg text-tinta">Notas</h3>
              <textarea
                value={activo.notas}
                onChange={(ev) => modProyecto(activo.id, { notas: ev.target.value })}
                placeholder="Lluvia de ideas, dudas, decisiones…"
                rows={4}
                className="mt-3 w-full resize-none rounded-xl border border-borde bg-papel p-4 text-sm text-tinta outline-none placeholder:text-tintaSuave/40 focus:border-violeta/40"
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
