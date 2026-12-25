# Bingo Battle Royale
Juego de bingo de eliminación, 100 participantes (99 rivales simulados en tu navegador), cinco cortes y progresión entre partidas. Sin dinero real ni compras.
Juega desde GitHub Pages. Puedes instalarlo como webapp y jugar sin conexión después de la primera carga. El progreso se guarda en tu navegador, no en la nube.
## Pruebas
`node --test engine.test.cjs` verifica invariantes, cortes, reglas y determinismo.
`node balance.cjs` reproduce las 60.000 partidas de balance. Consulta DESIGN.md.
