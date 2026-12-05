# formatter-json

Aplicación web simple en HTML, CSS y JavaScript (sin dependencias externas) para formatear, validar y minificar JSON desde el navegador.

## ¿Qué hace la app (`index.html`)?

La página presenta dos paneles (**Entrada** y **Salida**) junto con una barra de herramientas y carga un ejemplo de JSON al iniciar:

- **Formatear (`✨ Formatear`)**: valida el JSON pegado en la entrada y lo muestra indentado en el panel de salida.
- **Minificar (`📦 Minificar`)**: valida y compacta el JSON en una sola línea sin espacios innecesarios.
- **Sangría configurable**: permite elegir entre `2 espacios` (por defecto), `4 espacios` o `Tabulador`. Al cambiarla, reformatea automáticamente si ya hay una salida.
- **Validación y estado**: muestra si el JSON es válido (`✔ JSON válido`) o el mensaje de error de sintaxis si falla el parseo, además de badges de estado (`Válido` / `Inválido`, `Formateado` / `Minificado`).
- **Resaltado de sintaxis y estadísticas**: colorea claves, strings, números, booleanos, `null` y signos de puntuación, e indica la cantidad de caracteres y líneas del resultado.
- **Copiar y limpiar**: botones para copiar la salida al portapapeles (`📋 Copiar resultado`) y limpiar ambos paneles (`🗑️ Limpiar`).
- **Atajos de teclado** (en el campo de entrada):
  - `Ctrl + Enter` / `Cmd + Enter`: Formatear.
  - `Ctrl + Shift + M` / `Cmd + Shift + M`: Minificar.

## Cómo levantar el servidor en local

El proyecto incluye [`server.js`](./server.js), un servidor HTTP estático hecho con módulos nativos de Node.js (`http`, `fs`, `path`), por lo que **no requiere instalar dependencias**.

### Requisitos

- [Node.js](https://nodejs.org/) instalado.

### Pasos

1. Entra al directorio del proyecto:

   ```bash
   cd formatter-json
   ```

2. Inicia el servidor con npm o directamente con Node:

   ```bash
   npm run dev
   ```

   o bien:

   ```bash
   node server.js
   ```

3. Abre en tu navegador la URL que aparece en consola (por defecto):

   ```text
   http://127.0.0.1:7100/
   ```

### Opciones del servidor

- `--port <puerto>` (o variable de entorno `PORT`): cambia el puerto inicial (por defecto `7100`). Si el puerto está ocupado, `server.js` prueba automáticamente con los siguientes hasta 20 intentos.
- `--host <host>`: cambia la dirección de escucha (por defecto `127.0.0.1`).

Ejemplo con puerto y host personalizados:

```bash
node server.js --port 8080 --host 0.0.0.0
```
