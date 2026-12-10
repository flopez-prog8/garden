# panel-sdd — panel de seguimiento (jardín zen)

Dashboard **local** para seguir tus proyectos y tareas con el método zen-sdd.

- Varios proyectos, cada uno con su camino (specs en orden) y sus tareas.
- Estados: **pendiente → en curso → hecha → verificada**.
- Notas por proyecto y por spec.
- Todo vive en tu navegador (`localStorage`). **Nada sale de tu máquina.**
- Import / export JSON para respaldo.

## Requisitos

Node.js LTS (≥18). El método y el skill no lo necesitan; esto es solo para el panel.

## Arrancar

```bash
cd panel-sdd
npm install
npm run dev        # abre http://localhost:5173
```

Para un build estático (sin servidor de desarrollo):

```bash
npm run build      # genera dist/
npm run preview    # sirve el build en local
```

## Diseño

Oriental sobria: negro profundo + violeta neón con glow, motivo yin-yang.
Tipografía serif (Shippori Mincho) para títulos. Sin rojo.

## Datos

- Clave de almacenamiento: `panel-sdd:v1` en `localStorage`.
- Exporta a JSON para respaldar o mover entre equipos.
