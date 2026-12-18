// ARA 1881 School Transport Planner — domain core (zero dependencies).
export interface Stop { route: string; stop: string; students: number; km: number;
  pickup: string; crossing: boolean; shelter: boolean; lighting: number; }
export interface Row { label: string; value: number; status: string; detail: string; }
export interface Result { agent: string; rows: Row[]; summary: string;
  capacity: number; students: number; stops: number; routes: number;
  overloaded: string[]; unsafeStops: string[]; earliest: string; }

export const DEMO_INPUT = {"capacity": 48, "stops": [{"route": "A", "stop": "Elm Corner", "students": 12, "km": 2.1, "pickup": "06:50", "crossing": true, "shelter": true, "lighting": 4}, {"route": "A", "stop": "Pine Avenue", "students": 18, "km": 3.4, "pickup": "06:38", "crossing": true, "shelter": false, "lighting": 3}, {"route": "A", "stop": "Oak Lane", "students": 14, "km": 4.8, "pickup": "06:26", "crossing": false, "shelter": false, "lighting": 2}, {"route": "B", "stop": "Harbor Road", "students": 20, "km": 5.6, "pickup": "06:20", "crossing": true, "shelter": true, "lighting": 5}, {"route": "B", "stop": "School Gate West", "students": 16, "km": 1.2, "pickup": "07:02", "crossing": true, "shelter": true, "lighting": 5}, {"route": "B", "stop": "Cedar Court", "students": 15, "km": 3.9, "pickup": "06:34", "crossing": false, "shelter": true, "lighting": 3}, {"route": "C", "stop": "Meadow End", "students": 9, "km": 6.2, "pickup": "06:15", "crossing": true, "shelter": false, "lighting": 4}, {"route": "C", "stop": "Birch Row", "students": 11, "km": 4.1, "pickup": "06:31", "crossing": true, "shelter": true, "lighting": 4}]};

function toMinutes(hhmm: string): number {
  const m = /^(\d{2}):(\d{2})$/.exec(hhmm);
  if (!m) throw new Error("bad pickup time " + hhmm);
  return Number(m[1]) * 60 + Number(m[2]);
}

export function analyze(input: { capacity: number; stops: Stop[] }): Result {
  if (!input.stops || input.stops.length === 0) throw new Error("no stops provided");
  const capacity = input.capacity > 0 ? input.capacity : 48;
  const byRoute = new Map<string, Stop[]>();
  for (const s of input.stops) {
    const list = byRoute.get(s.route) || [];
    list.push(s); byRoute.set(s.route, list);
  }
  const rows: Row[] = []; const overloaded: string[] = []; const unsafe: string[] = [];
  let students = 0; let earliest = ""; let earliestMin = Infinity;
  for (const route of [...byRoute.keys()].sort()) {
    const stops = byRoute.get(route)!;
    const load = stops.reduce((sum, s) => sum + s.students, 0);
    students += load;
    const maxKm = Math.max(...stops.map((s) => s.km));
    // 30 km/h plus 2 minutes of dwell per stop
    const duration = Math.round((maxKm / 30) * 60 + stops.length * 2);
    const first = stops.reduce((a, b) => (toMinutes(a.pickup) <= toMinutes(b.pickup) ? a : b));
    if (toMinutes(first.pickup) < earliestMin) {
      earliestMin = toMinutes(first.pickup);
      earliest = first.pickup + " at " + first.stop;
    }
    for (const s of stops) if (!s.crossing || s.lighting < 3) unsafe.push(s.stop);
    const status = load > capacity ? "bad" : load > capacity * 0.85 ? "warn" : "good";
    if (load > capacity) overloaded.push(route);
    rows.push({ label: "Route " + route, value: load, status,
      detail: stops.length + " stops, " + load + "/" + capacity + " seats, farthest " +
        maxKm.toFixed(1) + " km, first pickup " + first.pickup + " (" + first.stop +
        "), estimated duration " + duration + " min" });
  }
  const summary = students + " students · " + input.stops.length + " stops · " +
    byRoute.size + " routes · capacity " + capacity + " · overloaded: " +
    (overloaded.join(", ") || "none") + " · unsafe stops: " + unsafe.length +
    " (" + (unsafe.join(", ") || "none") + ") · earliest pickup " + earliest;
  return { agent: "ara1881", rows, summary, capacity, students,
    stops: input.stops.length, routes: byRoute.size, overloaded,
    unsafeStops: unsafe, earliest };
}

export function demoResult(): Result { return analyze(DEMO_INPUT as any); }

export function demoText(): string {
  const res = demoResult();
  const lines = ["ARA 1881 — School Transport Planner (demo, 2026-12-18)"];
  for (const r of res.rows) lines.push("- " + r.label.padEnd(10) + " " + r.value + " students  " + r.status.padEnd(5) + " " + r.detail);
  lines.push(res.summary);
  return lines.join("\n") + "\n";
}

export function graficoSvg(): string {
  const res = demoResult();
  const max = Math.max(...res.rows.map((r) => Math.abs(r.value)), 1);
  const h = 90 + res.rows.length * 44;
  let out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 ' + h + '" font-family="sans-serif">\n';
  out += '<rect width="900" height="' + h + '" fill="#0b1220"/>\n';
  out += '<text x="36" y="42" font-size="24" font-weight="bold" fill="#f8fafc">ARA 1881 — School Transport Planner</text>\n';
  res.rows.forEach((r, i) => {
    const y = 70 + i * 44; const wdt = Math.round(Math.abs(r.value) / max * 480);
    out += '<text x="36" y="' + (y + 18) + '" font-size="16" fill="#e2e8f0">' + r.label + "</text>\n";
    out += '<rect x="300" y="' + y + '" width="' + wdt + '" height="24" rx="8" fill="#fde047"/>\n';
    out += '<text x="' + (312 + wdt) + '" y="' + (y + 18) + '" font-size="16" fill="#fde047">' + r.value + "</text>\n";
  });
  return out + "</svg>\n";
}
