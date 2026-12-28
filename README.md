# Legión Rock · Escuela PULSO

El sitio estático está en dist. Para probarlo localmente ejecuta `python3 -m http.server 8080 --directory dist` y abre http://localhost:8080.

## Comprobar cambios

Ejecuta `node tests/escuela.cjs` desde la raíz con Node 22. Comprueba las 30 clases, las 28 sesiones y los diagramas. El navegador conserva el progreso por dispositivo y dominio.

## Automatización

Los cambios en dist, tests o el flujo de trabajo de main activan GitHub Actions. También se puede ejecutar manualmente desde Actions. La copia de ChatGPT Sites es independiente. Los cambios hechos en Sites deben incorporarse al repositorio para que GitHub los detecte.

El paquete de pago y los datos de alumnos quedan fuera del repositorio.
