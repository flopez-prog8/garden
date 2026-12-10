const KEY = 'panel-sdd:v1';

export function uid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
}

function semilla() {
  return {
    proyectos: [
      {
        id: uid(),
        nombre: 'Ejemplo — mi primer proyecto',
        descripcion: 'Un proyecto de ejemplo para que veas cómo se ve un camino con specs.',
        notas: 'Borra este proyecto cuando quieras empezar con el tuyo.',
        creadoEn: new Date().toISOString(),
        specs: [
          {
            id: uid(),
            nombre: 'Login con Google',
            estado: 'en_curso',
            tareas: [
              { id: uid(), texto: 'Configurar OAuth en Google Cloud', hecho: true },
              { id: uid(), texto: 'Botón de login en la pantalla inicial', hecho: false },
            ],
            notas: 'Recordar el redirect de confirmación.',
          },
          {
            id: uid(),
            nombre: 'Ranking por temporada',
            estado: 'pendiente',
            tareas: [{ id: uid(), texto: 'Definir criterios de desempate', hecho: false }],
            notas: '',
          },
        ],
      },
    ],
  };
}

export function cargar() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      const s = semilla();
      localStorage.setItem(KEY, JSON.stringify(s));
      return s;
    }
    const data = JSON.parse(raw);
    return { proyectos: Array.isArray(data.proyectos) ? data.proyectos : [] };
  } catch {
    return { proyectos: [] };
  }
}

export function guardar(estado) {
  localStorage.setItem(KEY, JSON.stringify(estado));
}

export function exportar(estado) {
  const blob = new Blob([JSON.stringify(estado, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'panel-sdd-' + new Date().toISOString().slice(0, 10) + '.json';
  a.click();
  URL.revokeObjectURL(url);
}

export function importar(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        if (!data || !Array.isArray(data.proyectos)) throw new Error('formato');
        resolve(data);
      } catch (e) {
        reject(e);
      }
    };
    reader.onerror = reject;
    reader.readAsText(file);
  });
}
