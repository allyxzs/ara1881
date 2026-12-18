<p align="center"><img src="assets/demo.gif" alt="ARA 1881 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1881 logo" width="120"></p>

# ARA 1881 — School Transport Planner

**Cada parada, cada asiento, cada cruce — rutas escolares revisadas antes de la primera campana.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1881/actions/workflows/ci.yml/badge.svg)

## Qué hace

Planifica el transporte escolar desde las paradas que listas (ruta, alumnos, distancia a la escuela, hora de recogida, cruce seguro, refugio, iluminación) frente a la capacidad del autobús: carga por ruta, sobrecargas, paradas inseguras, recogida más temprana y duración estimada de la ruta.

- Dark premium interface: bus-stop sign pole + route timeline (accent `#fde047`)
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself
- TypeScript, standard library only, zero dependencies

## Interfaz

![ARA 1881](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar.

```bash
./bin/ara1881 demo
./bin/ara1881 plan exemplo/routes.json
./bin/ara1881 grafico assets/grafico.svg
./bin/ara1881 serve   # http://127.0.0.1:18810
make check
```

## Demostración determinista

```text
ARA 1881 — School Transport Planner (demo, 2026-12-18)
- Route A    44 students  warn  3 stops, 44/48 seats, farthest 4.8 km, first pickup 06:26 (Oak Lane), estimated duration 16 min
- Route B    51 students  bad   3 stops, 51/48 seats, farthest 5.6 km, first pickup 06:20 (Harbor Road), estimated duration 17 min
- Route C    20 students  good  2 stops, 20/48 seats, farthest 6.2 km, first pickup 06:15 (Meadow End), estimated duration 16 min
115 students · 8 stops · 3 routes · capacity 48 · overloaded: B · unsafe stops: 2 (Oak Lane, Cedar Court) · earliest pickup 06:15 at Meadow End
```

## Entrada de ejemplo

See [`exemplo/`](exemplo/) — Datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Ruta | Descripción |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1881","porta":18810}` |
| GET | `/api/demo` | resumen determinista de la demostración |
| POST | `/api/plan` | analiza el JSON mostrado en el ejemplo |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos

Las duraciones suponen 30 km/h más 2 minutos de parada por punto y son estimaciones de planificación, no horarios oficiales. Las decisiones de seguridad infantil corresponden a la escuela, al operador y a los tutores; verifica cruces e iluminación en el sitio.

## Licencia

MIT © 2026 allyxzs. Ver [LICENSE](LICENSE).
