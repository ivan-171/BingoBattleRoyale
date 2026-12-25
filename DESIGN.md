# Bingo Battle Royale — v1.0
## Objetivo y referencias
El jugador debe comprender de un vistazo el cartón, el puesto y el próximo corte. La tensión surge del azar visible y de un campo de 100 luces que se apagan. No hay dinero real, compras, rachas obligatorias ni penalizaciones por descansar.
- [Tetris 99, Nintendo](https://www.nintendo.com/us/store/products/tetris-99-switch/): trasladar un juego familiar a un formato de supervivencia.
- [Apex Legends, EA](https://www.ea.com/games/apex-legends/apex-legends/game-objects/apex-legends-modes-hub): reducción del campo de rivales y último superviviente.
- [Slay the Spire, Mega Crit](https://www.megacrit.com/press-kits/slay-the-spire/): progresión y adquisiciones entre desafíos; aquí se traduce en amuletos transparentes, no en dinero.
- [MDA, Hunicke, LeBlanc y Zubek](https://aaai.org/papers/ws04-04-001-mda-a-formal-approach-to-game-design-and-game-research/): diseñar reglas y comprobar sus dinámicas antes de pulir la experiencia.

## Reglas
Bingo 75, cartones de 5×5, centro libre, números por columna B/I/N/G/O. Una secuencia común de bolas sin reemplazo. 1 humano y 99 rivales simulados localmente. Marcado automático, extracción manual o automática, pausa libre. Al recibir las bolas 15/25/35/45/55 se clasifican exactamente 50/20/8/3/1. Orden de clasificación: líneas completas; marcas descontando centro libre; desempate aleatorio prefijado por jugador y ronda. Si te eliminan, tu partida termina y el puesto corresponde al orden de esa ronda. Una línea son 5 casillas en fila, columna o diagonal.

Las partidas dan 2–16 XP según puesto. Umbrales de 0/12/36/72/120 XP desbloquean 0–4 marcas comodín aleatorias no centrales al inicio de las futuras partidas de Progreso. Los bots no tienen comodines. El modo Puro conserva igualdad completa incluso tras progresar. El sorteo y los 99 cartones de los bots son idénticos para una misma semilla independientemente de la progresión. La ventaja está visible en el cartón y no existe modificación de números ocultos. 
## Simulación
12.000 semillas comunes × cinco niveles = 60.000 partidas. Resultados en balance.json, reproducibles con node balance.cjs. Probabilidad de ganar: 1,04%, 1,78%, 2,88%, 4,38%, 6,14%. Llegar al top 20: 20,18%, 31,60%, 45,70%, 60,13%, 73,66%. Son estimaciones de Monte Carlo, no promesas individuales; una derrota siempre es posible. La ventaja máxima multiplica aproximadamente x5,9 la frecuencia de victoria observada, pero no la garantiza. 
## Alcance
v1.0: sesión local, resultado con puesto, trayectoria, historial y guardado de progreso/partida. Sin cuentas, conexión multijugador ni apuestas. Próximas fases: revisión de jugabilidad y accesibilidad, variantes de tablero y objetivos, y progresión con alternativas de decisión que no alteren el azar de las bolas. Primero probar el bucle de v1.0.
