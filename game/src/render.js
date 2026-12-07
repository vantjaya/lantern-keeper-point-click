// Drawing only: the state in, pixels out. Every scene is painted as inline SVG
// — gradients, trees, water and the two characters — so the game needs no image
// files at all. Hotspots are drawn as glowing rings with labels, so they read
// as usable at a glance, in a screenshot or in play.
import { PALETTE, SCENE } from './config.js';
import { SCENES } from './data.js';


function defs() {
  return `<defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${PALETTE.skyTop}"/><stop offset="1" stop-color="${PALETTE.skyBottom}"/>
    </linearGradient>
    <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${PALETTE.ground}"/><stop offset="1" stop-color="${PALETTE.groundDark}"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#ffe9a8" stop-opacity="0.9"/>
      <stop offset="0.6" stop-color="#ffc95e" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#ffc95e" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="moonGlow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#f4f8ff" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#f4f8ff" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

function stars() {
  const points = [[80, 60], [220, 40], [360, 80], [520, 45], [700, 70], [860, 40], [1010, 75], [1150, 50], [150, 120], [450, 110], [780, 120], [1080, 130], [300, 150], [950, 160]];
  return points.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#f4f8ff" opacity="0.8"/>`).join('');
}

function moon() {
  return `<g><circle cx="1120" cy="80" r="70" fill="url(#moonGlow)"/><circle cx="1120" cy="80" r="34" fill="#f4f8ff"/><circle cx="1108" cy="72" r="7" fill="#d5deee"/><circle cx="1132" cy="90" r="5" fill="#d5deee"/></g>`;
}

function distantTrees() {
  let out = '';
  for (let x = 0; x < SCENE.width; x += 90) {
    const h = 90 + ((x * 37) % 60);
    out += `<path d="M${x} 330 L${x + 45} ${330 - h} L${x + 90} 330 Z" fill="#16301f"/>`;
  }
  return out;
}

function groundLine(y) {
  return `<rect x="0" y="${y}" width="${SCENE.width}" height="${SCENE.height - y}" fill="url(#ground)"/>`;
}

/** Wren, the lantern keeper: a small cloaked figure who reads by silhouette. */
function wren(x, y) {
  return `<g aria-label="Wren, the lantern keeper">
    <ellipse cx="${x}" cy="${y + 96}" rx="34" ry="7" fill="#000" opacity="0.35"/>
    <path d="M${x - 26} ${y + 92} L${x - 14} ${y + 10} L${x + 14} ${y + 10} L${x + 26} ${y + 92} Z" fill="#3f6b4f"/>
    <path d="M${x - 14} ${y + 10} L${x} ${y - 8} L${x + 14} ${y + 10} Z" fill="#2c4f38"/>
    <circle cx="${x}" cy="${y + 2}" r="11" fill="#f0c8a0"/>
    <path d="M${x - 11} ${y - 2} Q${x} ${y - 16} ${x + 11} ${y - 2} L${x + 11} ${y - 8} Q${x} ${y - 20} ${x - 11} ${y - 8} Z" fill="#2c4f38"/>
    <circle cx="${x - 4}" cy="${y + 2}" r="1.6" fill="#222"/><circle cx="${x + 4}" cy="${y + 2}" r="1.6" fill="#222"/>
    <path d="M${x - 3} ${y + 7} Q${x} ${y + 10} ${x + 3} ${y + 7}" stroke="#8a5a3b" stroke-width="1.5" fill="none"/>
    <line x1="${x + 24}" y1="${y + 40}" x2="${x + 40}" y2="${y + 52}" stroke="#3f6b4f" stroke-width="6" stroke-linecap="round"/>
    <g><rect x="${x + 32}" y="${y + 52}" width="16" height="22" rx="4" fill="#2b2b26" stroke="#ffc95e" stroke-width="1.5"/><rect x="${x + 36}" y="${y + 57}" width="8" height="12" fill="#ffe9a8" opacity="0.9"/></g>
  </g>`;
}

/** Bramble, the sleepy forest spirit: a round mossy creature with leafy ears. */
function bramble(x, y, awake) {
  const eye = awake
    ? `<circle cx="${x - 16}" cy="${y - 8}" r="5" fill="#fff"/><circle cx="${x - 16}" cy="${y - 8}" r="2.4" fill="#1d2b22"/><circle cx="${x + 16}" cy="${y - 8}" r="5" fill="#fff"/><circle cx="${x + 16}" cy="${y - 8}" r="2.4" fill="#1d2b22"/>`
    : `<path d="M${x - 22} ${y - 8} Q${x - 16} ${y - 2} ${x - 10} ${y - 8}" stroke="#1d2b22" stroke-width="2.5" fill="none"/><path d="M${x + 10} ${y - 8} Q${x + 16} ${y - 2} ${x + 22} ${y - 8}" stroke="#1d2b22" stroke-width="2.5" fill="none"/>`;
  const mouth = awake
    ? `<path d="M${x - 10} ${y + 14} Q${x} ${y + 24} ${x + 10} ${y + 14}" stroke="#1d2b22" stroke-width="2.5" fill="none"/>`
    : `<circle cx="${x}" cy="${y + 16}" r="3" fill="#1d2b22"/>`;
  return `<g aria-label="Bramble, the sleepy forest spirit">
    <ellipse cx="${x}" cy="${y + 62}" rx="62" ry="10" fill="#000" opacity="0.3"/>
    <circle cx="${x}" cy="${y}" r="58" fill="#6a9a58"/>
    <circle cx="${x - 34}" cy="${y - 34}" r="18" fill="#7fb069"/>
    <circle cx="${x + 36}" cy="${y - 30}" r="15" fill="#7fb069"/>
    <path d="M${x - 52} ${y - 48} Q${x - 70} ${y - 78} ${x - 44} ${y - 62} Z" fill="#4e7a45"/>
    <path d="M${x + 52} ${y - 46} Q${x + 72} ${y - 74} ${x + 44} ${y - 60} Z" fill="#4e7a45"/>
    <circle cx="${x - 40}" cy="${y + 26}" r="8" fill="#8fbf7a" opacity="0.8"/>
    <circle cx="${x + 42}" cy="${y + 30}" r="6" fill="#8fbf7a" opacity="0.8"/>
    ${eye}${mouth}
    <text x="${x}" y="${y - 74}" text-anchor="middle" font-size="15" fill="#c9bd9c" font-family="Georgia, serif">${awake ? '' : 'z z z'}</text>
  </g>`;
}

/** A lantern post. Lit posts glow and flicker; unlit ones are dark glass. */
function lanternPost(x, y, lit) {
  const light = lit
    ? `<circle cx="${x}" cy="${y - 8}" r="90" fill="url(#glow)"/><g class="flame"><ellipse cx="${x}" cy="${y - 8}" rx="9" ry="15" fill="#ffdf80"/><ellipse cx="${x}" cy="${y - 4}" rx="5" ry="9" fill="#fff3b0"/></g>`
    : `<rect x="${x - 8}" y="${y - 22}" width="16" height="28" rx="4" fill="#4a5a66" stroke="#9fb2c0" stroke-width="1.5"/>`;
  return `<g aria-label="Lantern post, ${lit ? 'lit' : 'unlit'}">
    ${lit ? light : ''}
    <rect x="${x - 4}" y="${y - 52}" width="8" height="130" fill="#3a2f24"/>
    <path d="M${x - 18} ${y - 52} L${x} ${y - 74} L${x + 18} ${y - 52} Z" fill="#3a2f24"/>
    ${lit ? '' : light}
    <rect x="${x - 14}" y="${y - 26}" width="28" height="34" rx="5" fill="none" stroke="#3a2f24" stroke-width="3"/>
  </g>`;
}

function oakTree() {
  return `<g aria-label="Old oak tree">
    <path d="M180 480 L196 300 L214 480 Z" fill="${PALETTE.trunk}"/>
    <path d="M196 340 L120 260 L150 300 L110 240 L196 300 Z" fill="${PALETTE.trunkDark}"/>
    <path d="M200 320 L280 240 L250 300 L300 260 L204 320 Z" fill="${PALETTE.trunkDark}"/>
    <circle cx="150" cy="210" r="70" fill="${PALETTE.leafDark}"/>
    <circle cx="230" cy="180" r="80" fill="${PALETTE.leaf}"/>
    <circle cx="300" cy="230" r="60" fill="${PALETTE.leafDark}"/>
    <circle cx="190" cy="150" r="55" fill="${PALETTE.leaf}"/>
    <ellipse cx="196" cy="392" rx="22" ry="30" fill="#241608"/>
    <ellipse cx="196" cy="392" rx="13" ry="20" fill="#120a04"/>
  </g>`;
}

function hollowTree() {
  return `<g aria-label="Hollow tree">
    <path d="M240 500 L268 260 L330 260 L358 500 Z" fill="${PALETTE.trunk}"/>
    <path d="M268 300 L180 200 L230 260 L190 210 L268 280 Z" fill="${PALETTE.trunkDark}"/>
    <path d="M330 290 L420 200 L380 270 L430 230 L332 300 Z" fill="${PALETTE.trunkDark}"/>
    <circle cx="240" cy="180" r="75" fill="${PALETTE.leafDark}"/>
    <circle cx="330" cy="150" r="80" fill="${PALETTE.leaf}"/>
    <circle cx="400" cy="210" r="60" fill="${PALETTE.leafDark}"/>
    <path d="M282 500 L282 400 Q300 360 318 400 L318 500 Z" fill="#120a04"/>
    <ellipse cx="300" cy="400" rx="18" ry="26" fill="#000"/>
  </g>`;
}

function mushrooms(x, y) {
  return `<g aria-label="Mushrooms">
    <path d="M${x} ${y} C${x} ${y - 22} ${x + 44} ${y - 22} ${x + 44} ${y} Z" fill="#7aa7e8"/>
    <rect x="${x + 17}" y="${y}" width="10" height="16" rx="4" fill="#f3ead2"/>
    <circle cx="${x + 14}" cy="${y - 12}" r="3" fill="#fff"/><circle cx="${x + 30}" cy="${y - 14}" r="2.4" fill="#fff"/>
    <path d="M${x + 56} ${y + 4} C${x + 56} ${y - 12} ${x + 84} ${y - 12} ${x + 84} ${y + 4} Z" fill="#e88aa0"/>
    <rect x="${x + 66}" y="${y + 4}" width="8" height="12" rx="3" fill="#f3ead2"/>
  </g>`;
}

function pondWater() {
  return `<g aria-label="Moonlit pond">
    <ellipse cx="560" cy="430" rx="480" ry="90" fill="${PALETTE.water}"/>
    <ellipse cx="560" cy="425" rx="440" ry="78" fill="${PALETTE.waterDark}"/>
    <ellipse cx="420" cy="420" rx="120" ry="14" fill="#9fd8e2" opacity="0.35"/>
    <ellipse cx="700" cy="445" rx="150" ry="12" fill="#9fd8e2" opacity="0.25"/>
    <ellipse cx="1120" cy="470" rx="30" ry="46" fill="#f4f8ff" opacity="0.18"/>
  </g>`;
}

function reeds() {
  let out = '';
  for (let i = 0; i < 9; i += 1) {
    const x = 140 + i * 22;
    const h = 70 + ((i * 29) % 50);
    out += `<path d="M${x} 470 Q${x + 6} ${470 - h} ${x + 14} ${470 - h - 18}" stroke="#4e7a45" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  }
  out += `<g><path d="M196 400 C202 380 202 366 196 352 C190 366 190 380 196 400 Z" fill="#eef4ff"/><path d="M176 408 C184 394 192 392 196 404 C188 410 180 412 176 408 Z" fill="#dfe9fb"/><circle cx="196" cy="404" r="3" fill="#ffe98a"/></g>`;
  return out;
}

function firefliesGroup() {
  const spots = [[560, 180], [610, 150], [660, 200], [590, 230], [700, 170], [640, 260]];
  return spots.map(([x, y], i) => `<circle class="firefly" style="animation-delay:${i * 0.7}s" cx="${x}" cy="${y}" r="5" fill="#ffe98a"/>`).join('')
    + spots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#ffe98a" opacity="0.12"/>`).join('');
}

function hotspotRing(hotspot, selected) {
  return `<g class="hotspot" data-hotspot="${hotspot.id}" tabindex="0" role="button" aria-label="${hotspot.label}">
    <ellipse class="hot-ring" cx="${hotspot.cx}" cy="${hotspot.cy}" rx="${hotspot.rx}" ry="${hotspot.ry}"/>
    <circle class="hot-dot" cx="${hotspot.cx}" cy="${hotspot.cy - hotspot.ry - 6}" r="6"/>
    <text class="hot-label" x="${hotspot.cx}" y="${hotspot.cy - hotspot.ry - 16}">${hotspot.label}</text>
    ${selected ? `<text class="hot-label" x="${hotspot.cx}" y="${hotspot.cy + hotspot.ry + 24}">Use ${selected} here</text>` : ''}
  </g>`;
}

function exitChip(exit) {
  return `<g class="hotspot" data-exit="${exit.to}" tabindex="0" role="button" aria-label="${exit.label}">
    <rect class="hot-ring" x="${exit.cx - exit.rx}" y="${exit.cy - exit.ry}" width="${exit.rx * 2}" height="${exit.ry * 2}" rx="20"/>
    <text class="hot-label" x="${exit.cx}" y="${exit.cy + 6}">${exit.label} &#9656;</text>
  </g>`;
}

function sceneMarkup(state) {
  const f = state.flags;
  const selectedName = state.selected ? state.selected : null;
  const common = defs() + `<rect width="1280" height="560" fill="url(#sky)"/>` + stars() + moon() + distantTrees();
  if (state.scene === 'clearing') {
    return common + groundLine(330)
      + oakTree()
      + `<ellipse cx="640" cy="470" rx="180" ry="26" fill="#1c3a26"/>`
      + bramble(640, 400, f.honeyGiven)
      + lanternPost(1010, 360, f.lantern1)
      + wren(470, 380)
      + `<g>${SCENES.clearing.hotspots.map((h) => hotspotRing(h, selectedName)).join('')}</g>`
      + SCENES.clearing.exits.map(exitChip).join('');
  }
  if (state.scene === 'pond') {
    return common + groundLine(330)
      + pondWater() + reeds() + firefliesGroup()
      + `<ellipse cx="470" cy="492" rx="170" ry="26" fill="#1c3a26"/>`
      + lanternPost(1010, 360, f.lantern2)
      + wren(470, 380)
      + `<g>${SCENES.pond.hotspots.map((h) => hotspotRing(h, selectedName)).join('')}</g>`
      + SCENES.pond.exits.map(exitChip).join('');
  }
  return common + groundLine(330)
    + hollowTree() + mushrooms(560, 470)
    + lanternPost(1010, 360, f.lantern3)
    + wren(470, 380)
    + `<g>${SCENES.hollow.hotspots.map((h) => hotspotRing(h, selectedName)).join('')}</g>`
    + SCENES.hollow.exits.map(exitChip).join('');
}

export function createRenderer(svgEl) {
  function draw(state) {
    svgEl.innerHTML = sceneMarkup(state);
  }
  return { draw };
}
