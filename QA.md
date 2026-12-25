# Auditoría v1.0 — 25/12/2026
## Motor
6 pruebas Node; 25 semillas × 100 cartones (2.500 cartones), 500 partidas con comprobación de todos los cortes disponibles, 40 semillas × 4 ventajas comparadas con base (mismas bolas, cartones rivales y desempates), 100 repeticiones deterministas. 60.000 partidas de balance adicionales (12.000 semillas × 5 niveles).
## Navegación y resultado
Chromium emulando 320×568, 393×852, 844×390, 1280×900. Cuatro partidas completas con semillas de test independientes: puestos 84, 1, 8 y 2. Pruebas sobre la interfaz real: recorrer cortes, sortear manual y automáticamente, pausar, reanudar tras recarga a la misma bola, resultado y XP una sola vez, portada tras resultado, amuleto I desbloqueado y aplicado, abandonar voluntariamente, abrir offline con service worker. Comparación de cada resultado con el motor. Ningún error JavaScript ni desbordamiento horizontal detectado. Capturas inspeccionadas, orientación horizontal compactada.
Limitaciones: no se ha probado físicamente en iPhone; no hay servidor multijugador; 99 rivales son simulados. Las simulaciones no garantizan tasas en sesiones individuales.
