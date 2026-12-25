# Auditoría v1.0 — 25/12/2026
## Motor
6 pruebas Node; 25 semillas × 100 cartones (2.500 cartones), 500 partidas con comprobación de todos los cortes disponibles, 40 semillas × 4 ventajas comparadas con base (mismas bolas, cartones rivales y desempates), 100 repeticiones deterministas. 60.000 partidas de balance adicionales (12.000 semillas × 5 niveles).
## Navegación y resultado
Chromium emulando 320×568, 393×852, 844×390, 1280×900. Cuatro partidas completas con semillas de test independientes: puestos 84, 1, 8 y 2. Pruebas sobre la interfaz real: recorrer cortes, sortear manual y automáticamente, pausar, reanudar tras recarga a la misma bola, resultado y XP una sola vez, portada tras resultado, amuleto I desbloqueado y aplicado, abandonar voluntariamente, abrir offline con service worker. Comparación de cada resultado con el motor. Ningún error JavaScript ni desbordamiento horizontal detectado. Capturas inspeccionadas, orientación horizontal compactada.
Limitaciones: no se ha probado físicamente en iPhone; no hay servidor multijugador; 99 rivales son simulados. Las simulaciones no garantizan tasas en sesiones individuales.

## V1.1 — amuletos
8 pruebas unitarias, incluyendo Reserva solo tras el corte, número de marcas y determinismo. 500 partidas clásicas comparadas estado por estado con motor v1.0: cartones, marcas, cortes y resultado idénticos.
96.000 simulaciones de equilibrio por nivel y táctica; sin cambios de reglas de clasificación.
Ocho recorridos de navegador emulado en 320×568, 393×852, 844×390 y 1280×900: cuatro clásicos (incluida migración de partida V1.0 sin campo strategy) y cuatro Reserva (puestos 67, 1, 2, 1); recuperación en cortes, tras activación, modo Puro, XP una sola vez, offline. Inspección visual del selector. No es prueba en dispositivo físico.

## V1.2 — auditoría final del loop
- Motor idéntico a V1.1 (SHA-256 `6ae098481b44edb3bd436ae8bcdeb4cc8bd2805980bd65281c84e0b0af9f855d`): 8/8 pruebas de unidades, sin necesidad de recalibrar probabilidades.
- Antes, en 320×568 los 100 asientos estaban debajo del dock; ahora son visibles los 100 asientos, cartón y controles a la vez. En juego, cartón finaliza a y=493 y dock comienza a y=511. En horizontal 844×390, antes parte del cartón quedaba tras el dock; ahora acaba a y=321 frente a dock y=331. Se muestran los 100 asientos, posición y umbral provisional.
- Cuatro partidas completas Chromium: Reserva puestos 67 y 1; Impulso puestos 7 y 2. Recarga a la bola cinco con guardados sin campo strategy (V1.0), recarga de Reserva antes y después de activación (V1.1), en cada corte, resultado, XP acreditada una sola vez, modo puro y recarga sin conexión. Ningún desbordamiento horizontal ni error JavaScript en los cuatro tamaños. Prueba adicional de teclado: Enter inicia, saca 15 bolas, supera corte, conserva foco y sigue; auto/pausa y cuatro controles principales de al menos 44×44 en 320×568.
- Inspección visual antes/después. Los mensajes de posición son provisionales; el resultado del corte conserva el desempate y compara marcas y líneas realmente obtenidas. En intermisión, la comparación y acción de avanzar tienen prioridad sobre el cartón, que sigue desplazable.
- Verificado mediante emulación Chromium, no iPhone físico. Entrada de voz/lector real no verificada.
