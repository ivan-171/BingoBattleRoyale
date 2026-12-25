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

## V1.1 — dos amuletos y una decisión real
Impulso conserva exactamente el algoritmo anterior. Reserva aplica floor(n/2) marcas antes del sorteo y n−floor(n/2) marcas a casillas libres cuando comienza la segunda ronda, usando el mismo orden aleatorio generado antes del sorteo. No cambia las bolas, cartas o desempates. Si quedas eliminado antes, la reserva no se activa. No hay más de n comodines.
96.000 simulaciones emparejadas (12.000 semillas × 4 niveles × 2 estrategias); resultados en `balance-amulets.json`.
| Marcas | Impulso: top50 / victoria | Reserva: top50 / victoria |
|---|---:|---:|
| 1 | 68,88% / 1,78% | 50,18% / 1,73% |
| 2 | 84,05% / 2,88% | 68,88% / 3,02% |
| 3 | 93,84% / 4,38% | 68,88% / 4,71% |
| 4 | 98,34% / 6,14% | 84,05% / 7,19% |
Reserva compensa la menor supervivencia inicial con casillas todavía libres. En nivel 1 la tasa total de victoria es similar (no se demuestra mejora estadística); entre quienes pasan el primer corte, la victoria fue 3,45% frente al 2,59% de Impulso. A nivel máximo, 8,56% frente a 6,25% entre supervivientes. Son resultados simulados, no promesas ni probabilidades exactas. Modo puro intacto.

## V1.2 — cierre y legibilidad
La información decisiva debe estar donde el jugador ya mira, no al final de la página: bola, umbral provisional, cartón y 100 asientos visibles simultáneamente. Cada corte indica explícitamente el siguiente objetivo y permite una pausa. Se preservan todos los resultados deterministas de V1.1, sin nuevos sistemas de progresión. El gesto principal permanece fijo; los controles se pueden usar también con teclado.
