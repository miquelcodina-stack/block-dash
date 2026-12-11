# BLOCK DASH

un endless runner de plataformas con generación procedural, construido con html, css y javascript vanilla.

## jugar
abre [index.html](./index.html) en un navegador o activa github pages desde **settings → pages → deploy from a branch → main → /(root)**.

## controles
- **espacio / flecha arriba / w / clic:** saltar
- **esc:** pausar o reanudar

## características
- mundo infinito y distancia medida en bloques
- patrones de obstáculos con probabilidades configurables en `structures.js`
- dificultad y velocidad progresivas
- récord, intentos y estadísticas guardados en localstorage
- diseño adaptable a escritorio y móvil

## archivos
- `index.html`: estructura de la interfaz
- `style.css`: diseño
- `game.js`: física, colisiones y renderizado
- `generator.js`: generación procedural
- `structures.js`: catálogo y pesos de aparición
- `save.js`: guardado local
