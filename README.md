# Sistemas Digitales — Sitio Web de la Materia (`sd-exactas.github.io`)

Sitio oficial de **Sistemas Digitales** (*Departamento de Computación, FCEN - UBA*), pensado para centralizar cronograma, diapositivas (`/clases/`), lecturas obligatorias/opcionales, guías prácticas, TPs, bibliografía, régimen de cursada y docentes.

## Ramas disponibles

- **`main`**: comparador local con ambos prototipos lado a lado (`/proto-a/` y `/proto-b/`).
- **`layout-cs61c`**: diseño estilo CS61C (barra superior + cronograma ancho completo) sirviendo directamente en `/`.
- **`layout-cs168`**: diseño estilo CS168 / *Just the Class* (sidebar persistente + filtro en vivo + modo oscuro) sirviendo directamente en `/`.

Una vez que el equipo docente elija el diseño definitivo, basta con hacer merge de la rama elegida a `main`.

## Elegir qué layout renderizar en GitHub Pages

### Configuración única en el repositorio
1. Ir a **Settings → Pages → Build and deployment → Source** y seleccionar **GitHub Actions**.
2. Ir a **Settings → Environments → `github-pages` → Deployment branches and tags** y agregar el patrón `layout-*` (para autorizar deploys manuales desde las ramas de layout).

### Cambiar entre `layout-cs61c` y `layout-cs168`
1. Ir a la pestaña **Actions → Deploy to GitHub Pages**.
2. Hacer clic en **Run workflow**.
3. En **Use workflow from**, elegir `layout-cs61c` o `layout-cs168` y presionar **Run workflow**.
4. En ~30 segundos `https://sd-exactas.github.io/` renderizará la rama seleccionada.

## Cómo editar contenido entre docentes

Todo el contenido vive separado del diseño en archivos YAML planos dentro de `src/data/`:

| Archivo | Qué controla |
| :--- | :--- |
| `src/data/curso.yaml` | Nombre, cuatrimestre, semana actual, horarios, aulas, mail (`sd-doc@dc.uba.ar`) y enlace a `/clases/`. |
| `src/data/novedades.yaml` | Avisos destacados en la página principal. |
| `src/data/cronograma.yaml` | Semanas, fechas, teóricas, links a diapositivas/PDF, lecturas obligatorias/opcionales, prácticas y entregas. |
| `src/data/bibliografia.yaml` | Libros principales, complementarios y de referencia con sus siglas (`[H&H]`, `[P&H]`, etc.). |
| `src/data/practicas.yaml` | Guías de ejercicios y trabajos prácticos. |
| `src/data/docentes.yaml` | Plantel docente agrupado por cargo y horarios de consulta. |
| `src/data/recursos.yaml` | Simuladores, herramientas y enlaces útiles. |

Para ajustar la paleta de colores de todo el sitio (actualmente heredada de `sd-exactas.github.io/clases/`), editar las variables CSS al inicio de `src/styles/theme.css`.

## Desarrollo local

Requiere Node.js (`>= 20`):

```bash
npm install
npm run dev       # abre http://localhost:4321/
npm run build     # genera el sitio estático en dist/
```
