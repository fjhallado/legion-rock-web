# Legión Rock · Escuela PULSO

El sitio estático está en dist. Para probarlo localmente ejecuta `python3 -m http.server 8080 --directory dist` y abre http://localhost:8080.

## Comprobar cambios

Ejecuta `node tests/escuela.cjs` desde la raíz con Node 22. Comprueba las 30 clases, las 28 sesiones y los diagramas. El navegador conserva el progreso por dispositivo y dominio.

## GitHub Pages

GitHub Actions ejecuta las pruebas en cada push y pull request. También se pueden lanzar desde Actions → Validar Legión Rock. Activa Settings → Pages → GitHub Actions y ejecuta el flujo en main. Cada push posterior a main publica la web si supera las pruebas. GitHub Pages omite el contador de visitas. Sites sigue siendo independiente.

Para instalar desde el ZIP descomprimido en una carpeta nueva, necesitas Git, GitHub CLI y Node.js 22 o superior. Inicia sesión con gh auth login en la cuenta fjhallado con permiso para subir workflows y ejecuta bash instalar.sh en esta carpeta (Git Bash en Windows). El instalador solo admite un destino privado vacío.

El contador compartido requiere un Worker con el enlace DB a D1 y la migración de drizzle. Ejecuta `node worker/build.mjs && node tests/visitas.mjs` con Node 24. La versión sin conexión oculta el contador.
