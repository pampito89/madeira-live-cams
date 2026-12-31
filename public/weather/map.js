const $ = (q) => document.querySelector(q),
  map = $('#map'),
  ctx = map.getContext('2d'),
  flow = $('#flow'),
  ink = flow.getContext('2d'),
  slider = $('#hour');
if (!window.frameElement?.dataset.config) {
  location.replace('/');
  throw new Error('Embed only');
}
const { locale, copy, points } = JSON.parse(window.frameElement.dataset.config);
document.documentElement.lang = locale;
document.title = copy.title;
$('#now').textContent = copy.controls[0];
['home', 'minus', 'plus', 'play', 'hour'].forEach((id, i) => {
  const el = $('#' + id);
  el.title = copy.controls[i + 1];
  el.setAttribute('aria-label', el.title);
});
const speedUnit = locale === 'uk' ? ' км/год' : ' km/h';
const windLabel = {
  uk: 'Вітер на висоті 10 м', en: 'Wind at 10 m above ground', de: 'Wind in 10 m Höhe',
  pt: 'Vento a 10 m de altura', fr: 'Vent à 10 m du sol', es: 'Viento a 10 m del suelo',
  pl: 'Wiatr na wysokości 10 m',
}[locale];
const rainUnit = locale === 'uk' ? ' мм' : ' mm';
const horizon = Number(slider.max);
const dayLabel = new Intl.DateTimeFormat(locale, {
  timeZone: 'Atlantic/Madeira', month: '2-digit', day: '2-digit',
});
const fmt = new Intl.DateTimeFormat(locale, {
  hourCycle: 'h23',
  timeZone: 'Atlantic/Madeira',
  day: '2-digit',
  month: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
});

const land = new Image(),
  coast = document.createElement('canvas'),
  raster = document.createElement('canvas'),
  rc = raster.getContext('2d');
const nx = (raster.width = 321),
  ny = (raster.height = 321),
  dim = nx * ny,
  U = new Float32Array(dim),
  V = new Float32Array(dim),
  Z = new Float32Array(dim);
const layers = copy.layers,
  keys = ['cloud_cover_low', 'cloud_cover_mid', 'cloud_cover_high', 'wind_speed_10m', 'rain'];
const svg = [
  '<path d="M2 7H17Q21 7 20 4Q19 1 16 3M1 12H23M4 17H16Q21 17 19 21Q17 23 15 21"/>',
  '<path d="M5 14Q-1 10 5 7Q8 -1 16 6Q24 5 22 13H5M7 17L5 21M13 17L11 21M19 17L17 21"/>',
];
let mode = 3,
  data = null,
  offline = true,
  k = 0,
  W,
  H,
  S,
  ox,
  oy,
  zoom = 1,
  dx = 0,
  dy = 0,
  spot = null,
  timer,
  particles = [];
const dirs = copy.direction.split(' ');
const xy = points.map((p) => [(p[2] + 16.921) * 93.5, (32.75 - p[1]) * 111]);
const labelOffset = { 5: 10, 8: -12 };
const labels = [
  0,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  [-17.104, 32.68, 'Ponta do Sol'],
  [-16.97, 32.65, 'Câmara de Lobos'],
  [-16.78, 32.688, 'Santa Cruz'],
  [-17.24, 32.81, 'Ponta do Pargo'],
  [-16.735, 32.74, 'Caniçal'],
  [-16.91, 32.677, 'Monte'],
  [-17.11, 32.82, 'Seixal'],
  [-17.06, 32.756, 'Bica da Cana'],
].map((i) => {
  const el = document.createElement('span');
  $('#names').append(el);
  return Number.isInteger(i)
    ? [...xy[i], points[i][0], el, labelOffset[i] || 0]
    : [(i[0] + 16.921) * 93.5, (32.75 - i[1]) * 111, i[2], el, 0];
});
layers.forEach((name, i) => {
  const b = document.createElement('button');
  b.innerHTML =
    name +
    '<svg viewBox="0 0 25 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">' +
    (i < 3
      ? '<path transform="translate(0 ' +
        (8 - i * 4) +
        ')" d="M5 13Q-1 9 5 6Q9 -1 16 5Q24 4 22 13Z"/><path opacity=".6" d="M2 23H23"/>'
      : svg[i - 3]) +
    '</svg>';
  b.onclick = () => {
    mode = i;
    draw();
  };
  $('nav').append(b);
});
const weights = [],
  ids = [];
for (let j = 0; j < dim; j++) {
  const x = (j % nx) * 0.5 - 80,
    y = Math.floor(j / nx) * 0.5 - 80;
  let sum = 0;
  for (let i = 0; i < xy.length; i++) {
    const d = (x - xy[i][0]) ** 2 + (y - xy[i][1]) ** 2;
    if (d > 900) continue;
    const w = (1 - d / 900) ** 2 / (1 + d) ** 1.25;
    weights.push(w);
    ids.push(i);
    sum += w;
  }
  for (let l = weights.length - 1; l >= 0 && ids[l] !== -1; l--) weights[l] /= sum;
  ids.push(-1);
  weights.push(0);
}
// Exact Windy (ECMWF 9 km) legend gradients and tick labels for all five layers.
const layerLegends = [
  // Low clouds (lclouds): olive-tan clear -> slate/steel blue -> light grey overcast
  'linear-gradient(90deg,#9d8f57,#8e835d,#858277,#838588,#848c93,#86919c,#8796a5,#899db2,#bcbcbc)',
  // Mid clouds (mclouds): olive-tan clear -> sage/mint green -> light grey overcast
  'linear-gradient(90deg,#9d8f57,#928b5e,#98b487,#9cbe9c,#9aba9a,#98b698,#96b396,#93ad93,#bcbcbc)',
  // High clouds (hclouds): olive-tan clear -> teal/cyan-grey -> light grey overcast
  'linear-gradient(90deg,#9d8f57,#8f875a,#759e89,#809f9f,#83a2a2,#86a4a4,#88a6a6,#8ca9a9,#bcbcbc)',
  // Wind (wind): indigo -> steel blue -> teal -> green -> olive-gold -> crimson -> purple -> slate-cyan
  'linear-gradient(90deg,#6271b8,#3d6ea3,#4a94aa,#4a9294,#4d8e7c,#4ca44c,#67a436,#a28740,#a26d5c,#8d3f5c,#974b91,#5f64a0,#5b88a1)',
  // Rain (3h): steel-blue -> teal -> green -> yellow -> red -> magenta
  'linear-gradient(90deg,#3b7ca2,#3b7ca2,#3b7ca2,#3b7ca2,#3b7ea2,#3b80a2,#3a85a2,#3a89a2,#3a9aa2,#32a66e,#4ba439,#81a23b,#a2a23b,#a23b3b,#ab366b,#a43a9a,#a43a9a)',
];
const layerTicks = [
  [0, 25, 50, 70, 100],
  [0, 25, 50, 70, 100],
  [0, 25, 50, 70, 100],
  [0, 10, 20, 35, 55, 70, 100],
  [0, 1.5, 2, 3, 7, 10, 20, 30],
];
const ramps = [
  // Mode 0: Windy Low clouds (0–100%)
  [
    [0, '9d8f57'],
    [12, '8e835d'],
    [25, '858277'],
    [38, '838588'],
    [50, '848c93'],
    [60, '86919c'],
    [70, '8796a5'],
    [85, '899db2'],
    [100, 'bcbcbc'],
  ],
  // Mode 1: Windy Medium clouds (0–100%)
  [
    [0, '9d8f57'],
    [12, '928b5e'],
    [25, '98b487'],
    [38, '9cbe9c'],
    [50, '9aba9a'],
    [60, '98b698'],
    [70, '96b396'],
    [85, '93ad93'],
    [100, 'bcbcbc'],
  ],
  // Mode 2: Windy High clouds (0–100%)
  [
    [0, '9d8f57'],
    [12, '8f875a'],
    [25, '759e89'],
    [38, '809f9f'],
    [50, '83a2a2'],
    [60, '86a4a4'],
    [70, '88a6a6'],
    [85, '8ca9a9'],
    [100, 'bcbcbc'],
  ],
  // Mode 3: Windy Wind speed (km/h)
  [
    [0, '6271b8'],
    [10, '3d6ea3'],
    [15, '4a94aa'],
    [20, '4a9294'],
    [27, '4d8e7c'],
    [35, '4ca44c'],
    [45, '67a436'],
    [55, 'a28740'],
    [63, 'a26d5c'],
    [70, '8d3f5c'],
    [80, '974b91'],
    [90, '5f64a0'],
    [100, '5b88a1'],
  ],
  // Mode 4: Windy Rain (3h) RGBA palette: dry (<0.05 mm) is transparent, fading into steel-blue -> teal -> green -> yellow -> red -> magenta.
  [
    [0, '3b7ca2', 0],
    [0.05, '3b7ca2', 0],
    [0.2, '3b7ca2', 68],
    [0.7, '3b7ca2', 128],
    [1.5, '3b7ca2', 168],
    [2, '3b7ea2', 182],
    [3, '3a85a2', 194],
    [5, '3a9aa2', 206],
    [7, '32a66e', 214],
    [10, '4ba439', 222],
    [15, '81a23b', 228],
    [20, 'a2a23b', 232],
    [25, 'a23b3b', 236],
    [30, 'ab366b', 240],
    [40, 'a43a9a', 244],
  ],
];
// Windy displays 3-hour accumulated precipitation ending at hour k.
function rain3h(hourly, index) {
  const rain = hourly.rain;
  const start = index >= 2 ? index - 2 : 0;
  const end = Math.min(rain.length - 1, start + 2);
  let total = 0;
  let count = 0;
  for (let i = start; i <= end; i++) {
    const v = rain[i];
    if (Number.isFinite(v)) {
      total += v;
      count++;
    }
  }
  return count ? total : NaN;
}
function color(r, v) {
  let j = 1;
  while (j < r.length - 1 && r[j][0] < v) j++;
  const [a, c, a0 = 255] = r[j - 1],
    [b, d, a1 = 255] = r[j],
    f = Math.max(0, Math.min(1, (v - a) / (b - a)));
  return [
    parseInt(c.slice(0, 2), 16) * (1 - f) + parseInt(d.slice(0, 2), 16) * f,
    parseInt(c.slice(2, 4), 16) * (1 - f) + parseInt(d.slice(2, 4), 16) * f,
    parseInt(c.slice(4, 6), 16) * (1 - f) + parseInt(d.slice(4, 6), 16) * f,
    a0 * (1 - f) + a1 * f,
  ];
}
function sample(arr, x, y) {
  x = (x + 80) * 2;
  y = (y + 80) * 2;
  if (x < 0 || y < 0 || x >= nx - 1 || y >= ny - 1) return NaN;
  const j = Math.floor(y) * nx + Math.floor(x),
    u = x % 1,
    v = y % 1;
  return (arr[j] * (1 - u) + arr[j + 1] * u) * (1 - v) + (arr[j + nx] * (1 - u) + arr[j + nx + 1] * u) * v;
}
function draw() {
  if (!data) return;
  const times = data[0].hourly.time;
  const elapsed = Math.floor((Date.now() - Date.parse(times[0] + 'Z')) / 3600000);
  const base = Math.max(0, Math.min(times.length - 1, elapsed));
  const hours = Math.min(horizon, times.length - 1 - base);
  slider.max = String(hours);
  k = base + Number(slider.value);
  const date = fmt.format(new Date(times[k] + 'Z'));
  slider.setAttribute('aria-valuetext', date);
  $('#stamp').innerHTML = date + '<small>Madeira</small>';
  const intervals = Math.ceil(hours / 24);
  $('#ticks').innerHTML = Array.from({ length: intervals + 1 }, (_, i) => {
    const index = base + Math.round(i * hours / (intervals || 1));
    return '<span>' + dayLabel.format(new Date(times[index] + 'Z')) + '</span>';
  }).join('');
  $('#status').textContent = offline ? copy.error : copy.forecast + ' · ECMWF 9 km · Open-Meteo';
  document.querySelectorAll('nav button').forEach((el, i) => {
    el.classList.toggle('active', mode === i);
    el.setAttribute('aria-pressed', mode === i);
  });
  const ramp = ramps[mode];
  $('#bar').style.background = layerLegends[mode];
  $('#scale').innerHTML = layerTicks[mode].map((tick) => '<span>' + tick + '</span>').join('');
  $('#unit').textContent =
    (mode === 3 ? windLabel : layers[mode]) +
    ' · ' +
    (mode < 3
      ? (locale === 'en' ? ['0–2', '2–6.5', '≥6.5'] : ['0–2', '2–6,5', '≥6,5'])[mode] + (locale === 'uk' ? ' км' : ' km') + ' · %'
      : mode === 3
        ? speedUnit.trim()
        : rainUnit.trim() + (locale === 'uk' ? ' / 3 год' : ' / 3h'));
  const rows = data.map(({ hourly: h }) => {
    const a = (h.wind_direction_10m[k] * Math.PI) / 180,
      s = h.wind_speed_10m[k];
    return [-s * Math.sin(a), s * Math.cos(a), mode === 4 ? rain3h(h, k) : h[keys[mode]][k]];
  });
  const pic = rc.createImageData(nx, ny);
  let ptr = 0;
  for (let j = 0; j < dim; j++) {
    let u = 0,
      v = 0,
      z = 0,
      sum = 0;
    while (ids[ptr] !== -1) {
      const row = rows[ids[ptr]],
        w = weights[ptr++];
      u += row[0] * w;
      v += row[1] * w;
      if (Number.isFinite(row[2])) {
        z += row[2] * w;
        sum += w;
      }
    }
    ptr++;
    U[j] = u;
    V[j] = v;
    Z[j] = mode === 3 ? Math.hypot(u, v) : sum ? z / sum : NaN;
    if (Number.isFinite(Z[j])) {
      pic.data.set(color(ramp, Z[j]), j * 4);
    } else {
      pic.data[j * 4 + 3] = 0;
    }
  }
  rc.putImageData(pic, 0, 0);
  paint();
}
function windAt(x, y) {
  const exact = xy.findIndex(([a, b]) => Math.hypot(x - a, y - b) < 0.001);
  if (exact >= 0) {
    const h = data[exact].hourly;
    const speed = h.wind_speed_10m[k],
      angle = h.wind_direction_10m[k];
    if (Number.isFinite(speed) && Number.isFinite(angle)) return { speed, angle };
  }
  const u = sample(U, x, y),
    v = sample(V, x, y);
  if (!Number.isFinite(u) || !Number.isFinite(v)) return { speed: NaN, angle: NaN };
  return { speed: Math.hypot(u, v), angle: ((Math.atan2(-u, v) * 180) / Math.PI + 360) % 360 };
}
function windArrow(fromDeg) {
  const toDeg = Math.round((fromDeg + 180) % 360);
  return (
    '<svg class="wdir" aria-hidden="true" viewBox="0 0 14 14" style="transform:rotate(' +
    toDeg +
    'deg)"><path d="M7 1.5L11.5 11.5L7 9.2L2.5 11.5Z"/></svg>'
  );
}
function reading(x, y, full) {
  const exact = xy.findIndex(([a, b]) => Math.hypot(x - a, y - b) < 0.001);
  if (mode === 3) {
    const { speed: v, angle: a } = windAt(x, y);
    if (!Number.isFinite(v)) return '—';
    return v < 0.5
      ? copy.calm
      : full
        ? v.toFixed(1) +
          speedUnit +
          ' ' +
          windArrow(a) +
          '<small>' +
          dirs[Math.round(a / 45) % 8] +
          ' ' +
          Math.round(a) +
          '° → ' +
          dirs[(Math.round(a / 45) + 4) % 8] +
          '</small>'
        : Math.round(v) + speedUnit + ' ' + windArrow(a);
  }
  const v =
    exact >= 0
      ? mode === 4
        ? rain3h(data[exact].hourly, k)
        : data[exact].hourly[keys[mode]][k]
      : sample(Z, x, y);
  if (!Number.isFinite(v)) return '—';
  if (mode < 3) return Math.round(v) + '%';
  const amount = (v > 0 && v < 0.1 ? '&lt;0.1' : v.toFixed(1)) + rainUnit;
  return full ? amount + '<small>' + (locale === 'uk' ? '3 год' : '3h') + '</small>' : amount;
}
function paint() {
  if (!W || !H) return;
  const mobile = W < 740;
  const cx = W * (mobile ? 0.51 : 0.46);
  const cy = H * 0.49;
  // Stay inside the interpolable grid, with a pixel of margin on every edge.
  const extent = (nx - 1) / 4;
  const fit = Math.min(W / (mobile ? 68 : 86), H / (mobile ? 53 : 50));
  S = Math.max(fit, (Math.max(cx, W - cx, cy, H - cy) + 1) / extent) * zoom;
  const limit = extent * S - 1;
  function bound(offset, size, center) {
    const travel = size * (zoom - 1) / 2;
    return Math.max(-travel, size - center - limit, Math.min(offset, travel, limit - center));
  }
  dx = bound(dx, W, cx);
  dy = bound(dy, H, cy);
  ox = cx + dx;
  oy = cy + dy;
  const lx = ox - 35.45 * S,
    ly = oy - 17.8 * S,
    lw = 70.9 * S,
    lh = 35.6 * S;
  if (mode === 4) {
    // Windy Rain layer: slate ocean + clear hillshade terrain, translucent rain overlay, terrain multiply pass, and crisp coastline.
    ctx.fillStyle = '#4e565e';
    ctx.fillRect(0, 0, W, H);
    if (land.naturalWidth) {
      ctx.globalAlpha = 0.78;
      ctx.drawImage(land, lx, ly, lw, lh);
      ctx.globalAlpha = 1;
    }
    if (data) {
      ctx.globalAlpha = 0.68;
      ctx.drawImage(raster, ox - 80.25 * S, oy - 80.25 * S, 160.5 * S, 160.5 * S);
      ctx.globalAlpha = 1;
    }
    if (land.naturalWidth) {
      ctx.globalCompositeOperation = 'multiply';
      ctx.globalAlpha = 0.58;
      ctx.drawImage(land, lx, ly, lw, lh);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }
    if (coast.width) {
      ctx.globalAlpha = 0.9;
      ctx.drawImage(coast, lx, ly, lw, lh);
      ctx.globalAlpha = 1;
    }
  } else {
    ctx.fillStyle = '#21334b';
    ctx.fillRect(0, 0, W, H);
    if (data) ctx.drawImage(raster, ox - 80.25 * S, oy - 80.25 * S, 160.5 * S, 160.5 * S);
    if (land.naturalWidth) {
      if (data) {
        ctx.globalCompositeOperation = 'multiply';
        ctx.globalAlpha = mode < 3 ? 0.96 : 0.82;
      }
      ctx.drawImage(land, lx, ly, lw, lh);
      if (data && mode < 3) {
        // Extra multiply pass preserves mountain ridge contrast under 85-100% light-grey overcast.
        ctx.globalAlpha = 0.4;
        ctx.drawImage(land, lx, ly, lw, lh);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }
    if (coast.width) {
      ctx.globalAlpha = mode < 3 ? 0.88 : 0.68;
      ctx.drawImage(coast, lx, ly, lw, lh);
      ctx.globalAlpha = 1;
    }
  }
  if (!data) return;
  const boxes = [];
  for (const [x, y, name, el, shiftY] of labels) {
    const l = ox + x * S,
      t = oy + y * S + (zoom < 2 ? shiftY : 0);
    el.innerHTML = name + '<small>' + reading(x, y, false) + '</small>';
    el.style.left = l + 'px';
    el.style.top = t + 'px';
    const b = el.getBoundingClientRect(),
      hide =
        b.left < 0 ||
        b.right > W ||
        b.top < 65 ||
        b.bottom > H - 76 ||
        boxes.some(
          (a) => b.left < a.right + 7 && b.right > a.left - 7 && b.top < a.bottom + 6 && b.bottom > a.top - 6,
        );
    el.style.visibility = hide ? 'hidden' : 'visible';
    if (!hide) boxes.push(b);
  }
  const tip = $('#pick');
  tip.hidden = !spot;
  if (spot) {
    tip.style.left = Math.max(105, Math.min(W - 105, ox + spot[0] * S)) + 'px';
    tip.style.top = Math.max(85, oy + spot[1] * S) + 'px';
    tip.innerHTML = reading(...spot, true) + detail(...spot);
  }
  ink.clearRect(0, 0, W, H);
  flow.hidden = mode !== 3;
  if (flow.hidden && windFrame !== null) {
    cancelAnimationFrame(windFrame);
    windFrame = null;
  } else if (!flow.hidden && data && windFrame === null) {
    windFrame = requestAnimationFrame(animate);
  }
}
function resize() {
  W = innerWidth;
  H = innerHeight;
  for (const c of [map, flow]) {
    c.width = W;
    c.height = H;
  }
  particles = Array.from({ length: Math.floor((W * H) / 340) }, () => [
    Math.random() * W,
    Math.random() * H,
    Math.random() * 2,
  ]);
  if (data) draw();
  else paint();
}
let visible = true;
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (!visible) stop();
}).observe(map);
let last = 0;
let windFrame = null;
function animate(ms) {
  windFrame = requestAnimationFrame(animate);
  if (!data || !visible || document.hidden || ms - last < 28) return;
  const dt = Math.min(0.06, (ms - last) / 1000);
  last = ms;
  ink.globalCompositeOperation = 'destination-out';
  ink.fillStyle = 'rgba(0,0,0,' + (1 - Math.exp(-dt * 3.6)) + ')';
  ink.fillRect(0, 0, W, H);
  ink.globalCompositeOperation = 'source-over';
  ink.strokeStyle = '#ffffffb0';
  ink.lineWidth = 1.35;
  ink.lineCap = 'round';
  ink.beginPath();
  for (const p of particles) {
    const x = (p[0] - ox) / S,
      y = (p[1] - oy) / S,
      u = sample(U, x, y),
      v = sample(V, x, y);
    if (!Number.isFinite(u) || p[0] < 0 || p[0] > W || p[1] < 0 || p[1] > H || (p[2] -= dt) < 0) {
      p[0] = Math.random() * W;
      p[1] = Math.random() * H;
      p[2] = 1 + Math.random() * 2;
      continue;
    }
    const d = dt * 5.7;
    ink.moveTo(p[0], p[1]);
    p[0] += u * d;
    p[1] += v * d;
    ink.lineTo(p[0], p[1]);
  }
  ink.stroke();
}
function scale(f, x = W / 2, y = H / 2) {
  const n = Math.max(1, Math.min(6, zoom * f)),
    ratio = n / zoom;
  dx += (x - ox) * (1 - ratio);
  dy += (y - oy) * (1 - ratio);
  zoom = n;
  map.style.touchAction = zoom > 1 ? 'none' : 'pan-y';
  paint();
}
$('#plus').onclick = () => scale(1.3);
$('#minus').onclick = () => scale(1 / 1.3);
$('#home').onclick = () => {
  zoom = 1;
  map.style.touchAction = 'pan-y';
  dx = dy = 0;
  spot = null;
  paint();
};
map.onwheel = (e) => {
  if (!e.ctrlKey && !e.metaKey) return;
  e.preventDefault();
  scale(Math.exp(-e.deltaY * 0.001), e.clientX, e.clientY);
};
const pointers = new Map();
let moved = false;
map.onpointerdown = (e) => {
  map.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, e);
  moved = pointers.size > 1;
};
map.onpointermove = (e) => {
  const a = pointers.get(e.pointerId);
  if (!a) return;
  const b = [...pointers.values()].find((t) => t !== a);
  if (b) {
    const dist = (t) => Math.hypot(t.clientX - b.clientX, t.clientY - b.clientY);
    scale(dist(e) / Math.max(1, dist(a)), (e.clientX + b.clientX) / 2, (e.clientY + b.clientY) / 2);
  } else {
    let x = e.clientX - a.clientX,
      y = e.clientY - a.clientY;
    if (!moved && Math.hypot(x, y) < 4) return;
    moved = true;
    dx += x;
    dy += y;
    paint();
  }
  pointers.set(e.pointerId, e);
};
map.onpointercancel = (e) => pointers.delete(e.pointerId);
map.onpointerup = (e) => {
  pointers.delete(e.pointerId);
  if (!moved) {
    spot = [(e.clientX - ox) / S, (e.clientY - oy) / S];
    let best = null,
      bestDist = 26;
    for (let i = 0; i < 9; i++) {
      const [a, b] = xy[i];
      const d = Math.hypot(ox + a * S - e.clientX, oy + b * S + (zoom < 2 ? labelOffset[i] || 0 : 0) - e.clientY);
      if (d < bestDist) {
        bestDist = d;
        best = xy[i];
      }
    }
    if (best) spot = best;
    paint();
  }
};
function stop() {
  clearInterval(timer);
  timer = null;
  $('#play').classList.remove('playing');
}
$('#play').onclick = () => {
  if (timer) return stop();
  $('#play').classList.add('playing');
  timer = setInterval(() => {
    slider.value = (+slider.value + 1) % (Number(slider.max) + 1);
    draw();
  }, 850);
};
slider.oninput = () => {
  stop();
  draw();
};
function detail(x, y) {
  const i = xy.findIndex(([a, b]) => a === x && b === y);
  let out = '';
  if (i >= 0 && points[i][0]) out += '<small>' + points[i][0] + '</small>';
  if (mode < 3 && i >= 0) {
    const pct = (value) => (Number.isFinite(value) ? Math.round(value) + '%' : '—');
    out += '<small>' + copy.total + ' ' + pct(data[i].hourly.cloud_cover?.[k]) + '</small>';
  }
  if (mode !== 3) {
    const { speed, angle } = windAt(x, y);
    if (Number.isFinite(speed)) {
      out +=
        '<small>' +
        copy.layers[3] +
        ': ' +
        (speed < 0.5
          ? copy.calm
          : Math.round(speed) +
            speedUnit +
            ' ' +
            windArrow(angle) +
            ' ' +
            dirs[Math.round(angle / 45) % 8] +
            ' → ' +
            dirs[(Math.round(angle / 45) + 4) % 8]) +
        '</small>';
    }
  }
  return out;
}
let inFlight = false;
let retryTimer = null;
let retryCount = 0;
const retryDelays = [2000, 4000, 8000, 15000];

function scheduleRetry() {
  if (data || retryTimer || retryCount >= retryDelays.length) return;
  const delay = retryDelays[retryCount++];
  retryTimer = setTimeout(() => {
    retryTimer = null;
    refresh();
  }, delay);
}

async function refresh(manual = false) {
  if (inFlight) return;
  if (manual) {
    clearTimeout(retryTimer);
    retryTimer = null;
    retryCount = 0;
  }
  inFlight = true;
  if (!data) $('#status').textContent = '…';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch('/api/weather-map', { signal: controller.signal });
    if (!response.ok) throw Error('HTTP ' + response.status);
    const d = await response.json();
    if (!Array.isArray(d) || d.length !== points.length) throw Error('Invalid forecast');
    data = d;
    offline = false;
    retryCount = 0;
    clearTimeout(retryTimer);
    retryTimer = null;
  } catch {
    offline = true;
    $('#status').textContent = copy.error;
    scheduleRetry();
  } finally {
    clearTimeout(timeout);
    inFlight = false;
  }
  draw();
}
$('#now').onclick = () => {
  stop();
  slider.value = 0;
  draw();
  refresh(true);
};
function buildCoastline() {
  const cw = land.naturalWidth,
    ch = land.naturalHeight;
  if (!cw || !ch) return;
  coast.width = cw;
  coast.height = ch;
  const cc = coast.getContext('2d');
  cc.drawImage(land, 0, 0);
  const src = cc.getImageData(0, 0, cw, ch).data;
  const out = cc.createImageData(cw, ch);
  const dst = out.data;
  // Detect 2-pixel coastline border where island pixels meet transparent ocean.
  for (let y = 2; y < ch - 2; y++) {
    for (let x = 2; x < cw - 2; x++) {
      const idx = (y * cw + x) * 4;
      const a = src[idx + 3];
      if (a <= 40) continue;
      const outer =
        src[((y - 1) * cw + x) * 4 + 3] <= 40 ||
        src[((y + 1) * cw + x) * 4 + 3] <= 40 ||
        src[(y * cw + x - 1) * 4 + 3] <= 40 ||
        src[(y * cw + x + 1) * 4 + 3] <= 40 ||
        src[((y - 2) * cw + x) * 4 + 3] <= 40 ||
        src[((y + 2) * cw + x) * 4 + 3] <= 40 ||
        src[(y * cw + x - 2) * 4 + 3] <= 40 ||
        src[(y * cw + x + 2) * 4 + 3] <= 40;
      if (outer) {
        dst[idx] = 15;
        dst[idx + 1] = 23;
        dst[idx + 2] = 42;
        dst[idx + 3] = 235;
      }
    }
  }
  cc.putImageData(out, 0, 0);
}
land.onload = () => {
  buildCoastline();
  paint();
};
land.src = './relief.webp';
resize();
addEventListener('resize', resize);
if (typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(() => {
    if (innerWidth !== W || innerHeight !== H) resize();
  }).observe(document.documentElement);
}
addEventListener('online', () => {
  if (!data || offline) refresh(true);
});
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && (!data || offline)) refresh(true);
});
refresh();
setInterval(() => refresh(), 900000);
