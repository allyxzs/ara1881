<p align="center"><img src="assets/demo.gif" alt="ARA 1881 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1881 logo" width="120"></p>

# ARA 1881 — School Transport Planner

**Cada parada, cada assento, cada travessia — rotas escolares conferidas antes do primeiro sinal.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1881/actions/workflows/ci.yml/badge.svg)

## O que faz

Planeja o transporte escolar a partir das paradas que você lista (rota, alunos, distância da escola, horário de embarque, travessia segura, abrigo, iluminação) contra a capacidade do ônibus: carga por rota, sobrecargas, paradas inseguras, embarque mais cedo e duração estimada da rota.

- Dark premium interface: bus-stop sign pole + route timeline (accent `#fde047`)
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself
- TypeScript, standard library only, zero dependencies

## Interface

![ARA 1881](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão.

```bash
./bin/ara1881 demo
./bin/ara1881 plan exemplo/routes.json
./bin/ara1881 grafico assets/grafico.svg
./bin/ara1881 serve   # http://127.0.0.1:18810
make check
```

## Demonstração determinística

```text
ARA 1881 — School Transport Planner (demo, 2026-12-18)
- Route A    44 students  warn  3 stops, 44/48 seats, farthest 4.8 km, first pickup 06:26 (Oak Lane), estimated duration 16 min
- Route B    51 students  bad   3 stops, 51/48 seats, farthest 5.6 km, first pickup 06:20 (Harbor Road), estimated duration 17 min
- Route C    20 students  good  2 stops, 20/48 seats, farthest 6.2 km, first pickup 06:15 (Meadow End), estimated duration 16 min
115 students · 8 stops · 3 routes · capacity 48 · overloaded: B · unsafe stops: 2 (Oak Lane, Cedar Court) · earliest pickup 06:15 at Meadow End
```

## Entrada de exemplo

See [`exemplo/`](exemplo/) — Dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Rota | Descrição |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1881","porta":18810}` |
| GET | `/api/demo` | resumo determinístico da demonstração |
| POST | `/api/plan` | analisa o JSON mostrado no exemplo |

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos

As durações supõem 30 km/h mais 2 minutos de parada por ponto e são estimativas de planejamento, não horários oficiais. Decisões de segurança das crianças cabem à escola, à operadora e aos responsáveis; confira travessias e iluminação no local.

## Licença

MIT © 2026 allyxzs. Veja [LICENSE](LICENSE).
