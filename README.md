# Bingo Battle Royale
Juego de bingo de eliminación, 100 participantes (99 rivales simulados en tu navegador), cinco cortes y progresión entre partidas. Sin dinero real ni compras.
Juega desde GitHub Pages. Puedes instalarlo como webapp y jugar sin conexión después de la primera carga. El progreso se guarda en tu navegador, no en la nube.
## Pruebas
`node --test engine.test.cjs` verifica invariantes, cortes, reglas y determinismo.
`node balance.cjs` reproduce las 60.000 partidas de balance. Consulta DESIGN.md.
V1.1: tras desbloquear el primer amuleto, elige Impulso (todas las marcas al principio) o Reserva (parte después del primer corte). `node balance-amulets.cjs` reproduce las 96.000 partidas de comparación.
V1.2: la arena de 100 asientos está siempre visible durante el sorteo en móvil; el umbral provisional indica si estás dentro o fuera. Las reglas y el progreso siguen siendo los de V1.1. Para repetir pruebas de navegador con Playwright instalado: `node ui-audit.cjs` y `node ui-keyboard.cjs`. Si se usa Chromium propio, define `CHROMIUM_EXECUTABLE`; opcionalmente `PLAYWRIGHT_MODULE` para indicar otro path de instalación.
