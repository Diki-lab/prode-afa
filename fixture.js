// Fixture oficial de la fase regular del Torneo Apertura LPF 2026.
// Fuente: https://www.ligaprofesional.ar/notas/primera/2025/12/11/fixtures-de-la-temporada-2026/

const ZONAS_LIGA_AFA = Object.freeze({
  A: Object.freeze([
    'Platense', 'Defensa y Justicia', 'Central Córdoba', 'Lanús',
    'Deportivo Riestra', 'Talleres', 'Boca Juniors', 'Estudiantes de La Plata',
    'Instituto', 'Gimnasia de Mendoza', 'San Lorenzo', 'Independiente',
    "Newell's Old Boys", 'Unión', 'Vélez Sarsfield'
  ]),
  B: Object.freeze([
    'Argentinos Juniors', 'Aldosivi', 'Atlético Tucumán', 'Banfield',
    'Barracas Central', 'Belgrano', 'River Plate', 'Gimnasia de La Plata',
    'Estudiantes de Río Cuarto', 'Independiente Rivadavia', 'Huracán',
    'Racing Club', 'Rosario Central', 'Sarmiento', 'Tigre'
  ])
});

const EQUIPOS_LIGA_AFA = Object.freeze([
  ...ZONAS_LIGA_AFA.A,
  ...ZONAS_LIGA_AFA.B
]);

const FIXTURE_APERTURA_2026 = Object.freeze([
  { date: '25/01/2026', matches: [
    ['Aldosivi', 'Defensa y Justicia'], ['Boca Juniors', 'Deportivo Riestra'],
    ['Independiente', 'Estudiantes de La Plata'], ['Talleres', "Newell's Old Boys"],
    ['Instituto', 'Vélez Sarsfield'], ['Unión', 'Platense'], ['San Lorenzo', 'Lanús'],
    ['Central Córdoba', 'Gimnasia de Mendoza'], ['Barracas Central', 'River Plate'],
    ['Gimnasia de La Plata', 'Racing Club'], ['Rosario Central', 'Belgrano'],
    ['Tigre', 'Estudiantes de Río Cuarto'], ['Argentinos Juniors', 'Sarmiento'],
    ['Banfield', 'Huracán'], ['Independiente Rivadavia', 'Atlético Tucumán']
  ]},
  { date: '28/01/2026', matches: [
    ['Atlético Tucumán', 'Central Córdoba'], ['Gimnasia de Mendoza', 'San Lorenzo'],
    ['Lanús', 'Unión'], ['Platense', 'Instituto'], ['Vélez Sarsfield', 'Talleres'],
    ["Newell's Old Boys", 'Independiente'], ['Estudiantes de La Plata', 'Boca Juniors'],
    ['Deportivo Riestra', 'Defensa y Justicia'], ['Huracán', 'Independiente Rivadavia'],
    ['Sarmiento', 'Banfield'], ['Estudiantes de Río Cuarto', 'Argentinos Juniors'],
    ['Belgrano', 'Tigre'], ['Racing Club', 'Rosario Central'],
    ['River Plate', 'Gimnasia de La Plata'], ['Aldosivi', 'Barracas Central']
  ]},
  { date: '01/02/2026', matches: [
    ['Barracas Central', 'Deportivo Riestra'], ['Defensa y Justicia', 'Estudiantes de La Plata'],
    ['Boca Juniors', "Newell's Old Boys"], ['Independiente', 'Vélez Sarsfield'],
    ['Talleres', 'Platense'], ['Instituto', 'Lanús'], ['Unión', 'Gimnasia de Mendoza'],
    ['San Lorenzo', 'Central Córdoba'], ['Gimnasia de La Plata', 'Aldosivi'],
    ['Rosario Central', 'River Plate'], ['Tigre', 'Racing Club'],
    ['Argentinos Juniors', 'Belgrano'], ['Banfield', 'Estudiantes de Río Cuarto'],
    ['Independiente Rivadavia', 'Sarmiento'], ['Atlético Tucumán', 'Huracán']
  ]},
  { date: '08/02/2026', matches: [
    ['Huracán', 'San Lorenzo'], ['Central Córdoba', 'Unión'],
    ['Gimnasia de Mendoza', 'Instituto'], ['Lanús', 'Talleres'],
    ['Platense', 'Independiente'], ['Vélez Sarsfield', 'Boca Juniors'],
    ["Newell's Old Boys", 'Defensa y Justicia'], ['Estudiantes de La Plata', 'Deportivo Riestra'],
    ['Sarmiento', 'Atlético Tucumán'], ['Estudiantes de Río Cuarto', 'Independiente Rivadavia'],
    ['Belgrano', 'Banfield'], ['Racing Club', 'Argentinos Juniors'],
    ['River Plate', 'Tigre'], ['Aldosivi', 'Rosario Central'],
    ['Barracas Central', 'Gimnasia de La Plata']
  ]},
  { date: '15/02/2026', matches: [
    ['Gimnasia de La Plata', 'Estudiantes de La Plata'],
    ['Deportivo Riestra', "Newell's Old Boys"], ['Defensa y Justicia', 'Vélez Sarsfield'],
    ['Boca Juniors', 'Platense'], ['Independiente', 'Lanús'],
    ['Talleres', 'Gimnasia de Mendoza'], ['Instituto', 'Central Córdoba'],
    ['Unión', 'San Lorenzo'], ['Rosario Central', 'Barracas Central'],
    ['Tigre', 'Aldosivi'], ['Argentinos Juniors', 'River Plate'],
    ['Banfield', 'Racing Club'], ['Independiente Rivadavia', 'Belgrano'],
    ['Atlético Tucumán', 'Estudiantes de Río Cuarto'], ['Huracán', 'Sarmiento']
  ]},
  { date: '22/02/2026', matches: [
    ['Vélez Sarsfield', 'River Plate'], ['Platense', 'Barracas Central'],
    ['Rosario Central', 'Talleres'], ['Estudiantes de La Plata', 'Sarmiento'],
    ['Defensa y Justicia', 'Belgrano'], ['Argentinos Juniors', 'Lanús'],
    ['Boca Juniors', 'Racing Club'], ['Independiente Rivadavia', 'Independiente'],
    ['Unión', 'Aldosivi'], ['Instituto', 'Atlético Tucumán'],
    ['San Lorenzo', 'Estudiantes de Río Cuarto'], ['Gimnasia de Mendoza', 'Gimnasia de La Plata'],
    ['Central Córdoba', 'Tigre'], ['Deportivo Riestra', 'Huracán'],
    ['Banfield', "Newell's Old Boys"]
  ]},
  { date: '25/02/2026', matches: [
    ['Sarmiento', 'Unión'], ['San Lorenzo', 'Instituto'], ['Central Córdoba', 'Talleres'],
    ['Gimnasia de Mendoza', 'Independiente'], ['Lanús', 'Boca Juniors'],
    ['Platense', 'Defensa y Justicia'], ['Vélez Sarsfield', 'Deportivo Riestra'],
    ["Newell's Old Boys", 'Estudiantes de La Plata'], ['Estudiantes de Río Cuarto', 'Huracán'],
    ['Belgrano', 'Atlético Tucumán'], ['Racing Club', 'Independiente Rivadavia'],
    ['River Plate', 'Banfield'], ['Aldosivi', 'Argentinos Juniors'],
    ['Barracas Central', 'Tigre'], ['Gimnasia de La Plata', 'Rosario Central']
  ]},
  { date: '01/03/2026', matches: [
    ["Newell's Old Boys", 'Rosario Central'], ['Estudiantes de La Plata', 'Vélez Sarsfield'],
    ['Deportivo Riestra', 'Platense'], ['Defensa y Justicia', 'Lanús'],
    ['Boca Juniors', 'Gimnasia de Mendoza'], ['Independiente', 'Central Córdoba'],
    ['Talleres', 'San Lorenzo'], ['Instituto', 'Unión'],
    ['Tigre', 'Gimnasia de La Plata'], ['Argentinos Juniors', 'Barracas Central'],
    ['Banfield', 'Aldosivi'], ['Independiente Rivadavia', 'River Plate'],
    ['Atlético Tucumán', 'Racing Club'], ['Huracán', 'Belgrano'],
    ['Sarmiento', 'Estudiantes de Río Cuarto']
  ]},
  { date: '08/03/2026', matches: [
    ['Estudiantes de Río Cuarto', 'Instituto'], ['Unión', 'Talleres'],
    ['San Lorenzo', 'Independiente'], ['Central Córdoba', 'Boca Juniors'],
    ['Gimnasia de Mendoza', 'Defensa y Justicia'], ['Lanús', 'Deportivo Riestra'],
    ['Platense', 'Estudiantes de La Plata'], ['Vélez Sarsfield', "Newell's Old Boys"],
    ['Belgrano', 'Sarmiento'], ['Racing Club', 'Huracán'],
    ['River Plate', 'Atlético Tucumán'], ['Aldosivi', 'Independiente Rivadavia'],
    ['Barracas Central', 'Banfield'], ['Gimnasia de La Plata', 'Argentinos Juniors'],
    ['Rosario Central', 'Tigre']
  ]},
  { date: '11/03/2026', matches: [
    ['Tigre', 'Vélez Sarsfield'], ["Newell's Old Boys", 'Platense'],
    ['Estudiantes de La Plata', 'Lanús'], ['Deportivo Riestra', 'Gimnasia de Mendoza'],
    ['Defensa y Justicia', 'Central Córdoba'], ['Boca Juniors', 'San Lorenzo'],
    ['Independiente', 'Unión'], ['Talleres', 'Instituto'],
    ['Argentinos Juniors', 'Rosario Central'], ['Banfield', 'Gimnasia de La Plata'],
    ['Independiente Rivadavia', 'Barracas Central'], ['Atlético Tucumán', 'Aldosivi'],
    ['Huracán', 'River Plate'], ['Sarmiento', 'Racing Club'],
    ['Estudiantes de Río Cuarto', 'Belgrano']
  ]},
  { date: '15/03/2026', matches: [
    ['Belgrano', 'Talleres'], ['Instituto', 'Independiente'], ['Unión', 'Boca Juniors'],
    ['San Lorenzo', 'Defensa y Justicia'], ['Central Córdoba', 'Deportivo Riestra'],
    ['Gimnasia de Mendoza', 'Estudiantes de La Plata'], ['Lanús', "Newell's Old Boys"],
    ['Platense', 'Vélez Sarsfield'], ['Racing Club', 'Estudiantes de Río Cuarto'],
    ['River Plate', 'Sarmiento'], ['Aldosivi', 'Huracán'],
    ['Barracas Central', 'Atlético Tucumán'], ['Gimnasia de La Plata', 'Independiente Rivadavia'],
    ['Rosario Central', 'Banfield'], ['Tigre', 'Argentinos Juniors']
  ]},
  { date: '22/03/2026', matches: [
    ['Argentinos Juniors', 'Platense'], ['Vélez Sarsfield', 'Lanús'],
    ["Newell's Old Boys", 'Gimnasia de Mendoza'], ['Estudiantes de La Plata', 'Central Córdoba'],
    ['Deportivo Riestra', 'San Lorenzo'], ['Defensa y Justicia', 'Unión'],
    ['Boca Juniors', 'Instituto'], ['Independiente', 'Talleres'],
    ['Banfield', 'Tigre'], ['Independiente Rivadavia', 'Rosario Central'],
    ['Atlético Tucumán', 'Gimnasia de La Plata'], ['Huracán', 'Barracas Central'],
    ['Sarmiento', 'Aldosivi'], ['Estudiantes de Río Cuarto', 'River Plate'],
    ['Belgrano', 'Racing Club']
  ]},
  { date: '05/04/2026', matches: [
    ['Independiente', 'Racing Club'], ['Talleres', 'Boca Juniors'],
    ['Instituto', 'Defensa y Justicia'], ['Unión', 'Deportivo Riestra'],
    ['San Lorenzo', 'Estudiantes de La Plata'], ['Central Córdoba', "Newell's Old Boys"],
    ['Gimnasia de Mendoza', 'Vélez Sarsfield'], ['Lanús', 'Platense'],
    ['River Plate', 'Belgrano'], ['Aldosivi', 'Estudiantes de Río Cuarto'],
    ['Barracas Central', 'Sarmiento'], ['Gimnasia de La Plata', 'Huracán'],
    ['Rosario Central', 'Atlético Tucumán'], ['Tigre', 'Independiente Rivadavia'],
    ['Argentinos Juniors', 'Banfield']
  ]},
  { date: '12/04/2026', matches: [
    ['Lanús', 'Banfield'], ['Platense', 'Gimnasia de Mendoza'],
    ['Vélez Sarsfield', 'Central Córdoba'], ["Newell's Old Boys", 'San Lorenzo'],
    ['Estudiantes de La Plata', 'Unión'], ['Deportivo Riestra', 'Instituto'],
    ['Defensa y Justicia', 'Talleres'], ['Boca Juniors', 'Independiente'],
    ['Independiente Rivadavia', 'Argentinos Juniors'], ['Atlético Tucumán', 'Tigre'],
    ['Huracán', 'Rosario Central'], ['Sarmiento', 'Gimnasia de La Plata'],
    ['Estudiantes de Río Cuarto', 'Barracas Central'], ['Belgrano', 'Aldosivi'],
    ['Racing Club', 'River Plate']
  ]},
  { date: '19/04/2026', matches: [
    ['River Plate', 'Boca Juniors'], ['Independiente', 'Defensa y Justicia'],
    ['Talleres', 'Deportivo Riestra'], ['Instituto', 'Estudiantes de La Plata'],
    ['Unión', "Newell's Old Boys"], ['San Lorenzo', 'Vélez Sarsfield'],
    ['Central Córdoba', 'Platense'], ['Gimnasia de Mendoza', 'Lanús'],
    ['Aldosivi', 'Racing Club'], ['Barracas Central', 'Belgrano'],
    ['Gimnasia de La Plata', 'Estudiantes de Río Cuarto'], ['Rosario Central', 'Sarmiento'],
    ['Tigre', 'Huracán'], ['Argentinos Juniors', 'Atlético Tucumán'],
    ['Banfield', 'Independiente Rivadavia']
  ]},
  { date: '26/04/2026', matches: [
    ['Independiente Rivadavia', 'Gimnasia de Mendoza'], ['Lanús', 'Central Córdoba'],
    ['Platense', 'San Lorenzo'], ['Vélez Sarsfield', 'Unión'],
    ["Newell's Old Boys", 'Instituto'], ['Estudiantes de La Plata', 'Talleres'],
    ['Deportivo Riestra', 'Independiente'], ['Defensa y Justicia', 'Boca Juniors'],
    ['Atlético Tucumán', 'Banfield'], ['Huracán', 'Argentinos Juniors'],
    ['Sarmiento', 'Tigre'], ['Estudiantes de Río Cuarto', 'Rosario Central'],
    ['Belgrano', 'Gimnasia de La Plata'], ['Racing Club', 'Barracas Central'],
    ['River Plate', 'Aldosivi']
  ]}
]);

// Programación oficial publicada por la LPF para las fechas 1 a 16
// del Torneo Clausura 2026 (fase regular completa).
const PROGRAMACION_CLAUSURA_2026 = Object.freeze({
  'Belgrano|Rosario Central': ['23/07/2026', '19:30'],
  'Sarmiento|Argentinos Juniors': ['23/07/2026', '19:30'],
  'Defensa y Justicia|Aldosivi': ['23/07/2026', '21:45'],
  'Gimnasia de Mendoza|Central Córdoba': ['24/07/2026', '16:45'],
  'Racing Club|Gimnasia de La Plata': ['24/07/2026', '19:00'],
  'Vélez Sarsfield|Instituto': ['24/07/2026', '19:00'],
  'Huracán|Banfield': ['24/07/2026', '21:15'],
  'Platense|Unión': ['24/07/2026', '21:15'],
  'Estudiantes de Río Cuarto|Tigre': ['25/07/2026', '14:45'],
  "Newell's Old Boys|Talleres": ['25/07/2026', '17:00'],
  'River Plate|Barracas Central': ['25/07/2026', '19:15'],
  'Lanús|San Lorenzo': ['25/07/2026', '21:30'],
  'Atlético Tucumán|Independiente Rivadavia': ['26/07/2026', '15:00'],
  'Estudiantes de La Plata|Independiente': ['26/07/2026', '17:15'],
  'Deportivo Riestra|Boca Juniors': ['26/07/2026', '19:30'],

  'San Lorenzo|Gimnasia de Mendoza': ['28/07/2026', '19:00'],
  'Banfield|Sarmiento': ['28/07/2026', '19:00'],
  'Argentinos Juniors|Estudiantes de Río Cuarto': ['28/07/2026', '21:15'],
  'Rosario Central|Racing Club': ['28/07/2026', '21:15'],
  'Barracas Central|Aldosivi': ['29/07/2026', '14:30'],
  'Defensa y Justicia|Deportivo Riestra': ['29/07/2026', '17:00'],
  'Gimnasia de La Plata|River Plate': ['29/07/2026', '19:15'],
  'Instituto|Platense': ['29/07/2026', '21:30'],
  'Independiente Rivadavia|Huracán': ['30/07/2026', '19:00'],
  'Talleres|Vélez Sarsfield': ['30/07/2026', '19:00'],
  "Independiente|Newell's Old Boys": ['30/07/2026', '21:15'],
  'Central Córdoba|Atlético Tucumán': ['30/07/2026', '21:15'],
  'Boca Juniors|Estudiantes de La Plata': ['05/08/2026', '19:00'],
  'Tigre|Belgrano': ['05/08/2026', '21:15'],
  'Unión|Lanús': ['06/08/2026', '19:00'],

  'Gimnasia de Mendoza|Unión': ['01/08/2026', '15:30'],
  'Estudiantes de Río Cuarto|Banfield': ['01/08/2026', '15:30'],
  'Belgrano|Argentinos Juniors': ['01/08/2026', '18:00'],
  'Estudiantes de La Plata|Defensa y Justicia': ['01/08/2026', '18:00'],
  'Racing Club|Tigre': ['01/08/2026', '20:30'],
  'Deportivo Riestra|Barracas Central': ['02/08/2026', '14:30'],
  'Aldosivi|Gimnasia de La Plata': ['02/08/2026', '14:30'],
  "Newell's Old Boys|Boca Juniors": ['02/08/2026', '17:00'],
  'River Plate|Rosario Central': ['02/08/2026', '19:15'],
  'Lanús|Instituto': ['02/08/2026', '21:30'],
  'Sarmiento|Independiente Rivadavia': ['03/08/2026', '16:45'],
  'Platense|Talleres': ['03/08/2026', '19:00'],
  'Vélez Sarsfield|Independiente': ['03/08/2026', '19:00'],
  'Central Córdoba|San Lorenzo': ['03/08/2026', '21:15'],
  'Huracán|Atlético Tucumán': ['03/08/2026', '21:15'],

  'Rosario Central|Aldosivi': ['07/08/2026', '19:30'],
  'Independiente Rivadavia|Estudiantes de Río Cuarto': ['07/08/2026', '21:45'],
  'Deportivo Riestra|Estudiantes de La Plata': ['08/08/2026', '14:45'],
  'Atlético Tucumán|Sarmiento': ['08/08/2026', '14:45'],
  'Tigre|River Plate': ['08/08/2026', '17:00'],
  'Boca Juniors|Vélez Sarsfield': ['08/08/2026', '19:15'],
  'Independiente|Platense': ['08/08/2026', '21:30'],
  'Instituto|Gimnasia de Mendoza': ['08/08/2026', '21:30'],
  'San Lorenzo|Huracán': ['09/08/2026', '15:00'],
  "Defensa y Justicia|Newell's Old Boys": ['09/08/2026', '17:45'],
  'Gimnasia de La Plata|Barracas Central': ['09/08/2026', '17:45'],
  'Argentinos Juniors|Racing Club': ['09/08/2026', '20:15'],
  'Banfield|Belgrano': ['10/08/2026', '19:00'],
  'Unión|Central Córdoba': ['10/08/2026', '21:15'],
  'Talleres|Lanús': ['11/08/2026', '21:00'],

  'Racing Club|Banfield': ['14/08/2026', '20:30'],
  'Aldosivi|Tigre': ['15/08/2026', '14:30'],
  'San Lorenzo|Unión': ['15/08/2026', '14:30'],
  'Estudiantes de La Plata|Gimnasia de La Plata': ['15/08/2026', '16:45'],
  "Newell's Old Boys|Deportivo Riestra": ['15/08/2026', '19:00'],
  'Belgrano|Independiente Rivadavia': ['15/08/2026', '19:00'],
  'Platense|Boca Juniors': ['15/08/2026', '21:15'],
  'Sarmiento|Huracán': ['16/08/2026', '15:00'],
  'River Plate|Argentinos Juniors': ['16/08/2026', '18:00'],
  'Barracas Central|Rosario Central': ['16/08/2026', '20:15'],
  'Central Córdoba|Instituto': ['16/08/2026', '20:15'],
  'Estudiantes de Río Cuarto|Atlético Tucumán': ['17/08/2026', '14:45'],
  'Lanús|Independiente': ['17/08/2026', '17:00'],
  'Vélez Sarsfield|Defensa y Justicia': ['17/08/2026', '19:15'],
  'Gimnasia de Mendoza|Talleres': ['17/08/2026', '21:30'],

  'Aldosivi|Unión': ['21/08/2026', '14:30'],
  'Estudiantes de Río Cuarto|San Lorenzo': ['21/08/2026', '20:00'],
  'Gimnasia de La Plata|Gimnasia de Mendoza': ['22/08/2026', '16:00'],
  'Atlético Tucumán|Instituto': ['22/08/2026', '16:00'],
  'Independiente|Independiente Rivadavia': ['22/08/2026', '18:30'],
  "Newell's Old Boys|Banfield": ['22/08/2026', '21:00'],
  'Huracán|Deportivo Riestra': ['22/08/2026', '21:00'],
  'Sarmiento|Estudiantes de La Plata': ['23/08/2026', '14:45'],
  'Barracas Central|Platense': ['23/08/2026', '14:45'],
  'Belgrano|Defensa y Justicia': ['23/08/2026', '17:00'],
  'River Plate|Vélez Sarsfield': ['23/08/2026', '19:15'],
  'Racing Club|Boca Juniors': ['23/08/2026', '21:30'],
  'Tigre|Central Córdoba': ['24/08/2026', '19:00'],
  'Lanús|Argentinos Juniors': ['24/08/2026', '21:15'],
  'Talleres|Rosario Central': ['24/08/2026', '21:15'],

  'Unión|Sarmiento': ['28/08/2026', '19:00'],
  'Boca Juniors|Lanús': ['28/08/2026', '21:30'],
  'Deportivo Riestra|Vélez Sarsfield': ['29/08/2026', '14:45'],
  'Rosario Central|Gimnasia de La Plata': ['29/08/2026', '17:00'],
  'Huracán|Estudiantes de Río Cuarto': ['29/08/2026', '19:00'],
  'Talleres|Central Córdoba': ['29/08/2026', '21:30'],
  'Atlético Tucumán|Belgrano': ['29/08/2026', '21:30'],
  'Banfield|River Plate': ['30/08/2026', '15:00'],
  'Argentinos Juniors|Aldosivi': ['30/08/2026', '17:00'],
  'Independiente|Gimnasia de Mendoza': ['30/08/2026', '19:15'],
  'Independiente Rivadavia|Racing Club': ['30/08/2026', '21:30'],
  'Defensa y Justicia|Platense': ['31/08/2026', '19:00'],
  "Estudiantes de La Plata|Newell's Old Boys": ['31/08/2026', '19:00'],
  'Tigre|Barracas Central': ['31/08/2026', '21:15'],
  'Instituto|San Lorenzo': ['31/08/2026', '21:15'],

  'Estudiantes de Río Cuarto|Sarmiento': ['04/09/2026', '16:45'],
  'Belgrano|Huracán': ['04/09/2026', '19:00'],
  'Platense|Deportivo Riestra': ['04/09/2026', '19:00'],
  'Aldosivi|Banfield': ['05/09/2026', '13:30'],
  'Gimnasia de La Plata|Tigre': ['05/09/2026', '14:30'],
  'Gimnasia de Mendoza|Boca Juniors': ['05/09/2026', '16:30'],
  'San Lorenzo|Talleres': ['05/09/2026', '19:00'],
  'Vélez Sarsfield|Estudiantes de La Plata': ['05/09/2026', '21:15'],
  "Rosario Central|Newell's Old Boys": ['06/09/2026', '14:45'],
  'Lanús|Defensa y Justicia': ['06/09/2026', '17:00'],
  'Central Córdoba|Independiente': ['06/09/2026', '17:00'],
  'River Plate|Independiente Rivadavia': ['06/09/2026', '19:15'],
  'Racing Club|Atlético Tucumán': ['06/09/2026', '21:30'],
  'Barracas Central|Argentinos Juniors': ['07/09/2026', '19:00'],
  'Unión|Instituto': ['07/09/2026', '21:15'],

  "Newell's Old Boys|Vélez Sarsfield": ['11/09/2026', '17:00'],
  'Defensa y Justicia|Gimnasia de Mendoza': ['11/09/2026', '19:15'],
  'Boca Juniors|Central Córdoba': ['11/09/2026', '21:30'],
  'Independiente Rivadavia|Aldosivi': ['12/09/2026', '14:45'],
  'Estudiantes de La Plata|Platense': ['12/09/2026', '14:45'],
  'Atlético Tucumán|River Plate': ['12/09/2026', '17:30'],
  'Talleres|Unión': ['12/09/2026', '20:00'],
  'Sarmiento|Belgrano': ['13/09/2026', '14:45'],
  'Tigre|Rosario Central': ['13/09/2026', '14:45'],
  'Argentinos Juniors|Gimnasia de La Plata': ['13/09/2026', '17:00'],
  'Independiente|San Lorenzo': ['13/09/2026', '19:15'],
  'Huracán|Racing Club': ['13/09/2026', '21:30'],
  'Deportivo Riestra|Lanús': ['14/09/2026', '19:00'],
  'Banfield|Barracas Central': ['14/09/2026', '19:00'],
  'Instituto|Estudiantes de Río Cuarto': ['14/09/2026', '21:15'],

  'Central Córdoba|Defensa y Justicia': ['18/09/2026', '18:00'],
  'Racing Club|Sarmiento': ['18/09/2026', '21:15'],
  'Gimnasia de La Plata|Banfield': ['19/09/2026', '14:30'],
  'Gimnasia de Mendoza|Deportivo Riestra': ['19/09/2026', '14:30'],
  'Unión|Independiente': ['19/09/2026', '16:45'],
  'River Plate|Huracán': ['19/09/2026', '19:00'],
  'Instituto|Talleres': ['19/09/2026', '21:15'],
  'San Lorenzo|Boca Juniors': ['20/09/2026', '14:45'],
  'Rosario Central|Argentinos Juniors': ['20/09/2026', '17:00'],
  "Platense|Newell's Old Boys": ['20/09/2026', '17:00'],
  'Belgrano|Estudiantes de Río Cuarto': ['20/09/2026', '19:15'],
  'Vélez Sarsfield|Tigre': ['20/09/2026', '21:30'],
  'Aldosivi|Atlético Tucumán': ['21/09/2026', '14:30'],
  'Barracas Central|Independiente Rivadavia': ['21/09/2026', '19:00'],
  'Lanús|Estudiantes de La Plata': ['21/09/2026', '21:15'],

  'Independiente|Instituto': ['02/10/2026', '19:15'],
  'Boca Juniors|Unión': ['02/10/2026', '21:30'],
  'Independiente Rivadavia|Gimnasia de La Plata': ['02/10/2026', '21:30'],
  'Defensa y Justicia|San Lorenzo': ['03/10/2026', '14:45'],
  'Atlético Tucumán|Barracas Central': ['03/10/2026', '17:00'],
  "Newell's Old Boys|Lanús": ['03/10/2026', '17:00'],
  'Huracán|Aldosivi': ['04/10/2026', '14:45'],
  'Talleres|Belgrano': ['04/10/2026', '17:00'],
  'Argentinos Juniors|Tigre': ['04/10/2026', '19:15'],
  'Estudiantes de Río Cuarto|Racing Club': ['04/10/2026', '21:30'],
  'Deportivo Riestra|Central Córdoba': ['05/10/2026', '16:45'],
  'Estudiantes de La Plata|Gimnasia de Mendoza': ['05/10/2026', '19:00'],
  'Vélez Sarsfield|Platense': ['05/10/2026', '19:00'],
  'Banfield|Rosario Central': ['05/10/2026', '21:15'],
  'Sarmiento|River Plate': ['14/10/2026', '19:00'],

  'Aldosivi|Sarmiento': ['09/10/2026', '14:30'],
  'Gimnasia de La Plata|Atlético Tucumán': ['09/10/2026', '18:00'],
  'Instituto|Boca Juniors': ['09/10/2026', '19:30'],
  'Unión|Defensa y Justicia': ['09/10/2026', '21:45'],
  'Barracas Central|Huracán': ['10/10/2026', '15:45'],
  'Central Córdoba|Estudiantes de La Plata': ['10/10/2026', '17:00'],
  'Tigre|Banfield': ['10/10/2026', '19:15'],
  'River Plate|Estudiantes de Río Cuarto': ['10/10/2026', '21:30'],
  'San Lorenzo|Deportivo Riestra': ['11/10/2026', '14:45'],
  'Platense|Argentinos Juniors': ['11/10/2026', '17:00'],
  'Rosario Central|Independiente Rivadavia': ['11/10/2026', '17:00'],
  'Racing Club|Belgrano': ['11/10/2026', '19:15'],
  'Talleres|Independiente': ['11/10/2026', '21:30'],
  'Lanús|Vélez Sarsfield': ['12/10/2026', '16:00'],
  "Gimnasia de Mendoza|Newell's Old Boys": ['12/10/2026', '18:30'],

  'Huracán|Gimnasia de La Plata': ['15/10/2026', '20:00'],
  'Defensa y Justicia|Instituto': ['16/10/2026', '19:00'],
  'Boca Juniors|Talleres': ['16/10/2026', '21:30'],
  'Banfield|Argentinos Juniors': ['17/10/2026', '15:00'],
  'Independiente Rivadavia|Tigre': ['17/10/2026', '17:30'],
  'Platense|Lanús': ['17/10/2026', '17:30'],
  'Atlético Tucumán|Rosario Central': ['17/10/2026', '20:00'],
  'Vélez Sarsfield|Gimnasia de Mendoza': ['17/10/2026', '20:00'],
  'Racing Club|Independiente': ['18/10/2026', '14:45'],
  'Estudiantes de Río Cuarto|Aldosivi': ['18/10/2026', '18:00'],
  'Estudiantes de La Plata|San Lorenzo': ['18/10/2026', '18:00'],
  'Belgrano|River Plate': ['18/10/2026', '20:15'],
  'Sarmiento|Barracas Central': ['19/10/2026', '19:00'],
  "Newell's Old Boys|Central Córdoba": ['19/10/2026', '19:00'],
  'Deportivo Riestra|Unión': ['19/10/2026', '21:15'],

  'Gimnasia de La Plata|Sarmiento': ['23/10/2026', '17:00'],
  'Gimnasia de Mendoza|Platense': ['23/10/2026', '18:30'],
  'Tigre|Atlético Tucumán': ['23/10/2026', '21:15'],
  'Banfield|Lanús': ['24/10/2026', '14:45'],
  'Talleres|Defensa y Justicia': ['24/10/2026', '17:00'],
  "San Lorenzo|Newell's Old Boys": ['24/10/2026', '19:15'],
  'Rosario Central|Huracán': ['24/10/2026', '21:30'],
  'Aldosivi|Belgrano': ['25/10/2026', '14:45'],
  'Independiente|Boca Juniors': ['25/10/2026', '17:00'],
  'River Plate|Racing Club': ['25/10/2026', '19:15'],
  'Central Córdoba|Vélez Sarsfield': ['25/10/2026', '21:30'],
  'Barracas Central|Estudiantes de Río Cuarto': ['25/10/2026', '21:30'],
  'Unión|Estudiantes de La Plata': ['26/10/2026', '19:00'],
  'Instituto|Deportivo Riestra': ['26/10/2026', '21:15'],
  'Argentinos Juniors|Independiente Rivadavia': ['27/10/2026', '19:00'],

  'Estudiantes de Río Cuarto|Gimnasia de La Plata': ['30/10/2026', '19:00'],
  'Huracán|Tigre': ['30/10/2026', '19:00'],
  'Sarmiento|Rosario Central': ['30/10/2026', '21:15'],
  'Racing Club|Aldosivi': ['30/10/2026', '21:15'],
  'Defensa y Justicia|Independiente': ['02/11/2026', '19:00'],
  'Deportivo Riestra|Talleres': ['31/10/2026', '17:00'],
  'Vélez Sarsfield|San Lorenzo': ['31/10/2026', '19:15'],
  'Estudiantes de La Plata|Instituto': ['31/10/2026', '21:30'],
  'Boca Juniors|River Plate': ['01/11/2026', '15:00'],
  "Newell's Old Boys|Unión": ['01/11/2026', '18:30'],
  'Belgrano|Barracas Central': ['01/11/2026', '18:30'],
  'Lanús|Gimnasia de Mendoza': ['01/11/2026', '20:45'],
  'Platense|Central Córdoba': ['02/11/2026', '19:00'],
  'Atlético Tucumán|Argentinos Juniors': ['02/11/2026', '21:15'],
  'Independiente Rivadavia|Banfield': ['02/11/2026', '21:15'],

  'Aldosivi|River Plate': ['05/11/2026', '15:00'],
  'Gimnasia de La Plata|Belgrano': ['05/11/2026', '19:15'],
  'Barracas Central|Racing Club': ['06/11/2026', '15:00'],
  'San Lorenzo|Platense': ['06/11/2026', '19:00'],
  'Independiente|Deportivo Riestra': ['06/11/2026', '19:00'],
  'Unión|Vélez Sarsfield': ['06/11/2026', '19:00'],
  'Tigre|Sarmiento': ['06/11/2026', '22:00'],
  'Banfield|Atlético Tucumán': ['06/11/2026', '22:00'],
  'Gimnasia de Mendoza|Independiente Rivadavia': ['07/11/2026', '15:00'],
  'Talleres|Estudiantes de La Plata': ['07/11/2026', '15:00'],
  'Argentinos Juniors|Huracán': ['07/11/2026', '17:30'],
  'Rosario Central|Estudiantes de Río Cuarto': ['07/11/2026', '17:30'],
  'Boca Juniors|Defensa y Justicia': ['07/11/2026', '17:30'],
  'Central Córdoba|Lanús': ['08/11/2026', '17:00'],
  "Instituto|Newell's Old Boys": ['08/11/2026', '19:30']
});

const FIXTURE_CLAUSURA_2026 = Object.freeze(
  FIXTURE_APERTURA_2026.map(round => Object.freeze({
    date: '',
    matches: Object.freeze(round.matches.map(([home, away]) => Object.freeze([away, home])))
  }))
);

// Cruces y programación oficial de Octavos de Final del Clausura 2026,
// confirmados por la Liga Profesional. Se usan tal cual (en vez de recalcular
// desde la tabla) porque el desempate de la app no coincide con el que aplicó
// la Liga en los empates de puntos de Zona A (Independiente/Newell's) y
// Zona B (River Plate/Barracas Central).
const OCTAVOS_CLAUSURA_2026 = Object.freeze([
  { home: 'Instituto', away: 'Huracán', date: '22/11/2026', time: '22:00' },
  { home: 'Rosario Central', away: 'Gimnasia de Mendoza', date: '22/11/2026', time: '16:00' },
  { home: 'Boca Juniors', away: 'Independiente Rivadavia', date: '25/11/2026', time: '21:00' },
  { home: 'Argentinos Juniors', away: 'Independiente', date: '21/11/2026', time: '17:00' },
  { home: 'Vélez Sarsfield', away: 'Belgrano', date: '20/11/2026', time: '20:00' },
  { home: 'Gimnasia de La Plata', away: "Newell's Old Boys", date: '23/11/2026', time: '17:00' },
  { home: 'Defensa y Justicia', away: 'Barracas Central', date: '21/11/2026', time: '15:00' },
  { home: 'River Plate', away: 'Lanús', date: '22/11/2026', time: '19:00' }
]);

// Cruces y programación oficial de Cuartos de Final del Clausura 2026, confirmados
// por la Liga Profesional (incluye el cambio de horario de Boca-Gimnasia y
// Rosario Central-Barracas anunciado el 26/11). Se usan igual que en Octavos: el
// cuadro de la app empareja ganadores en el orden en que quedaron en Octavos
// (ganador 1 vs ganador 2, ganador 3 vs ganador 4...), que no es el cruce real que
// aplica la Liga (ej.: River terminó enfrentando a Instituto, no al ganador de
// Rosario Central-Gimnasia de Mendoza).
const CUARTOS_CLAUSURA_2026 = Object.freeze([
  { home: 'Instituto', away: 'River Plate', date: '28/11/2026', time: '22:00' },
  { home: 'Vélez Sarsfield', away: 'Independiente', date: '28/11/2026', time: '20:00' },
  { home: 'Rosario Central', away: 'Barracas Central', date: '29/11/2026', time: '17:00' },
  { home: 'Boca Juniors', away: 'Gimnasia de La Plata', date: '29/11/2026', time: '20:30' }
]);

// Programación oficial de Semifinales del Clausura 2026, confirmada por la Liga
// Profesional el 01/12. A diferencia de Octavos y Cuartos, el cruce que arma la
// app (ganador 1 vs ganador 2) coincidió esta vez con el cruce real, así que solo
// hace falta la fecha/hora oficial.
const SEMIFINALES_CLAUSURA_2026 = Object.freeze([
  { home: 'River Plate', away: 'Independiente', date: '06/12/2026', time: '19:00' },
  { home: 'Rosario Central', away: 'Boca Juniors', date: '06/12/2026', time: '22:00' }
]);

// Programación oficial de la Final del Clausura 2026, confirmada por la Liga
// Profesional tras las semifinales del 06/12 (River 6-1 Independiente, Rosario
// Central 2-0 Boca). El cruce coincide con el que arma la app (ganador semi 1
// vs ganador semi 2), así que solo hace falta la fecha/hora/sede oficial.
const FINAL_CLAUSURA_2026 = Object.freeze([
  { home: 'River Plate', away: 'Rosario Central', date: '12/12/2026', time: '19:00' }
]);

function buildKickoffFromDateAndTime(dateText, timeText) {
  const [day, month, year] = String(dateText || '').split('/').map(Number);
  const time = String(timeText || '').trim();
  const match = time.match(/^([01]\d|2[0-3]):([0-5]\d)$/);
  if (!day || !month || !year || !match) return '';
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T${match[1]}:${match[2]}:00-03:00`;
}

function getTeamZone(team) {
  if (ZONAS_LIGA_AFA.A.includes(team)) return 'A';
  if (ZONAS_LIGA_AFA.B.includes(team)) return 'B';
  return '';
}

function buildDefaultMatches() {
  let matchId = 1;
  return FIXTURE_CLAUSURA_2026.flatMap((round, roundIndex) =>
    round.matches.map(([home, away]) => {
      const homeZone = getTeamZone(home);
      const awayZone = getTeamZone(away);
      const phase = homeZone === awayZone ? `Zona ${homeZone}` : 'Interzonal';
      const [date = '', time = ''] = PROGRAMACION_CLAUSURA_2026[`${home}|${away}`] || [];
      return {
        id: matchId++,
        date,
        time,
        timeConfirmed: Boolean(date && time),
        group: `Fecha ${roundIndex + 1} - ${phase}`,
        home,
        away,
        homeGoals: '',
        awayGoals: '',
        kickoff: buildKickoffFromDateAndTime(date, time)
      };
    })
  );
}

window.ZONAS_LIGA_AFA = ZONAS_LIGA_AFA;
window.EQUIPOS_LIGA_AFA = EQUIPOS_LIGA_AFA;
window.FIXTURE_APERTURA_2026 = FIXTURE_APERTURA_2026;
window.FIXTURE_CLAUSURA_2026 = FIXTURE_CLAUSURA_2026;
window.PROGRAMACION_CLAUSURA_2026 = PROGRAMACION_CLAUSURA_2026;
window.OCTAVOS_CLAUSURA_2026 = OCTAVOS_CLAUSURA_2026;
window.CUARTOS_CLAUSURA_2026 = CUARTOS_CLAUSURA_2026;
window.SEMIFINALES_CLAUSURA_2026 = SEMIFINALES_CLAUSURA_2026;
window.FINAL_CLAUSURA_2026 = FINAL_CLAUSURA_2026;
window.buildDefaultMatches = buildDefaultMatches;
