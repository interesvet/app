# App Interés Veterinario (PWA) — repositorio público en GitHub Pages

Dueño: MVZ José Manuel López Orozco. Habla en español, de forma sencilla y paso a paso (no es programador).
Regla de oro del dueño: **no cambiar ni perjudicar lo que ya funciona**. Ante la duda, preguntar antes.

## Partes del sistema
- **Esta app** (`interesvet/app`, pública): `app.js` (todo el programa), `index.html`, `estilos.css`, `sw.js`, `config.js` (URL del servidor).
- **Servidor** (`interesvet/servidor-app`, PRIVADO): Google Apps Script. Ver su CLAUDE.md. Nunca copiar código del servidor a este repositorio.
- **Página web** (`interesvet/sitio`, pública): interesveterinario.com.

## Cada cambio de la app (obligatorio)
1. Editar `app.js`.
2. En la MISMA versión: agregar la entrada en `NOVEDADES` y actualizar el `MANUAL` (manual de usuario dentro de app.js).
3. Subir la versión en `sw.js` (línea 2, `VERSION = 'NNN.AAAAMMDD-HHMM-tema'`).
4. `node --check app.js` y la prueba de humo:
   `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/google-chrome node tools/pruebas/humo.js` (debe decir 34 secciones sin errores).
   Si se agrega una acción nueva del servidor, agregar su respuesta al `MOCK` de humo.js.
5. Commit con autor `interesvet` y push a `main` (GitHub Pages publica solo).
- El usuario actualiza con 🔄, Cmd+R o `app.interesveterinario.com/?reiniciar`.

## Convenciones
- Ayudantes: `pedir(accion, params, silencioso)`, `modal`, `tabla(cols, rows, {vacio, clic})`, `toast`, `esc`, `libLocal('jspdf'|'jszip'|'xlsx')`, `entregarArchivo(blob, nombre)`, `D()` (datos del bootstrap), `S` (estado).
- Funciones que usan los botones se exportan en el objeto `App` (al final de app.js).
- Los recursos estáticos (íconos de especies, fuentes y fondo de la ficha con diseño) están en `esp/`. Si se cambia un archivo de `esp/`, subir el `?v=` con que se pide.

## Reglas del negocio (no romper)
- **Permisos por perfil** (`puede('permiso')`); mostrar solo lo que el perfil puede ver.
- **Costos y márgenes**: solo Administrador (`ver_utilidades`). Gerente: a su precio asignado. Empleados: sin costos.
- **Exactitud**: cifras idénticas en toda la app.
- Funciona sin conexión y sincroniza al volver la señal: no romper la cola offline.
- Archivos para el usuario: nunca mandarle .html; vistas previas en .png/.jpg o PDF.

## Publicar
- **Ramas:** Claude Code abre cada sesión en una rama `claude/…`. Lo publicado es `main`. Cuando el cambio esté probado, pregunta al dueño «¿Lo publico?» y, si dice que sí, intégralo a `main` (merge) y haz push. El dueño no revisa pull requests.

## Pendientes y contexto
El estado al día está en el proyecto de Claude: `claude/pendientes.md`.
