'use strict';

/**
 * Generates every image used by the site as a local SVG:
 *  - brand logo (light + dark), mark, favicon
 *  - editorial diagrams used inside articles
 *  - one 1200x630 social card per page
 *
 * Run: node tools/gen-images.js
 */

const fs = require('fs');
const path = require('path');
const walk = require('../src/lib/walk');
const { parseFrontMatter, pageSlug } = require('../src/lib/frontmatter');

const ROOT = path.join(__dirname, '..');
const IMG = path.join(ROOT, 'docs', 'assets', 'img');
const OG = path.join(IMG, 'og');
fs.mkdirSync(OG, { recursive: true });

const C = {
  ink: '#0b1220',
  ink2: '#16233b',
  ink3: '#243b5c',
  body: '#3d4a61',
  muted: '#6b7a92',
  line: '#dbe3ef',
  soft: '#f4f7fc',
  green: '#0e9f6e',
  greenLt: '#57e0ae',
  greenSoft: '#e7f7f0',
  gold: '#f2b705',
  red: '#d9534f',
  white: '#ffffff',
};

const FONT = "Arial, Helvetica, 'Segoe UI', sans-serif";

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const write = (name, svg) => fs.writeFileSync(path.join(IMG, name), svg.trim() + '\n', 'utf8');

/* ------------------------------ brand assets ------------------------------ */

function logoSvg({ dark = false } = {}) {
  const text = dark ? C.white : C.ink;
  const sub = dark ? '#9fb0c9' : C.muted;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 76" role="img" aria-label="ElitePropX">
  <title>ElitePropX</title>
  <rect x="2" y="10" width="56" height="56" rx="15" fill="${C.ink}"/>
  <path d="M18 46 L30 32 L38 40 L46 22" fill="none" stroke="${C.greenLt}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="46" cy="22" r="4.5" fill="${C.gold}"/>
  <text x="72" y="42" font-family="${FONT}" font-size="27" font-weight="800" fill="${text}" letter-spacing="-0.6">Elite<tspan fill="${C.green}">PropX</tspan></text>
  <text x="73" y="60" font-family="${FONT}" font-size="10.5" font-weight="700" fill="${sub}" letter-spacing="2.6">PROP CHALLENGE PASSING</text>
</svg>`;
}

write('logo.svg', logoSvg({ dark: false }));
write('logo-white.svg', logoSvg({ dark: true }));

write(
  'logo-mark.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="ElitePropX mark">
  <rect width="64" height="64" rx="16" fill="${C.ink}"/>
  <path d="M14 46 L28 31 L37 40 L50 20" fill="none" stroke="${C.greenLt}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="50" cy="20" r="5" fill="${C.gold}"/>
</svg>`
);

write(
  'favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="${C.ink}"/>
  <path d="M14 46 L28 31 L37 40 L50 20" fill="none" stroke="${C.greenLt}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="50" cy="20" r="5" fill="${C.gold}"/>
</svg>`
);

/* -------------------------------- diagrams -------------------------------- */

const svgOpen = (w, h, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" font-family="${FONT}">`;

const gridPattern = (id, size = 40, color = '#e8eef7') =>
  `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse"><path d="M ${size} 0 L 0 0 0 ${size}" fill="none" stroke="${color}" stroke-width="1"/></pattern>`;

/* 1. How the service works */
write(
  'how-it-works.svg',
  `${svgOpen(1000, 470, 'Four steps: choose your firm, pay the flat fee, we trade the evaluation, you receive the funded account')}
  <defs>${gridPattern('hiw')}</defs>
  <rect width="1000" height="470" fill="${C.soft}"/>
  <rect width="1000" height="470" fill="url(#hiw)"/>
  <text x="60" y="62" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">HOW ELITEPROPX WORKS</text>
  <text x="60" y="100" font-size="30" font-weight="800" fill="${C.ink}">Four steps from evaluation to funded account</text>
  ${[
    ['01', 'Pick the firm', 'FTMO, FundedNext, Apex,\nTopstep and 20+ more', 60],
    ['02', 'Pay $220 flat', 'Any account size.\nRetries included', 292],
    ['03', 'We trade it', 'Rules-first execution on\nyour evaluation', 524],
    ['04', 'Get funded', 'Login handed over,\n100% of payouts yours', 756],
  ]
    .map(([n, title, body, x]) => {
      const lines = body.split('\n');
      return `<g>
    <rect x="${x}" y="150" width="196" height="230" rx="16" fill="#fff" stroke="${C.line}"/>
    <rect x="${x}" y="150" width="196" height="6" rx="3" fill="${C.green}"/>
    <text x="${x + 24}" y="205" font-size="34" font-weight="800" fill="${C.greenSoft}">${n}</text>
    <text x="${x + 24}" y="240" font-size="18" font-weight="800" fill="${C.ink}">${esc(title)}</text>
    ${lines
      .map(
        (l, i) =>
          `<text x="${x + 24}" y="${268 + i * 21}" font-size="13" fill="${C.muted}">${esc(l)}</text>`
      )
      .join('\n    ')}
  </g>`;
    })
    .join('\n  ')}
  <path d="M256 265 h26 m-8 -6 l8 6 -8 6" stroke="${C.ink3}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M488 265 h26 m-8 -6 l8 6 -8 6" stroke="${C.ink3}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M720 265 h26 m-8 -6 l8 6 -8 6" stroke="${C.ink3}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="60" y="430" font-size="13" fill="${C.muted}">Average completion time across managed evaluations: 14 days.</text>
</svg>`
);

/* 2. Drawdown types */
write(
  'drawdown-types.svg',
  `${svgOpen(1000, 560, 'Three drawdown models compared: static, intraday trailing and end-of-day trailing')}
  <rect width="1000" height="560" fill="#fff"/>
  <text x="50" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">DRAWDOWN MODELS</text>
  <text x="50" y="88" font-size="28" font-weight="800" fill="${C.ink}">The same account, three different safety floors</text>
  ${[
    ['Static', 'Floor never moves', 0],
    ['Intraday trailing', 'Floor follows every tick up', 1],
    ['End-of-day trailing', 'Floor follows closed profit', 2],
  ]
    .map(([title, sub, i]) => {
      const x = 50 + i * 310;
      const y = 130;
      const start = 372;
      const step = 30;
      const profits = [0, 12, 26, 38, 54, 66, 80, 92, 108, 118];
      const clamp = (v) => Math.max(start - v, y + 34);
      const pts = profits.map((p, k) => `${x + 14 + k * step},${clamp(p)}`).join(' ');
      let floor;
      if (i === 0) floor = `${x + 14},${clamp(0)} ${x + 284},${clamp(0)}`;
      else if (i === 1) {
        const f = profits.map((p, k) => `${x + 14 + k * step},${clamp(Math.max(0, p - 40))}`);
        floor = f.join(' ');
      } else {
        const f = profits.map((p, k) => `${x + 14 + k * step},${clamp(Math.max(0, (profits[k - 1] || 0) - 40))}`);
        floor = f.join(' ');
      }
      return `<g>
    <rect x="${x}" y="${y}" width="290" height="340" rx="14" fill="${C.soft}" stroke="${C.line}"/>
    <text x="${x + 18}" y="${y + 30}" font-size="15" font-weight="800" fill="${C.ink}">${esc(title)}</text>
    <text x="${x + 18}" y="${y + 50}" font-size="12" fill="${C.muted}">${esc(sub)}</text>
    <line x1="${x + 14}" y1="${start}" x2="${x + 284}" y2="${start}" stroke="#c9d4e5" stroke-width="1" stroke-dasharray="4 4"/>
    <polyline points="${floor}" fill="none" stroke="${C.red}" stroke-width="2.5" stroke-dasharray="6 4"/>
    <polyline points="${pts}" fill="none" stroke="${C.green}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${x + 14 + 9 * step}" cy="${clamp(profits[9])}" r="4.5" fill="${C.green}"/>
    <text x="${x + 18}" y="${y + 322}" font-size="11.5" fill="${C.muted}">Green: equity · Red: failure floor</text>
  </g>`;
    })
    .join('\n  ')}
  <text x="50" y="516" font-size="13.5" fill="${C.body}">A trailing floor turns every winner into a smaller cushion. That single mechanic ends more evaluations than any other rule.</text>
</svg>`
);

/* 3. Risk budget / position sizing */
write(
  'risk-budget.svg',
  `${svgOpen(940, 520, 'Daily loss limit divided into three trade slots')}
  <rect width="940" height="520" fill="#fff"/>
  <text x="48" y="50" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">POSITION SIZING</text>
  <text x="48" y="86" font-size="27" font-weight="800" fill="${C.ink}">Spend the daily loss limit in thirds</text>
  <rect x="48" y="120" width="844" height="54" rx="10" fill="${C.soft}" stroke="${C.line}"/>
  <rect x="48" y="120" width="281" height="54" rx="10" fill="#c9f2e2"/>
  <rect x="329" y="120" width="281" height="54" fill="#fdf0c8"/>
  <rect x="610" y="120" width="281" height="54" rx="10" fill="#f8d7d5"/>
  <text x="70" y="153" font-size="14" font-weight="700" fill="${C.ink}">Trade 1 · 1/3 of limit</text>
  <text x="351" y="153" font-size="14" font-weight="700" fill="${C.ink}">Trade 2 · 1/3 of limit</text>
  <text x="632" y="153" font-size="14" font-weight="700" fill="${C.ink}">Trade 3 · 1/3 of limit</text>
  <text x="48" y="210" font-size="14" fill="${C.body}">On a $100,000 account with a 5% daily limit ($5,000), each slot is roughly $1,650 of risk.</text>
  ${[['$5,000', 'daily limit', 48], ['$1,650', 'per trade', 328], ['$5,000', 'total at risk', 608]]
    .map(
      ([big, small, x]) => `<g>
    <rect x="${x}" y="250" width="264" height="112" rx="12" fill="#fff" stroke="${C.line}"/>
    <text x="${x + 22}" y="302" font-size="30" font-weight="800" fill="${C.ink}">${big}</text>
    <text x="${x + 22}" y="330" font-size="13" fill="${C.muted}">${small}</text>
  </g>`
    )
    .join('\n  ')}
  <rect x="48" y="392" width="844" height="76" rx="12" fill="${C.greenSoft}" stroke="#c9f2e2"/>
  <text x="70" y="423" font-size="14" font-weight="800" fill="${C.green}">Why thirds?</text>
  <text x="70" y="447" font-size="13.5" fill="${C.body}">Three consecutive losses in one day is a normal statistical event. Three losses should never be fatal.</text>
</svg>`
);

/* 4. Consistency rule */
write(
  'consistency-rule.svg',
  `${svgOpen(940, 540, 'Consistency rule bar chart where the best day must stay under thirty percent of total profit')}
  <rect width="940" height="540" fill="#fff"/>
  <text x="48" y="50" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">CONSISTENCY RULE</text>
  <text x="48" y="86" font-size="27" font-weight="800" fill="${C.ink}">One huge day can block your payout</text>
  ${[
    ['Mon', 900, 0],
    ['Tue', 2100, 0],
    ['Wed', 6400, 1],
    ['Thu', 1800, 0],
    ['Fri', 2600, 0],
  ]
    .map(([day, val, hot], i) => {
      const h = Math.round(val / 7000 * 260);
      const x = 90 + i * 150;
      return `<g>
    <rect x="${x}" y="${340 - h}" width="86" height="${h}" rx="6" fill="${hot ? C.gold : C.green}" opacity="${hot ? 1 : 0.85}"/>
    <text x="${x}" y="${340 - h - 12}" font-size="13" font-weight="700" fill="${hot ? '#9a6208' : C.ink}">$${val.toLocaleString('en-US')}</text>
    <text x="${x}" y="364" font-size="13" fill="${C.muted}">${day}</text>
  </g>`;
    })
    .join('\n  ')}
  <line x1="70" y1="196" x2="880" y2="196" stroke="${C.red}" stroke-width="2" stroke-dasharray="7 5"/>
  <text x="700" y="188" font-size="12.5" font-weight="700" fill="${C.red}">30% of $14,800 = $4,440</text>
  <text x="48" y="410" font-size="14" fill="${C.body}">Wednesday alone is 43% of total profit, so the account fails the consistency check even though the target is met.</text>
  <rect x="48" y="438" width="844" height="66" rx="12" fill="${C.soft}" stroke="${C.line}"/>
  <text x="70" y="466" font-size="13" font-weight="800" fill="${C.ink}">The fix:</text>
  <text x="70" y="489" font-size="13" fill="${C.body}">cap any single day at roughly a third of your profit target and keep adding ordinary, boring winning days.</text>
</svg>`
);

/* 5. Payout timeline */
write(
  'payout-timeline.svg',
  `${svgOpen(1000, 420, 'Payout timeline from passing the evaluation to receiving the first withdrawal')}
  <rect width="1000" height="420" fill="${C.soft}"/>
  <text x="52" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">FROM PASS TO PAYOUT</text>
  <text x="52" y="88" font-size="27" font-weight="800" fill="${C.ink}">Six checkpoints before money leaves the firm</text>
  <line x1="90" y1="220" x2="910" y2="220" stroke="#cfdbeb" stroke-width="3"/>
  ${[
    ['Evaluation passed', 'Rules verified'],
    ['Funded login', 'New limits apply'],
    ['Minimum days', 'Usually 5–10'],
    ['Profit target', 'Typically 5–10%'],
    ['KYC', 'ID + address'],
    ['Payout', '1–7 business days'],
  ]
    .map(([t, s], i) => {
      const x = 90 + i * 164;
      return `<g>
    <circle cx="${x}" cy="220" r="13" fill="#fff" stroke="${C.green}" stroke-width="4"/>
    <circle cx="${x}" cy="220" r="4.5" fill="${C.green}"/>
    <text x="${x}" y="262" font-size="13.5" font-weight="800" fill="${C.ink}" text-anchor="middle">${esc(t.split(' ')[0])}</text>
    <text x="${x}" y="281" font-size="13.5" font-weight="800" fill="${C.ink}" text-anchor="middle">${esc(t.split(' ').slice(1).join(' '))}</text>
    <text x="${x}" y="303" font-size="11.5" fill="${C.muted}" text-anchor="middle">${esc(s)}</text>
  </g>`;
    })
    .join('\n  ')}
  <text x="52" y="360" font-size="13.5" fill="${C.body}">Firms differ on minimum trading days and profit thresholds, but the sequence is almost always identical.</text>
</svg>`
);

/* 6. Cost comparison */
write(
  'cost-comparison.svg',
  `${svgOpen(940, 520, 'Cost of retrying a challenge yourself versus using a flat fee passing service')}
  <rect width="940" height="520" fill="#fff"/>
  <text x="48" y="50" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">COST OF RETRIES</text>
  <text x="48" y="86" font-size="27" font-weight="800" fill="${C.ink}">Three failed attempts vs one flat fee</text>
  <rect x="48" y="128" width="400" height="280" rx="14" fill="${C.soft}" stroke="${C.line}"/>
  <text x="74" y="170" font-size="17" font-weight="800" fill="${C.ink}">Retry it yourself</text>
  ${['Attempt 1 · $540', 'Attempt 2 · $540', 'Reset fee · $120', 'Attempt 3 · $540']
    .map(
      (l, i) =>
        `<text x="74" y="${212 + i * 34}" font-size="14" fill="${C.body}">✕ ${esc(l)}</text>`
    )
    .join('\n  ')}
  <text x="74" y="382" font-size="26" font-weight="800" fill="${C.red}">$1,740</text>
  <rect x="492" y="128" width="400" height="280" rx="14" fill="${C.greenSoft}" stroke="#bfe9d7"/>
  <text x="518" y="170" font-size="17" font-weight="800" fill="${C.ink}">ElitePropX</text>
  ${['One flat fee · $220', 'Any account size', 'Retries covered', 'No profit split']
    .map(
      (l, i) =>
        `<text x="518" y="${212 + i * 34}" font-size="14" fill="${C.body}">✓ ${esc(l)}</text>`
    )
    .join('\n  ')}
  <text x="518" y="382" font-size="26" font-weight="800" fill="${C.green}">$220</text>
  <text x="48" y="458" font-size="13.5" fill="${C.body}">Illustrative fees based on a mid-size evaluation. Your firm's published prices are the only numbers that matter.</text>
</svg>`
);

/* 7. Firm landscape */
write(
  'firm-landscape.svg',
  `${svgOpen(1000, 560, 'Prop firm landscape: forex versus futures firms and evaluation versus instant funding')}
  <rect width="1000" height="560" fill="#fff"/>
  <text x="52" y="50" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">FIRM LANDSCAPE</text>
  <text x="52" y="86" font-size="27" font-weight="800" fill="${C.ink}">Where the major firms sit</text>
  <rect x="150" y="130" width="760" height="360" rx="14" fill="${C.soft}" stroke="${C.line}"/>
  <line x1="150" y1="310" x2="910" y2="310" stroke="#c9d4e5" stroke-width="1.5"/>
  <line x1="530" y1="130" x2="530" y2="490" stroke="#c9d4e5" stroke-width="1.5"/>
  <text x="530" y="518" font-size="12.5" fill="${C.muted}" text-anchor="middle">Forex / CFD</text>
  <text x="530" y="120" font-size="12.5" fill="${C.muted}" text-anchor="middle">Futures</text>
  <text x="140" y="315" font-size="12.5" fill="${C.muted}" text-anchor="end">Evaluation</text>
  <text x="920" y="315" font-size="12.5" fill="${C.muted}">Instant funding</text>
  ${[
    ['FTMO', 300, 210],
    ['FundedNext', 360, 255],
    ['The5ers', 400, 372],
    ['FXIFY', 455, 268],
    ['FundingPips', 285, 330],
    ['Apex', 700, 205],
    ['Topstep', 760, 250],
    ['MFF', 660, 300],
    ['MyFundedFutures', 745, 330],
    ['Take Profit Trader', 690, 372],
  ]
    .map(
      ([name, cx, cy]) => `<g>
    <circle cx="${cx}" cy="${cy}" r="${name === 'FTMO' || name === 'Apex' || name === 'Topstep' ? 9 : 6.5}" fill="${name === 'FTMO' || name === 'Apex' || name === 'Topstep' ? C.green : C.ink3}"/>
    <text x="${cx + 14}" y="${cy + 4}" font-size="12.5" fill="${C.ink}">${esc(name)}</text>
  </g>`
    )
    .join('\n  ')}
</svg>`
);

/* 8. Challenge math */
write(
  'challenge-math.svg',
  `${svgOpen(940, 500, 'Profit target and maximum loss shown as a range around the starting balance')}
  <rect width="940" height="500" fill="#fff"/>
  <text x="48" y="50" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">THE MATH</text>
  <text x="48" y="86" font-size="27" font-weight="800" fill="${C.ink}">Target and drawdown are one equation</text>
  <rect x="48" y="140" width="844" height="150" rx="14" fill="${C.soft}" stroke="${C.line}"/>
  <line x1="70" y1="215" x2="870" y2="215" stroke="#ccd7e7" stroke-width="1.5" stroke-dasharray="5 5"/>
  <rect x="70" y="196" width="800" height="38" fill="${C.greenSoft}"/>
  <text x="470" y="172" font-size="13" font-weight="700" fill="${C.muted}" text-anchor="middle">$100,000 starting balance</text>
  <text x="470" y="222" font-size="13" font-weight="800" fill="${C.green}" text-anchor="middle">+$10,000 target (10%)</text>
  <text x="470" y="262" font-size="13" font-weight="800" fill="${C.red}" text-anchor="middle">−$10,000 max loss (10%)</text>
  <text x="48" y="340" font-size="14" fill="${C.body}">A 10% target with a 10% maximum loss means your account must survive a 1:1 risk-to-reward journey. Sizing for the loss limit, not the target, is what keeps the account alive.</text>
  ${[['1%', 'per trade · 20 losses to fail'], ['2%', 'per trade · 10 losses to fail'], ['5%', 'per trade · 4 losses to fail']]
    .map(
      ([pct, note], i) => `<g>
    <rect x="${48 + i * 288}" y="380" width="268" height="80" rx="12" fill="#fff" stroke="${C.line}"/>
    <text x="${70 + i * 288}" y="416" font-size="22" font-weight="800" fill="${i === 2 ? C.red : C.ink}">${pct}</text>
    <text x="${70 + i * 288}" y="440" font-size="12" fill="${C.muted}">${esc(note)}</text>
  </g>`
    )
    .join('\n  ')}
</svg>`
);

/* 11. Two rulebook models: percentage CFD evaluation vs dollar futures evaluation */
write(
  'rulebook-models.svg',
  `${svgOpen(1000, 540, 'FundedNext and Topstep rulebook models compared side by side across mandate, target, drawdown, daily limit, consistency and billing')}
  <defs>${gridPattern('rbm')}</defs>
  <rect width="1000" height="540" fill="${C.soft}"/>
  <rect width="1000" height="540" fill="url(#rbm)"/>
  <text x="50" y="56" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">TWO RULEBOOK MODELS</text>
  <text x="50" y="94" font-size="29" font-weight="800" fill="${C.ink}">Same evaluation, different unit of measurement</text>
  ${[
    {
      name: 'FundedNext',
      sub: 'Percentage model · Forex and CFDs',
      x: 50,
      accent: C.green,
      rows: [
        ['Mandate', 'FX, metals, indices'],
        ['Target', '% of starting balance'],
        ['Max loss', 'Static or trailing'],
        ['Daily limit', 'Equity or balance'],
        ['Consistency', 'Plan dependent'],
        ['Billing', 'One-off per attempt'],
      ],
    },
    {
      name: 'Topstep',
      sub: 'Dollar model · CME futures',
      x: 520,
      accent: C.ink3,
      rows: [
        ['Mandate', 'Micro and full futures'],
        ['Target', 'Fixed dollar amount'],
        ['Max loss', 'Trailing threshold'],
        ['Daily limit', 'Explicit, per session'],
        ['Consistency', 'Best-day expectation'],
        ['Billing', 'Monthly subscription'],
      ],
    },
  ]
    .map(
      (p) => `<g>
    <rect x="${p.x}" y="130" width="430" height="352" rx="16" fill="#fff" stroke="${C.line}"/>
    <rect x="${p.x}" y="130" width="430" height="6" rx="3" fill="${p.accent}"/>
    <text x="${p.x + 26}" y="178" font-size="22" font-weight="800" fill="${C.ink}">${esc(p.name)}</text>
    <text x="${p.x + 26}" y="202" font-size="13" fill="${C.muted}">${esc(p.sub)}</text>
    <line x1="${p.x + 26}" y1="220" x2="${p.x + 404}" y2="220" stroke="${C.line}"/>
    ${p.rows
      .map(
        ([k, v], i) => `<text x="${p.x + 26}" y="${250 + i * 38}" font-size="12" font-weight="700" letter-spacing="1" fill="${C.ink3}">${esc(k.toUpperCase())}</text>
    <text x="${p.x + 404}" y="${250 + i * 38}" font-size="14" font-weight="600" fill="${C.ink}" text-anchor="end">${esc(v)}</text>`
      )
      .join('\n    ')}
  </g>`
    )
    .join('\n  ')}
  <text x="50" y="516" font-size="13.5" fill="${C.body}">The unit matters: a percentage target and a trailing dollar threshold fail at different moments on the same equity curve.</text>
</svg>`
);

/* 12. Which model fits which trading style */
write(
  'model-fit-flow.svg',
  `${svgOpen(980, 470, 'Decision flow matching trading style and session availability to a percentage CFD evaluation or a dollar futures evaluation')}
  <rect width="980" height="470" fill="#fff"/>
  <text x="48" y="50" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">CHOOSING A MODEL</text>
  <text x="48" y="86" font-size="27" font-weight="800" fill="${C.ink}">Start from your session, not the headline target</text>
  <rect x="48" y="120" width="240" height="86" rx="14" fill="${C.soft}" stroke="${C.line}"/>
  <text x="72" y="156" font-size="15" font-weight="800" fill="${C.ink}">Can you watch a</text>
  <text x="72" y="178" font-size="15" font-weight="800" fill="${C.ink}">US session daily?</text>
  <text x="72" y="196" font-size="12" fill="${C.muted}">RTH, 9:30–16:00 ET</text>
  ${[
    ['Yes', 'Futures evaluation', 'Dollar rules, session-based\nmarket, no weekend gap', 560, 150],
    ['No', 'Forex evaluation', 'Percentage rules, 24-hour\nmarket, overnight holds', 560, 300],
  ]
    .map(
      ([answer, title, body, x, y]) => `<g>
    <rect x="${x}" y="${y}" width="372" height="112" rx="14" fill="#fff" stroke="${C.line}"/>
    <text x="${x + 20}" y="${y + 30}" font-size="12" font-weight="800" letter-spacing="2" fill="${C.green}">${esc(answer.toUpperCase())}</text>
    <text x="${x + 20}" y="${y + 58}" font-size="17" font-weight="800" fill="${C.ink}">${esc(title)}</text>
    ${body
      .split('\n')
      .map((l, i) => `<text x="${x + 20}" y="${y + 82 + i * 17}" font-size="12.5" fill="${C.muted}">${esc(l)}</text>`)
      .join('\n    ')}
  </g>`
    )
    .join('\n  ')}
  <path d="M288 163 C380 163 420 206 556 206" fill="none" stroke="${C.ink3}" stroke-width="2" stroke-linecap="round"/>
  <path d="M548 200 l10 6 -10 6" fill="none" stroke="${C.ink3}" stroke-width="2" stroke-linecap="round"/>
  <path d="M288 163 C380 163 420 356 556 356" fill="none" stroke="${C.ink3}" stroke-width="2" stroke-linecap="round"/>
  <path d="M548 350 l10 6 -10 6" fill="none" stroke="${C.ink3}" stroke-width="2" stroke-linecap="round"/>
  <text x="48" y="440" font-size="13" fill="${C.muted}">Session availability is the constraint that decides which rulebook you can actually trade, so it belongs first in any comparison.</text>
</svg>`
);

/* 13. Passing-service rule audit map */
write(
  'service-audit-map.svg',
  `${svgOpen(980, 540, 'Ten rulebook checks a passing service reads before trading: profit target, maximum loss, daily loss limit, trailing behaviour, consistency rule, minimum days, news windows, weekend holding, lot caps and the third-party clause')}
  <defs>${gridPattern('sam')}</defs>
  <rect width="980" height="540" fill="${C.soft}"/>
  <rect width="980" height="540" fill="url(#sam)"/>
  <text x="50" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">RULE AUDIT</text>
  <text x="50" y="90" font-size="28" font-weight="800" fill="${C.ink}">Ten numbers that decide the attempt</text>
  ${[
    ['01', 'Profit target', 'Distance to completion'],
    ['02', 'Maximum loss', 'Total risk budget'],
    ['03', 'Daily loss limit', 'Per-session cap'],
    ['04', 'Trailing or static', 'Does the floor move'],
    ['05', 'Consistency rule', 'Best day as a share'],
    ['06', 'Minimum days', 'Pace floor'],
    ['07', 'News windows', 'Untradable periods'],
    ['08', 'Weekend holding', 'Carry or close'],
    ['09', 'Lot and position caps', 'Sizing ceiling'],
    ['10', 'Third-party clause', 'Go or no-go'],
  ]
    .map(([n, name, note], i) => {
      const col = Math.floor(i / 5);
      const row = i % 5;
      const x = 50 + col * 460;
      const y = 130 + row * 76;
      const gate = n === '10';
      return `<g>
    <rect x="${x}" y="${y}" width="430" height="60" rx="12" fill="#fff" stroke="${gate ? C.green : C.line}"/>
    <rect x="${x}" y="${y}" width="4" height="60" rx="2" fill="${gate ? C.green : C.ink3}"/>
    <text x="${x + 22}" y="${y + 37}" font-size="18" font-weight="800" fill="${gate ? C.green : C.ink3}">${n}</text>
    <text x="${x + 58}" y="${y + 26}" font-size="14.5" font-weight="800" fill="${C.ink}">${esc(name)}</text>
    <text x="${x + 58}" y="${y + 45}" font-size="12" fill="${C.muted}">${esc(note)}</text>
  </g>`;
    })
    .join('\n  ')}
  <text x="50" y="516" font-size="13" fill="${C.body}">Nine of these shape the plan. The tenth decides whether the plan is allowed to exist.</text>
</svg>`
);

/* 14. Passing-service access map */
write(
  'service-access-map.svg',
  `${svgOpen(980, 430, 'Who holds the trading login, the account email and the payout details during the evaluation, at the handover and on the funded account')}
  <rect width="980" height="430" fill="#fff"/>
  <text x="50" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">WHO HOLDS WHAT</text>
  <text x="50" y="90" font-size="27" font-weight="800" fill="${C.ink}">Access changes hands once, at the pass</text>
  ${[
    {
      title: 'Evaluation',
      sub: 'Provider trades, you own',
      accent: C.ink3,
      bg: '#fff',
      rows: ['Trading login · provider', 'Email on account · yours', 'Payout details · not set yet', 'Provider access · for the test'],
    },
    {
      title: 'At the handover',
      sub: 'One transfer, fully written',
      accent: C.green,
      bg: C.greenSoft,
      rows: ['Pass confirmed by the firm', 'Credentials rotated', 'Scope closed in writing', 'Funded terms re-read'],
    },
    {
      title: 'Funded account',
      sub: 'You trade, you withdraw',
      accent: C.ink,
      bg: '#fff',
      rows: ['Trading login · you', 'Email on account · yours', 'Payout details · yours', 'Provider access · none'],
    },
  ]
    .map(
      (p, i) => `<g>
    <rect x="${50 + i * 310}" y="124" width="280" height="240" rx="16" fill="${p.bg}" stroke="${C.line}"/>
    <rect x="${50 + i * 310}" y="124" width="280" height="6" rx="3" fill="${p.accent}"/>
    <text x="${76 + i * 310}" y="168" font-size="19" font-weight="800" fill="${C.ink}">${esc(p.title)}</text>
    <text x="${76 + i * 310}" y="190" font-size="12" fill="${C.muted}">${esc(p.sub)}</text>
    <line x1="${76 + i * 310}" y1="206" x2="${304 + i * 310}" y2="206" stroke="${C.line}"/>
    ${p.rows
      .map(
        (r, k) => `<text x="${76 + i * 310}" y="${232 + k * 28}" font-size="12.5" fill="${C.body}">${esc(r)}</text>`
      )
      .join('\n    ')}
  </g>`
    )
    .join('\n  ')}
  <path d="M336 244 h24 m-7 -5 l7 5 -7 5" stroke="${C.green}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M646 244 h24 m-7 -5 l7 5 -7 5" stroke="${C.green}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="50" y="400" font-size="13" fill="${C.body}">The funded login should never be reachable by the provider after the handover, whatever the workflow was before it.</text>
</svg>`
);

/* 15. Pricing models read as incentives */
write(
  'service-fee-models.svg',
  `${svgOpen(1000, 500, 'Three pricing models compared by what the provider is paid for: flat fee, profit share and per-attempt fee')}
  <rect width="1000" height="500" fill="#fff"/>
  <text x="50" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">PRICING MODELS</text>
  <text x="50" y="90" font-size="27" font-weight="800" fill="${C.ink}">Each model pays the provider for something different</text>
  ${[
    ['Flat fee', '$220 once', 'Earns when the pass is quick', 'Retries absorbed by the fee', C.green, C.greenSoft],
    ['Profit share', 'A share of payouts', 'Earns for staying in the account', 'Retries not addressed', C.gold, '#fdf6dd'],
    ['Per attempt', 'Fee × attempts', 'Earns every time you fail', 'Failure is billable by design', C.red, '#fbeeed'],
  ]
    .map(
      ([name, price, earn, retry, accent, bg], i) => `<g>
    <rect x="${50 + i * 310}" y="130" width="280" height="290" rx="16" fill="#fff" stroke="${C.line}"/>
    <rect x="${50 + i * 310}" y="130" width="280" height="74" rx="16" fill="${bg}"/>
    <rect x="${50 + i * 310}" y="186" width="280" height="18" fill="${bg}"/>
    <text x="${76 + i * 310}" y="164" font-size="12" font-weight="800" letter-spacing="2" fill="${accent}">${esc(name.toUpperCase())}</text>
    <text x="${76 + i * 310}" y="192" font-size="19" font-weight="800" fill="${C.ink}">${esc(price)}</text>
    <text x="${76 + i * 310}" y="246" font-size="11.5" font-weight="700" letter-spacing="1" fill="${C.muted}">WHAT IT PAYS FOR</text>
    <text x="${76 + i * 310}" y="270" font-size="13" fill="${C.body}">${esc(earn)}</text>
    <text x="${76 + i * 310}" y="318" font-size="11.5" font-weight="700" letter-spacing="1" fill="${C.muted}">RETRIES</text>
    <text x="${76 + i * 310}" y="342" font-size="13" fill="${C.body}">${esc(retry)}</text>
    <rect x="${76 + i * 310}" y="372" width="228" height="1" fill="${C.line}"/>
    <text x="${76 + i * 310}" y="398" font-size="12" fill="${C.muted}">${esc(i === 0 ? 'Choose on incentive, not headline' : i === 1 ? 'Alignment ends at the pass' : 'Three failures cost three fees')}</text>
  </g>`
    )
    .join('\n  ')}
  <text x="50" y="466" font-size="13" fill="${C.body}">A model that is paid more when an attempt fails is telling you what it is optimising for.</text>
</svg>`
);

/* 16. Third-party trading decision gate */
write(
  'service-terms-gate.svg',
  `${svgOpen(960, 500, 'Decision gate: whether the firm permits third-party trading decides between proceeding, asking in writing and stopping')}
  <rect width="960" height="500" fill="${C.soft}"/>
  <text x="48" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">THE FIRST QUESTION</text>
  <text x="48" y="90" font-size="27" font-weight="800" fill="${C.ink}">One clause decides whether the job starts</text>
  <rect x="290" y="124" width="380" height="86" rx="14" fill="#fff" stroke="${C.ink3}" stroke-width="1.5"/>
  <text x="480" y="158" font-size="14.5" font-weight="800" fill="${C.ink}" text-anchor="middle">Does your firm permit</text>
  <text x="480" y="182" font-size="14.5" font-weight="800" fill="${C.ink}" text-anchor="middle">third-party trading?</text>
  <path d="M480 210 L190 300" stroke="#c9d4e5" stroke-width="2" fill="none"/>
  <path d="M480 210 L480 300" stroke="#c9d4e5" stroke-width="2" fill="none"/>
  <path d="M480 210 L770 300" stroke="#c9d4e5" stroke-width="2" fill="none"/>
  ${[
    ['PERMITTED', 'Proceed', 'Scope, retry policy and handover agreed in writing before payment.', C.green, C.greenSoft],
    ['SILENT', 'Ask in writing', 'Save the reply. An unanswered clause is your risk, not the firm\u2019s.', C.gold, '#fdf6dd'],
    ['PROHIBITED', 'Stop', 'The route is unavailable at any price. A voided payout costs more than the fee.', C.red, '#fbeeed'],
  ]
    .map(
      ([state, verdict, body, accent, bg], i) => `<g>
    <rect x="${40 + i * 300}" y="300" width="280" height="140" rx="16" fill="${bg}" stroke="${accent}"/>
    <text x="${64 + i * 300}" y="330" font-size="11.5" font-weight="800" letter-spacing="2" fill="${accent}">${esc(state)}</text>
    <text x="${64 + i * 300}" y="360" font-size="20" font-weight="800" fill="${C.ink}">${esc(verdict)}</text>
    ${body
      .split(' ')
      .reduce((acc, w) => {
        const last = acc[acc.length - 1];
        if (last && (last + ' ' + w).length <= 34) acc[acc.length - 1] = last + ' ' + w;
        else acc.push(w);
        return acc;
      }, [])
      .map((l, k) => `<text x="${64 + i * 300}" y="${386 + k * 18}" font-size="12.5" fill="${C.body}">${esc(l)}</text>`)
      .join('\n    ')}
  </g>`
    )
    .join('\n  ')}
  <text x="48" y="476" font-size="13" fill="${C.body}">The answer is a clause, not a matter of provider confidence. Get it in writing and keep the copy.</text>
</svg>`
);

/* 17. Passing-service workflow, eight stages */
write(
  'psp-workflow-timeline.svg',
  `${svgOpen(1000, 480, 'Eight stages of a passing service: terms check, scope and quote, account issue, rule audit, risk plan, execution, pass and handover')}
  <rect width="1000" height="480" fill="#fff"/>
  <text x="50" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">THE WORKFLOW</text>
  <text x="50" y="90" font-size="27" font-weight="800" fill="${C.ink}">Eight stages, and what each one is for</text>
  ${[
    ['01', 'Terms check', 'before payment', 'Is the route allowed?'],
    ['02', 'Scope and quote', 'before payment', 'Fee, retries, timeline'],
    ['03', 'Account issue', 'day 0', 'You buy it in your name'],
    ['04', 'Rule audit', 'day 0-1', 'The numbers that govern'],
    ['05', 'Risk plan', 'day 1', 'Risk as a share of the floor'],
    ['06', 'Execution', 'day 1 onwards', 'Positions inside the plan'],
    ['07', 'Pass', 'about two weeks', 'Target reached, floor intact'],
    ['08', 'Handover', 'at the pass', 'Access returns to you'],
  ]
    .map(([n, title, when, what], i) => {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const x = 50 + col * 240;
      const y = 130 + row * 160;
      return `<g>
    <rect x="${x}" y="${y}" width="220" height="130" rx="14" fill="${row === 0 ? C.soft : '#fff'}" stroke="${C.line}"/>
    <text x="${x + 20}" y="${y + 36}" font-size="22" font-weight="800" fill="#c9d4e5">${n}</text>
    <text x="${x + 20}" y="${y + 66}" font-size="15" font-weight="800" fill="${C.ink}">${esc(title)}</text>
    <text x="${x + 20}" y="${y + 88}" font-size="11.5" font-weight="700" fill="${C.green}">${esc(when)}</text>
    <text x="${x + 20}" y="${y + 110}" font-size="12" fill="${C.muted}">${esc(what)}</text>
  </g>`;
    })
    .join('\n  ')}
  <text x="50" y="456" font-size="13" fill="${C.body}">Stage one decides whether the arrangement exists; stage eight decides what you own when it ends.</text>
</svg>`
);

/* 18. The rule audit split into one gate and nine planning rules */
write(
  'psp-audit-split.svg',
  `${svgOpen(960, 520, 'The rule audit split into a single gate rule that decides whether the route exists and nine planning rules that shape execution')}
  <defs>${gridPattern('pas')}</defs>
  <rect width="960" height="520" fill="${C.soft}"/>
  <rect width="960" height="520" fill="url(#pas)"/>
  <text x="48" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">RULE AUDIT</text>
  <text x="48" y="90" font-size="27" font-weight="800" fill="${C.ink}">One gate, nine planning rules</text>
  <rect x="48" y="124" width="250" height="320" rx="16" fill="#fff" stroke="${C.green}" stroke-width="1.5"/>
  <text x="72" y="160" font-size="11.5" font-weight="800" letter-spacing="2" fill="${C.green}">THE GATE</text>
  <text x="72" y="192" font-size="17" font-weight="800" fill="${C.ink}">Third-party</text>
  <text x="72" y="224" font-size="17" font-weight="800" fill="${C.ink}">trading clause</text>
  <line x1="72" y1="236" x2="274" y2="236" stroke="${C.line}"/>
  <text x="72" y="264" font-size="12.5" fill="${C.body}">Permitted, silent or</text>
  <text x="72" y="284" font-size="12.5" fill="${C.body}">prohibited. Until it is</text>
  <text x="72" y="304" font-size="12.5" fill="${C.body}">answered in writing,</text>
  <text x="72" y="324" font-size="12.5" fill="${C.body}">nothing else on this</text>
  <text x="72" y="344" font-size="12.5" fill="${C.body}">page applies.</text>
  <rect x="72" y="374" width="202" height="48" rx="10" fill="${C.greenSoft}"/>
  <text x="88" y="396" font-size="11.5" font-weight="800" fill="${C.green}">1 RULE</text>
  <text x="88" y="412" font-size="11.5" fill="${C.body}">go / no-go</text>
  <rect x="326" y="124" width="586" height="320" rx="16" fill="#fff" stroke="${C.line}"/>
  <text x="350" y="160" font-size="11.5" font-weight="800" letter-spacing="2" fill="${C.muted}">THE PLAN</text>
  <text x="350" y="192" font-size="17" font-weight="800" fill="${C.ink}">Nine rules the attempt is built around</text>
  ${['Profit target', 'Maximum loss', 'Daily limit', 'Trailing floor', 'Consistency', 'Minimum days', 'News windows', 'Weekend holding', 'Lot caps']
    .map((r, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 350 + col * 186;
      const y = 212 + row * 72;
      return `<g>
    <rect x="${x}" y="${y}" width="170" height="58" rx="10" fill="${C.soft}" stroke="${C.line}"/>
    <text x="${x + 16}" y="${y + 24}" font-size="11" font-weight="800" fill="${C.green}">${String(i + 1).padStart(2, '0')}</text>
    <text x="${x + 16}" y="${y + 43}" font-size="12.5" font-weight="700" fill="${C.ink}">${esc(r)}</text>
  </g>`;
    })
    .join('\n  ')}
  <text x="48" y="494" font-size="13" fill="${C.body}">The gate is answered once. The nine planning rules are re-read every time the firm changes plan generation.</text>
</svg>`
);

/* 19. Risk per trade against the number of consecutive losses a floor absorbs */
write(
  'psp-risk-ladder.svg',
  `${svgOpen(940, 500, 'Horizontal bars showing how many consecutive losses a five percent floor absorbs at one percent, three quarters of a percent, half a percent and a quarter of a percent risk per trade on a fifty thousand dollar account')}
  <rect width="940" height="500" fill="#fff"/>
  <text x="48" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">RISK PER TRADE</text>
  <text x="48" y="90" font-size="27" font-weight="800" fill="${C.ink}">A $50,000 account with a 5% floor</text>
  ${[
    ['1.0%', '$500', 10, 'Fast, but fragile', C.red],
    ['0.75%', '$375', 13, 'Balanced', C.gold],
    ['0.5%', '$250', 20, 'Slower, safer', C.green],
    ['0.25%', '$125', 40, 'Too slow for most windows', C.ink3],
  ]
    .map(([pct, dollars, losses, note, color], i) => {
      const y = 150 + i * 76;
      const w = Math.round((losses / 40) * 430);
      return `<g>
    <text x="48" y="${y + 20}" font-size="15" font-weight="800" fill="${C.ink}">${esc(pct)}</text>
    <text x="48" y="${y + 38}" font-size="12" fill="${C.muted}">${esc(dollars)} per trade</text>
    <rect x="190" y="${y + 6}" width="430" height="30" rx="6" fill="${C.soft}"/>
    <rect x="190" y="${y + 6}" width="${w}" height="30" rx="6" fill="${color}" opacity="0.85"/>
    <text x="206" y="${y + 26}" font-size="12.5" font-weight="800" fill="${color === C.gold ? '#8a5c05' : '#fff'}">${losses} losses</text>
    <text x="640" y="${y + 20}" font-size="12" fill="${C.muted}">${esc(note)}</text>
    <text x="640" y="${y + 36}" font-size="11" fill="#9aa7bb">to breach the floor</text>
  </g>`;
    })
    .join('\n  ')}
  <line x1="190" y1="468" x2="620" y2="468" stroke="#c9d4e5" stroke-width="1"/>
  <text x="48" y="478" font-size="12" fill="${C.muted}">Bar length: consecutive losses before the floor is exhausted</text>
</svg>`
);

/* 20. The five-part handover at the pass */
write(
  'psp-handover-checklist.svg',
  `${svgOpen(960, 480, 'Five-part handover checklist at the pass: access ends, funded login reaches the client, payout details are set by the client, funded terms are re-read and the evidence set is filed')}
  <rect width="960" height="480" fill="${C.soft}"/>
  <text x="48" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">THE HANDOVER</text>
  <text x="48" y="90" font-size="27" font-weight="800" fill="${C.ink}">Five things that happen at the same time</text>
  ${[
    ['Access ends', 'Credentials rotated, provider confirms no residual access'],
    ['Funded login reaches you', 'You log in, see the balance and the rules, and trade unassisted'],
    ['Payout details set by you', 'Your method, your identity, your withdrawal destination'],
    ['Funded terms re-read', 'Consistency, payout cycles and fees differ from the evaluation'],
    ['Evidence set filed', 'Firm confirmation, scope, terms check and pass result together'],
  ]
    .map(
      ([title, body], i) => `<g>
    <rect x="48" y="${124 + i * 66}" width="864" height="56" rx="12" fill="#fff" stroke="${C.line}"/>
    <circle cx="78" cy="${152 + i * 66}" r="13" fill="${C.greenSoft}" stroke="${C.green}"/>
    <path d="M72 ${152 + i * 66} l5 5 9 -10" fill="none" stroke="${C.green}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="104" y="${148 + i * 66}" font-size="14" font-weight="800" fill="${C.ink}">${esc(title)}</text>
    <text x="104" y="${168 + i * 66}" font-size="12" fill="${C.muted}">${esc(body)}</text>
  </g>`
    )
    .join('\n  ')}
  <text x="48" y="458" font-size="13" fill="${C.body}">The fourth item is where funded accounts are lost: evaluation rules and funded rules are two different documents.</text>
</svg>`
);

/* 21. Three firm archetypes and what each does to the plan */
write(
  'psp-archetypes.svg',
  `${svgOpen(1000, 540, 'Three archetypes compared: a static-floor futures evaluation, a trailing-floor futures evaluation and a forex evaluation with payout-stage consistency, each with an equity curve against its floor')}
  <defs>${gridPattern('psa')}</defs>
  <rect width="1000" height="540" fill="#fff"/>
  <text x="50" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">THREE ARCHETYPES</text>
  <text x="50" y="90" font-size="27" font-weight="800" fill="${C.ink}">Same template, different plan</text>
  ${[
    {
      title: 'Static floor',
      sub: 'Futures · fixed maximum loss',
      note: ['Budget is fixed, so risk per trade', 'can be set and held. Pace binds.'],
      equity: '60,270 96,258 132,262 168,238 204,244 240,222 276,228 312,206',
      floor: '60,300 312,300',
    },
    {
      title: 'Trailing floor',
      sub: 'Futures · floor follows the peak',
      note: ['Room shrinks as the account gains.', 'Close before giving the peak back.'],
      equity: '60,270 96,254 132,258 168,230 204,236 240,208 276,214 312,190',
      floor: '60,300 96,284 132,284 168,260 204,266 240,238 276,244 312,220',
    },
    {
      title: 'Payout consistency',
      sub: 'Forex · consistency at payout',
      note: ['One large day can block the first', 'withdrawal. Plan the distribution.'],
      equity: '60,270 96,262 132,180 168,186 204,172 240,166 276,158 312,150',
      floor: '60,300 312,300',
    },
  ]
    .map(
      (p, i) => `<g>
    <rect x="${50 + i * 310}" y="124" width="290" height="330" rx="16" fill="${C.soft}" stroke="${C.line}"/>
    <text x="${72 + i * 310}" y="158" font-size="16" font-weight="800" fill="${C.ink}">${esc(p.title)}</text>
    <text x="${72 + i * 310}" y="178" font-size="11.5" fill="${C.muted}">${esc(p.sub)}</text>
    <line x1="70" y1="192" x2="320" y2="192" stroke="${C.line}"/>
    <line x1="60" y1="314" x2="312" y2="314" stroke="#c9d4e5" stroke-width="1" stroke-dasharray="4 4"/>
    <polyline points="${p.floor}" fill="none" stroke="${C.red}" stroke-width="2" stroke-dasharray="6 4"/>
    <polyline points="${p.equity}" fill="none" stroke="${C.green}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${i === 1 ? `<circle cx="312" cy="220" r="3.5" fill="${C.red}"/>` : ''}
    ${i === 2 ? `<rect x="126" y="180" width="12" height="134" fill="${C.gold}" opacity="0.25"/>` : ''}
    <text x="${72 + i * 310}" y="348" font-size="10.5" fill="${C.muted}">Green: equity · Red: floor</text>
    ${p.note
      .map((l, k) => `<text x="${72 + i * 310}" y="${372 + k * 17}" font-size="11.5" fill="${C.body}">${esc(l)}</text>`)
      .join('\n    ')}
  </g>`
    )
    .join('\n  ')}
  <text x="50" y="506" font-size="13" fill="${C.body}">A plan copied from one archetype into another fails on mechanics, not on skill.</text>
</svg>`
);

/* 22. Failures the process removes versus failures the plan must still handle */
write(
  'psp-failure-modes.svg',
  `${svgOpen(980, 520, 'Two columns of failure modes: emotional failures a passing service removes and structural failures the plan must still handle, such as a trailing floor, a daily cap and payout consistency')}
  <rect width="980" height="520" fill="#fff"/>
  <text x="48" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">HOW ASSISTED ATTEMPTS STILL FAIL</text>
  <text x="48" y="90" font-size="27" font-weight="800" fill="${C.ink}">Two kinds of failure, one of them stays</text>
  <rect x="48" y="124" width="420" height="320" rx="16" fill="${C.greenSoft}" stroke="#bfe9d7"/>
  <text x="72" y="158" font-size="11.5" font-weight="800" letter-spacing="2" fill="${C.green}">REMOVED BY THE PROCESS</text>
  ${['Revenge trade after a loss', 'Oversizing to recover a day', 'Moving the stop to avoid it', 'Abandoning the plan mid-week', 'Trading through a news window']
    .map(
      (t, i) => `<g>
    <circle cx="80" cy="${192 + i * 46}" r="9" fill="#fff" stroke="${C.green}"/>
    <path d="M76 ${192 + i * 46} l3 3 6 -7" fill="none" stroke="${C.green}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="104" y="${196 + i * 46}" font-size="13" fill="${C.ink}">${esc(t)}</text>
  </g>`
    )
    .join('\n  ')}
  <rect x="512" y="124" width="420" height="320" rx="16" fill="#fdf6dd" stroke="#f0dc9a"/>
  <text x="536" y="158" font-size="11.5" font-weight="800" letter-spacing="2" fill="#8a5c05">STILL YOURS TO PLAN</text>
  ${['Floor breach on a trailing rulebook', 'Daily limit hit in one session', 'Consistency failure at payout', 'Minimum-day shortfall', 'Rule change or access problem']
    .map(
      (t, i) => `<g>
    <circle cx="544" cy="${192 + i * 46}" r="9" fill="#fff" stroke="${C.gold}"/>
    <text x="544" y="${196 + i * 46}" font-size="11" font-weight="800" fill="#8a5c05" text-anchor="middle">!</text>
    <text x="568" y="${196 + i * 46}" font-size="13" fill="${C.ink}">${esc(t)}</text>
  </g>`
    )
    .join('\n  ')}
  <text x="48" y="486" font-size="13" fill="${C.body}">The left column is psychology. The right column is arithmetic, and arithmetic has to be planned before the first trade.</text>
</svg>`
);

/* ------------------------------- social cards ------------------------------ */

function wrapWords(text, maxChars) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > maxChars && line) {
      lines.push(line.trim());
      line = w;
    } else {
      line = (line + ' ' + w).trim();
    }
  }
  if (line) lines.push(line.trim());
  return lines;
}

function ogCard({ title, kicker, slug }) {
  const len = title.length;
  const size = len > 96 ? 44 : len > 72 ? 50 : 56;
  const maxChars = Math.floor(1040 / (size * 0.55));
  const lines = wrapWords(title, maxChars).slice(0, 3);
  const startY = 330 - (lines.length - 1) * (size * 0.58);

  return `${svgOpen(1200, 630, title)}
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0a1120"/>
      <stop offset="0.55" stop-color="#122340"/>
      <stop offset="1" stop-color="#0c2a22"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.82" cy="0.1" r="0.75">
      <stop offset="0" stop-color="#0e9f6e" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#0e9f6e" stop-opacity="0"/>
    </radialGradient>
    ${gridPattern('ogg', 48, '#1b2c47')}
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#ogg)" opacity="0.55"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g transform="translate(72,64)">
    <rect width="46" height="46" rx="12" fill="#13233c" stroke="#2b4467"/>
    <path d="M11 34 L22 22 L29 29 L36 16" fill="none" stroke="#57e0ae" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <text x="132" y="94" font-family="${FONT}" font-size="24" font-weight="800" fill="#ffffff" letter-spacing="-0.3">Elite<tspan fill="#57e0ae">PropX</tspan></text>
  <text x="72" y="196" font-family="${FONT}" font-size="17" font-weight="800" fill="#57e0ae" letter-spacing="4">${esc(kicker)}</text>
  ${lines
    .map(
      (l, i) =>
        `<text x="72" y="${startY + i * (size * 0.58 + 12)}" font-family="${FONT}" font-size="${size}" font-weight="800" fill="#ffffff" letter-spacing="-1">${esc(l)}</text>`
    )
    .join('\n  ')}
  <rect x="72" y="530" width="86" height="5" rx="2.5" fill="#0e9f6e"/>
  <text x="72" y="574" font-family="${FONT}" font-size="20" fill="#9fb0c9">elitepropx.com</text>
  <text x="1128" y="574" font-family="${FONT}" font-size="20" font-weight="700" fill="#57e0ae" text-anchor="end">Flat $220 · Retries covered</text>
</svg>`;
}

/* 9. Leverage versus risk */
write(
  'leverage-vs-risk.svg',
  `${svgOpen(1000, 520, 'Three accounts with the same one percent risk and different leverage, showing margin required and distance to stop')}
  <defs>${gridPattern('lev')}</defs>
  <rect width="1000" height="520" fill="${C.soft}"/>
  <rect width="1000" height="520" fill="url(#lev)"/>
  <text x="50" y="56" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">LEVERAGE VERSUS RISK</text>
  <text x="50" y="94" font-size="29" font-weight="800" fill="${C.ink}">Same 1% risk, three different margin requirements</text>
  ${[
    ['1:30', 'Forex retail', '$3,300', '62 pips', 50],
    ['1:100', 'Forex pro', '$1,000', '62 pips', 358],
    ['1:10', 'Futures', '$10,000', '62 pips', 666],
  ]
    .map(([ratio, label, margin, stop, x]) => `<g>
    <rect x="${x}" y="140" width="284" height="300" rx="16" fill="#fff" stroke="${C.line}"/>
    <text x="${x + 24}" y="196" font-size="36" font-weight="800" fill="${C.green}">${ratio}</text>
    <text x="${x + 24}" y="222" font-size="15" font-weight="700" fill="${C.muted}">${esc(label)}</text>
    <line x1="${x + 24}" y1="244" x2="${x + 260}" y2="244" stroke="${C.line}"/>
    <text x="${x + 24}" y="282" font-size="13" font-weight="700" letter-spacing="1" fill="${C.ink3}">MARGIN REQUIRED</text>
    <text x="${x + 24}" y="316" font-size="26" font-weight="800" fill="${C.ink}">${esc(margin)}</text>
    <text x="${x + 24}" y="366" font-size="13" font-weight="700" letter-spacing="1" fill="${C.ink3}">RISK IF STOP HITS</text>
    <text x="${x + 24}" y="400" font-size="26" font-weight="800" fill="${C.ink}">$1,000</text>
  </g>`)
    .join('\n  ')}
  <text x="50" y="482" font-size="13" fill="${C.muted}">Risk is set by position size and stop distance, not by the leverage on the account — leverage only changes the margin locked up.</text>
</svg>`
);

/* 10. How a daily loss limit is measured */
write(
  'daily-drawdown.svg',
  `${svgOpen(1000, 540, 'The same losing price path measured on floating equity and on closed balance, showing that the equity rule triggers first')}
  <rect width="1000" height="540" fill="#fff"/>
  <text x="50" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">DAILY LOSS MEASUREMENT</text>
  <text x="50" y="90" font-size="28" font-weight="800" fill="${C.ink}">Why the same day breaches one rule and survives the other</text>
  ${[
    ['Equity, including floating', 'Breach at the worst moment', '#e5484d', 0],
    ['Closed balance only', 'Breach only on a closed loss', '#0e9f6e', 1],
  ]
    .map(([title, sub, colour, i]) => {
      const y = 130 + i * 190;
      const path = '20,90 90,42 160,116 230,64 300,150 370,96 440,170 510,120 580,196 650,140 720,214 790,158';
      const pts = path
        .split(' ')
        .map((p) => p.split(',').map((v) => Number(v)));
      const sx = 90;
      const sy = y + 40;
      const scaled = pts.map(([a, b]) => `${sx + a * 1.05},${sy + b * 0.72}`).join(' ');
      return `<g>
    <rect x="50" y="${y - 26}" width="900" height="164" rx="14" fill="${C.soft}" stroke="${C.line}"/>
    <text x="76" y="${y + 4}" font-size="17" font-weight="800" fill="${C.ink}">${esc(title)}</text>
    <text x="76" y="${y + 28}" font-size="13" fill="${C.muted}">${esc(sub)}</text>
    <polyline points="${scaled}" fill="none" stroke="${colour}" stroke-width="3" stroke-linejoin="round"/>
    <line x1="${sx}" y1="${sy + 128}" x2="${sx + 840}" y2="${sy + 128}" stroke="${colour}" stroke-dasharray="6 6" stroke-width="2"/>
    <text x="${sx + 846}" y="${sy + 132}" font-size="12" font-weight="700" fill="${colour}">limit</text>
  </g>`;
    })
    .join('\n  ')}
  <text x="50" y="508" font-size="13" fill="${C.muted}">Most firms measure the daily limit on equity, so an open losing position counts against the budget before it is closed.</text>
</svg>`
);

/* 12. Three ways money moves when someone pays to pass */
write(
  'pay-models.svg',
  `${svgOpen(1000, 520, 'Three payment models for paying to pass a prop firm challenge: upfront service fee, deferred activation fee, and profit share on success')}
  <rect width="1000" height="520" fill="#fff"/>
  <text x="50" y="50" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">THREE WAYS MONEY MOVES</text>
  <text x="50" y="88" font-size="27" font-weight="800" fill="${C.ink}">Paying to pass, and who carries the failure</text>
  ${[
    [
      'Pay a service upfront',
      C.greenSoft,
      '#bfe9d7',
      C.green,
      ['Money moves before the attempt', 'Provider absorbs the retries', 'Published rates: $220–$588'],
      'Failure cost: covered',
    ],
    [
      'Pay the firm after you pass',
      C.soft,
      C.line,
      C.ink3,
      ['Low entry fee, activation later', 'You trade the evaluation', 'The fee is still owed on success'],
      'Failure cost: your calendar',
    ],
    [
      'Pay on success (split)',
      C.soft,
      C.line,
      C.ink3,
      ['No fee to start', 'A share of each payout', 'Typically 30–35% of profit'],
      'Failure cost: share of winnings',
    ],
  ]
    .map(
      ([title, fill, stroke, accent, lines, foot], i) => `<g>
    <rect x="${50 + i * 310}" y="130" width="290" height="300" rx="14" fill="${fill}" stroke="${stroke}"/>
    <text x="${74 + i * 310}" y="174" font-size="16.5" font-weight="800" fill="${C.ink}">${esc(title)}</text>
    ${lines
      .map(
        (l, j) =>
          `<text x="${74 + i * 310}" y="${216 + j * 32}" font-size="13" fill="${C.body}">• ${esc(l)}</text>`
      )
      .join('\n    ')}
    <line x1="${74 + i * 310}" y1="330" x2="${316 + i * 310}" y2="330" stroke="${stroke}" stroke-width="1.5"/>
    <text x="${74 + i * 310}" y="368" font-size="13" font-weight="800" fill="${accent}">${esc(foot)}</text>
  </g>`
    )
    .join('\n  ')}
  <text x="50" y="472" font-size="13.5" fill="${C.body}">Only the first model prices the retry. The other two leave it with you, which is why the headline fee is not the cost.</text>
</svg>`
);

/* 13. What a failed attempt costs under each model */
write(
  'pay-risk-ledger.svg',
  `${svgOpen(960, 470, 'Ledger comparing cash lost, retry cost and account exposure when an attempt fails under three payment models')}
  <rect width="960" height="470" fill="${C.soft}"/>
  <text x="48" y="50" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">THE LEDGER</text>
  <text x="48" y="86" font-size="26" font-weight="800" fill="${C.ink}">If the attempt fails, who pays</text>
  <rect x="48" y="118" width="864" height="46" rx="8" fill="#e8eef7"/>
  <text x="72" y="147" font-size="12.5" font-weight="800" fill="${C.muted}">MODEL</text>
  <text x="402" y="147" font-size="12.5" font-weight="800" fill="${C.muted}">CASH LOST</text>
  <text x="552" y="147" font-size="12.5" font-weight="800" fill="${C.muted}">RETRY</text>
  <text x="722" y="147" font-size="12.5" font-weight="800" fill="${C.muted}">FEE AT RISK</text>
  ${[
    ['Upfront service fee', 'The service fee', 'Covered', 'Fixed', C.green],
    ['Deferred activation', 'Firm fee only', 'Charged again', 'Grows', C.gold],
    ['Profit share', 'Nothing upfront', 'Charged again', 'Nothing', C.ink3],
  ]
    .map(
      ([model, cash, retry, fee, colour], i) => `<g>
    <rect x="48" y="${178 + i * 62}" width="864" height="54" rx="8" fill="#fff" stroke="${C.line}"/>
    <circle cx="82" cy="${205 + i * 62}" r="5" fill="${colour}"/>
    <text x="100" y="${210 + i * 62}" font-size="14" font-weight="800" fill="${C.ink}">${esc(model)}</text>
    <text x="402" y="${210 + i * 62}" font-size="13.5" fill="${C.body}">${esc(cash)}</text>
    <text x="552" y="${210 + i * 62}" font-size="13.5" fill="${C.body}">${esc(retry)}</text>
    <text x="722" y="${210 + i * 62}" font-size="13.5" fill="${C.body}">${esc(fee)}</text>
  </g>`
    ).join('\n  ')}
  <text x="48" y="406" font-size="13.5" fill="${C.body}">The column that decides the real price is the second one. A failed attempt billed twice is a 100% increase per retry.</text>
</svg>`
);

/* 14. Percentage forex rules vs dollar futures rules */
write(
  'futures-vs-forex-rules.svg',
  `${svgOpen(1000, 560, 'Side by side comparison of percentage-based forex evaluation rules and dollar and contract based futures evaluation rules')}
  <defs>${gridPattern('fvf')}</defs>
  <rect width="1000" height="560" fill="#fff"/>
  <rect width="1000" height="560" fill="url(#fvf)"/>
  <text x="50" y="52" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">TWO RULEBOOK MODELS</text>
  <text x="50" y="90" font-size="27" font-weight="800" fill="${C.ink}">Percentage rules against contract rules</text>
  <rect x="50" y="118" width="420" height="374" rx="14" fill="#fff" stroke="${C.line}"/>
  <rect x="530" y="118" width="420" height="374" rx="14" fill="${C.greenSoft}" stroke="#bfe9d7"/>
  <text x="74" y="158" font-size="17" font-weight="800" fill="${C.ink}">Forex / CFD</text>
  <text x="554" y="158" font-size="17" font-weight="800" fill="${C.ink}">Futures</text>
  ${[
    ['Unit of size', 'Lots — divisible', 'Contracts — whole numbers'],
    ['Target', 'Percentage of balance', 'Dollar figure per plan'],
    ['Drawdown', 'Percentage, static or trailing', 'Dollar figure, often trailing'],
    ['Daily limit', 'Percentage of balance', 'Dollar figure, resets per session'],
    ['Extras', 'Spreads and swaps', 'Data and platform fees'],
    ['Rounding', 'Size can be halved', 'Size cannot be halved'],
  ]
    .map(
      ([label, a, b], i) => `<g>
    <text x="74" y="${206 + i * 46}" font-size="12" font-weight="800" fill="${C.muted}">${esc(label.toUpperCase())}</text>
    <text x="74" y="${228 + i * 46}" font-size="13.5" fill="${C.body}">${esc(a)}</text>
    <text x="554" y="${206 + i * 46}" font-size="12" font-weight="800" fill="${C.muted}">${esc(label.toUpperCase())}</text>
    <text x="554" y="${228 + i * 46}" font-size="13.5" fill="${C.body}">${esc(b)}</text>
  </g>`
    ).join('\n  ')}
  <text x="50" y="528" font-size="13.5" fill="${C.body}">The last row is the one that changes the job: a futures plan cannot shave risk by fractions, only by whole contracts.</text>
</svg>`
);

/* 15. Drawdown expressed in points, by instrument and contract count */
write(
  'futures-contract-size.svg',
  `${svgOpen(940, 500, 'A two thousand dollar drawdown converted into points of room for micro and full size index futures at one, two and four contracts')}
  <rect width="940" height="500" fill="#fff"/>
  <text x="48" y="50" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">SIZE IN POINTS</text>
  <text x="48" y="86" font-size="26" font-weight="800" fill="${C.ink}">The same $2,000, five different rooms</text>
  ${[
    ['MNQ × 1', '$2 / pt', 1000, C.greenSoft, C.green],
    ['MNQ × 2', '$4 / pt', 500, C.greenSoft, C.green],
    ['MNQ × 4', '$8 / pt', 250, C.greenSoft, C.green],
    ['NQ × 1', '$20 / pt', 100, '#fdf3d8', C.gold],
    ['ES × 1', '$50 / pt', 40, '#fbe9e8', C.red],
  ]
    .map(
      ([label, per, pts, fill, colour], i) => {
        const w = Math.max(28, (pts / 1000) * 560);
        const y = 132 + i * 62;
        return `<g>
    <text x="48" y="${y + 22}" font-size="14" font-weight="800" fill="${C.ink}">${esc(label)}</text>
    <text x="140" y="${y + 22}" font-size="12.5" fill="${C.muted}">${esc(per)}</text>
    <rect x="232" y="${y}" width="560" height="30" rx="6" fill="#f4f7fc"/>
    <rect x="232" y="${y}" width="${w.toFixed(1)}" height="30" rx="6" fill="${fill}" stroke="${colour}" stroke-width="1.5"/>
    <text x="805" y="${y + 21}" font-size="14" font-weight="800" fill="${colour}">${pts} pts</text>
  </g>`;
      }
    )
    .join('\n  ')}
  <text x="48" y="456" font-size="13.5" fill="${C.body}">Point values shown for the Nasdaq-100 micro and mini and the S&amp;P 500 mini. Check your firm's own instrument list before sizing.</text>
</svg>`
);

/* 16. Free demo test flow for the passing EA */
write(
  'ea-free-demo-test.svg',
  `${svgOpen(1000, 430, 'Four steps of the free EA test: open a demo with your broker, send the login, the EA trades it to the challenge target, then you decide whether to buy')}
  <defs>${gridPattern('eaft')}</defs>
  <rect width="1000" height="430" fill="${C.soft}"/>
  <rect width="1000" height="430" fill="url(#eaft)"/>
  <text x="60" y="54" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">FREE TEST BEFORE YOU BUY</text>
  <text x="60" y="92" font-size="29" font-weight="800" fill="${C.ink}">Four steps, and the decision stays yours</text>
  ${[
    ['01', 'Open a demo', 'MT4 or MT5, at the\nbalance you want to pass', 60],
    ['02', 'Send the login', 'Broker, server, account\nnumber, demo password', 292],
    ['03', 'The EA trades it', 'To the challenge target,\ninside every loss rule', 524],
    ['04', 'You decide', '$570 once, or walk\naway and owe nothing', 756],
  ]
    .map(([n, title, body, x]) => {
      const lines = body.split('\n');
      return `<g>
    <rect x="${x}" y="128" width="196" height="212" rx="16" fill="#fff" stroke="${C.line}"/>
    <rect x="${x}" y="128" width="196" height="6" rx="3" fill="${C.green}"/>
    <text x="${x + 24}" y="184" font-size="34" font-weight="800" fill="${C.greenSoft}">${n}</text>
    <text x="${x + 24}" y="218" font-size="17" font-weight="800" fill="${C.ink}">${esc(title)}</text>
    ${lines
      .map(
        (l, i) =>
          `<text x="${x + 24}" y="${248 + i * 21}" font-size="13" fill="${C.muted}">${esc(l)}</text>`
      )
      .join('\n    ')}
    <text x="${x + 24}" y="312" font-size="12" font-weight="800" fill="${C.green}">${x === 756 ? 'PAYMENT HERE' : 'NO CHARGE'}</text>
  </g>`;
    })
    .join('\n  ')}
  ${[256, 488, 720]
    .map(
      (x) =>
        `<path d="M${x} 234 h26 m-8 -6 l8 6 -8 6" stroke="${C.ink3}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    )
    .join('\n  ')}
  <text x="60" y="382" font-size="13.5" fill="${C.body}">No card, no deposit and nothing charged until step four. A demo cannot hold money, so the test costs you nothing.</text>
</svg>`
);

/* 17. Rule guardrails around the equity curve */
write(
  'ea-rule-guardrails.svg',
  `${svgOpen(980, 520, 'Equity curve rising from a starting balance to a profit target, with a daily loss guard and a maximum loss floor marked as hard lines the curve never reaches')}
  <rect width="980" height="520" fill="#fff"/>
  <text x="50" y="50" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">RULE GUARDRAILS</text>
  <text x="50" y="88" font-size="27" font-weight="800" fill="${C.ink}">The four lines that decide an attempt</text>
  <rect x="240" y="128" width="690" height="312" rx="10" fill="${C.soft}"/>
  ${[
    ['Profit target', 168, C.green, '5 5', 'Target'] ,
    ['Starting balance', 300, C.ink3, '', 'Start'],
    ['Daily loss guard', 372, C.gold, '', 'Daily'],
    ['Maximum loss floor', 432, C.red, '5 5', 'Floor'],
  ]
    .map(
      ([label, y, colour, dash, tag]) => `<g>
    <line x1="240" y1="${y}" x2="930" y2="${y}" stroke="${colour}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>
    <text x="224" y="${y + 4}" font-size="13" font-weight="800" fill="${C.body}" text-anchor="end">${label}</text>
    <text x="224" y="${y + 20}" font-size="10.5" font-weight="700" letter-spacing="1.4" fill="${C.muted}" text-anchor="end">${esc(tag.toUpperCase())}</text>
  </g>`
    )
    .join('\n  ')}
  <path d="M240 300 L300 297 L360 292 L420 288 L480 276 L540 273 L600 262 L660 250 L720 240 L780 229 L840 218 L900 196 L930 172" fill="none" stroke="${C.green}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M240 300 L300 297 L360 292 L420 288 L480 276 L540 273 L600 262 L660 250 L720 240 L780 229 L840 218 L900 196 L930 172 L930 300 Z" fill="${C.greenSoft}" opacity="0.75"/>
  <circle cx="930" cy="172" r="5" fill="${C.gold}" stroke="#fff" stroke-width="2"/>
  <text x="924" y="150" font-size="12" font-weight="800" fill="${C.green}" text-anchor="end">TARGET REACHED - TRADING STOPS</text>
  <text x="252" y="196" font-size="12" fill="${C.muted}">room to target</text>
  <text x="252" y="336" font-size="12" fill="${C.muted}">room to fail</text>
  <text x="50" y="478" font-size="13.5" fill="${C.body}">The curve is meant to look dull. Size was cut every time the floor climbed, so the daily guard was never approached.</text>
</svg>`
);

/* 18. EA control panel */
write(
  'ea-panel.svg',
  `${svgOpen(940, 560, 'The prop firm passing EA control panel showing risk per trade, daily loss guard, maximum loss floor, profit target, consistency cap, minimum trading days, news filter and weekend flatten')}
  <rect width="940" height="560" fill="${C.soft}"/>
  <text x="60" y="40" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">THE CONTROL PANEL</text>
  <text x="60" y="78" font-size="27" font-weight="800" fill="${C.ink}">Every decision is a number you can read</text>
  <rect x="60" y="100" width="820" height="404" rx="14" fill="${C.ink}"/>
  <circle cx="90" cy="122" r="5" fill="#d9534f"/>
  <circle cx="110" cy="122" r="5" fill="${C.gold}"/>
  <circle cx="130" cy="122" r="5" fill="${C.green}"/>
  <text x="154" y="127" font-size="12.5" font-weight="700" fill="#9fb0c9">PropFirmPassingEA v2.4 &#183; EURUSD, H1</text>
  <line x1="60" y1="142" x2="880" y2="142" stroke="#243b5c"/>
  ${[
    ['Risk per trade', '0.4% of balance'],
    ['Daily loss guard', '$4,000 of $5,000'],
    ['Maximum loss floor', 'tracking, 6% buffer'],
    ['Profit target', '10.00% - lock on hit'],
    ['Consistency cap', '35% per day'],
    ['Minimum trading days', 'paced, 10 days'],
    ['News filter', 'on, 30 min each side'],
    ['Weekend flatten', 'on, Friday 20:00'],
  ]
    .map(
      ([label, value], i) => `<g>
    <text x="92" y="${176 + i * 38}" font-size="13.5" fill="#cdd8e8">${esc(label)}</text>
    <rect x="652" y="${160 + i * 38}" width="196" height="24" rx="12" fill="#0f2a24" stroke="#1d6b52"/>
    <text x="750" y="${176 + i * 38}" font-size="12.5" font-weight="700" fill="${C.greenLt}" text-anchor="middle">${esc(value)}</text>
  </g>`
    )
    .join('\n  ')}
  <line x1="60" y1="462" x2="880" y2="462" stroke="#243b5c"/>
  <circle cx="92" cy="482" r="4" fill="${C.greenLt}"/>
  <text x="106" y="486" font-size="12.5" fill="#9fb0c9">Autotrading on &#183; London and New York sessions</text>
  <text x="848" y="486" font-size="12.5" font-weight="700" fill="#9fb0c9" text-anchor="end">balance $100,000</text>
  <text x="60" y="538" font-size="13" fill="${C.muted}">The risk profile is written from the firm's published limits, not from a template, and the guardrails are not optional.</text>
</svg>`
);

/* 19. Passing EA timeline */
write(
  'ea-pass-timeline.svg',
  `${svgOpen(1000, 440, 'Twelve-session pass timeline rising from the starting balance to the profit target, with cushion, pace, target zone and lock phases')}
  <rect width="1000" height="440" fill="#fff"/>
  <text x="60" y="46" font-size="13" font-weight="800" letter-spacing="3" fill="${C.green}">A TWELVE-SESSION PASS</text>
  <text x="60" y="82" font-size="27" font-weight="800" fill="${C.ink}">No dramatic day, no lost attempt</text>
  <line x1="60" y1="210" x2="940" y2="210" stroke="${C.green}" stroke-width="2" stroke-dasharray="6 5"/>
  <text x="64" y="200" font-size="12" font-weight="800" fill="${C.green}">PROFIT TARGET REACHED - EA LOCKS AND STOPS</text>
  <line x1="60" y1="300" x2="940" y2="300" stroke="${C.line}" stroke-width="2"/>
  <text x="64" y="318" font-size="11" font-weight="700" fill="${C.muted}">STARTING BALANCE</text>
  <path d="M60 300 L140 298 L220 294 L300 291 L380 285 L460 281 L540 273 L620 266 L700 256 L780 247 L860 232 L940 210" fill="none" stroke="${C.green}" stroke-width="2.5" stroke-linejoin="round"/>
  <path d="M60 300 L140 298 L220 294 L300 291 L380 285 L460 281 L540 273 L620 266 L700 256 L780 247 L860 232 L940 210 L940 300 L60 300 Z" fill="${C.greenSoft}" opacity="0.65"/>
  <circle cx="940" cy="210" r="5" fill="${C.gold}" stroke="#fff" stroke-width="2"/>
  ${Array.from({ length: 12 }, (_, i) => `<g>
    <line x1="${60 + i * 80}" y1="300" x2="${60 + i * 80}" y2="306" stroke="${C.line}" stroke-width="2"/>
    <text x="${60 + i * 80}" y="324" font-size="10.5" fill="${C.muted}" text-anchor="middle">D${i + 1}</text>
  </g>`).join('\n  ')}
  ${[
    ['Cushion', 'D1-D4', 'Small size, three losses survivable', 60, 240],
    ['Pace', 'D5-D8', 'Steady progress, one losing session', 300, 320],
    ['Target zone', 'D9-D11', 'Size reduced as the target nears', 620, 240],
    ['Lock', 'D12', 'Day count lands, trading stops', 860, 80],
  ]
    .map(
      ([label, span, detail, x, w]) => `<g>
    <line x1="${x}" y1="352" x2="${x + w}" y2="352" stroke="${C.ink3}" stroke-width="2"/>
    <circle cx="${x}" cy="352" r="3" fill="${C.ink3}"/>
    <text x="${x}" y="374" font-size="13" font-weight="800" fill="${C.ink}">${esc(label)} <tspan font-weight="700" fill="${C.muted}">${esc(span)}</tspan></text>
    <text x="${x}" y="394" font-size="11.5" fill="${C.muted}">${esc(detail)}</text>
  </g>`
    )
    .join('\n  ')}
  <text x="60" y="424" font-size="12.5" fill="${C.body}">Eight to fourteen days is the normal first-attempt window on a two-phase forex challenge, because day counts and news windows set the calendar.</text>
</svg>`
);

write(
  'og/default.svg',
  ogCard({
    title: 'Pass your prop firm challenge for a flat $220',
    kicker: 'PROP FIRM CHALLENGE PASSING',
    slug: 'default',
  })
);

/* Per-page cards, mirroring build.js naming */
const SRC = path.join(ROOT, 'src', 'pages');
const pages = walk(SRC).map((file) => {
  const { data } = parseFrontMatter(fs.readFileSync(file, 'utf8'));
  const rel = path.relative(SRC, file).split(path.sep).join('/');
  const p = data.path || '/' + rel;
  return {
    path: p,
    title: data.h1 || data.title || 'ElitePropX',
    kicker: data.kicker || (data.type === 'article' ? 'PROP FIRM GUIDE' : 'ELITEPROPX'),
  };
});

for (const p of pages) {
  const slug = pageSlug(p.path);
  const title = p.title.replace(/\s*\|\s*ElitePropX.*$/i, '').replace(/\s*-\s*ElitePropX.*$/i, '');
  write(`og/${slug}.svg`, ogCard({ title, kicker: String(p.kicker).toUpperCase(), slug }));
}

const diagrams = fs.readdirSync(IMG).filter((f) => f.endsWith('.svg')).length;
console.log(`Generated brand assets, ${diagrams} SVGs and ${pages.length} social cards → docs/assets/img`);
